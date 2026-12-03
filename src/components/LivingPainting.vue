<script setup>
// "Living painting" for Late Pregnancy.
// One WebGL pass over the painting that adds:
//  - 3D depth: the figure floats in front of the sky (slow drift, phone tilt)
//  - puppet motion: hand caresses the belly, fingers follow, chest/belly breathe,
//    neck sways, leaves move, baby breathes, water flows down under the woman, sky flows into the vortex
//  - interaction: tap the belly -> baby kicks, scrolling speeds up the sky
//  - pigment dust orbiting the vortex and a wet-oil sheen
//  - optional synthesized heartbeat sound (off until the visitor turns it on)
// The <img> stays underneath as the fallback (no WebGL / reduced motion).
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps({
  texture: { type: String, required: true }, // web-sized image used for WebGL
})

const frame = ref(null)
const canvas = ref(null)
const gl3d = ref(false)     // WebGL took over
const soundOn = ref(false)
const pointerOnBelly = ref(false)
let cleanup = () => {}
let toggleSound = () => {}

// Anchor points in image space (0..1, y down), measured on the painting.
const P = {
  elbow: [0.672, 0.578],
  hand: [0.385, 0.655],
  belly: [0.36, 0.73],
}

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`

const FRAG = `
precision highp float;
uniform sampler2D tex;
uniform vec2 texel;
uniform float t;
uniform vec2 tilt;       // -1..1, mouse / gyro / idle drift
uniform vec2 light;      // -1..1, where the light comes from
uniform float aspect;    // width / height
uniform float kickAge;   // seconds since the last kick
uniform vec2 kickPos;    // image space
uniform float heart;     // 0..1 heartbeat glow strength
uniform float handAim;   // radians the hand turns toward the cursor
uniform float boost;     // 0..1 sky speed-up from scrolling
uniform float debug;     // 1 = masks, 2 = depth
varying vec2 uv;

vec2 A(vec2 p) { return vec2(p.x * aspect, p.y); }
vec2 U(vec2 q) { return vec2(q.x / aspect, q.y); }

float seg(vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a, ba = b - a;
  h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
float seg(vec2 p, vec2 a, vec2 b) { float h; return seg(p, a, b, h); }
vec2 rot(vec2 q, vec2 c, float a) {
  float s = sin(a), co = cos(a);
  q -= c;
  return c + vec2(co * q.x - s * q.y, s * q.x + co * q.y);
}
float blob(vec2 q, vec2 c, float r0, float r1) { return 1.0 - smoothstep(r0, r1, length(q - c)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return 0.5 * noise(p) + 0.3 * noise(p * 2.1) + 0.2 * noise(p * 4.3); }
// 1 for sky colours (blue / lavender / pale cloud), 0 for warm skin, wood, fruit
float skyColor(vec2 st) {
  vec3 c = texture2D(tex, st).rgb;
  float cool = smoothstep(-0.11, -0.03, c.b - c.r);
  float pale = smoothstep(0.80, 0.90, min(c.r, min(c.g, c.b)));
  float light = smoothstep(0.45, 0.58, dot(c, vec3(0.299, 0.587, 0.114))); // dark purple / olive are never sky
  return max(cool * light, pale);
}
// 1 for the deep-blue pool water, 0 for everything else
float waterColor(vec2 st) {
  vec3 c = texture2D(tex, st).rgb;
  return smoothstep(0.12, 0.22, c.b - c.r) * smoothstep(0.06, 0.14, c.b - c.g);
}
float lum(vec2 st) { return dot(texture2D(tex, st).rgb, vec3(0.299, 0.587, 0.114)); }

// Rough depth of the scene: 0 = far sky, 1 = nearest (the hand).
float depthAt(vec2 q, vec2 st) {
  vec2 V = A(vec2(0.47, 0.245));
  float sky = 1.0 - smoothstep(0.30, 0.45, st.y);
  float d = 0.15 + 0.45 * smoothstep(0.45, 1.0, st.y);           // floor comes toward us
  d -= 0.25 * sky * (1.0 - smoothstep(0.0, 0.3, length(q - V)));   // the vortex recedes
  d = max(d, 0.85 * blob(q, A(vec2(0.36, 0.74)), 0.16, 0.23));     // belly
  d = max(d, 0.75 * (1.0 - smoothstep(0.07, 0.12, seg(q, A(vec2(0.45, 0.42)), A(vec2(0.42, 0.62))))));  // torso
  d = max(d, 0.65 * (1.0 - smoothstep(0.025, 0.06, seg(q, A(vec2(0.468, 0.375)), A(vec2(0.485, 0.245)))))); // neck
  d = max(d, 0.95 * (1.0 - smoothstep(0.03, 0.07, seg(q, A(vec2(0.672, 0.578)), A(vec2(0.459, 0.662)))))); // arm
  d = max(d, 1.00 * blob(q, A(vec2(0.385, 0.655)), 0.04, 0.09));   // hand
  d = max(d, 0.80 * blob(q, A(vec2(0.25, 0.43)), 0.07, 0.12));     // olive + leaves
  d = max(d, 0.85 * blob(q, A(vec2(0.24, 0.60)), 0.10, 0.16));     // top of the purple belly
  d = max(d, 0.75 * blob(q, A(vec2(0.84, 0.75)), 0.07, 0.11));     // cradle hands (ground hand stays on the floor)
  return d;
}

void main() {
  vec2 q = A(uv);
  vec2 C = A(vec2(0.5));
  vec3 dbg = vec3(0.0);
  float h;

  // ---------- 3D depth parallax (slight zoom hides the edges) ----------
  q = C + (q - C) / 1.04;
  float depth = depthAt(q, uv);
  q -= tilt * (depth - 0.4) * 0.022;

  // ---------- Arm + hand ----------
  vec2 E = A(vec2(0.672, 0.578));
  vec2 W = A(vec2(0.459, 0.662));
  vec2 H = A(vec2(0.385, 0.655));
  float arm  = 1.0 - smoothstep(0.03, 0.07, seg(q, E, W, h));
  float hand = blob(q, H, 0.05, 0.09);
  float wArm = max(arm * h, hand);
  float caress = sin(t * 0.75) * (1.0 - min(abs(handAim) * 6.0, 0.7));
  q = rot(q, E, (-0.07 * caress - handAim) * wArm);
  float fingers = blob(q, A(vec2(0.355, 0.648)), 0.045, 0.095);
  q = rot(q, W, -0.045 * sin(t * 0.75 - 1.1) * fingers);
  dbg.r = max(arm, hand);

  // ---------- Breathing ----------
  float breath = 0.5 + 0.5 * sin(t * 1.05);
  float chest = blob(q, A(vec2(0.50, 0.44)), 0.05, 0.16);
  q.y += 0.006 * breath * chest;
  vec2 B = A(vec2(0.36, 0.73));
  float belly = blob(q, B, 0.0, 0.24);
  q = B + (q - B) * (1.0 - 0.022 * breath * belly);

  // ---------- Baby kick: a bump that wobbles out ----------
  vec2 K = A(kickPos);
  float kg = exp(-pow(length(q - K) / 0.07, 2.0));
  float kick = exp(-kickAge * 2.2) * sin(kickAge * 16.0) * step(0.0, kickAge);
  q = K + (q - K) * (1.0 - 0.14 * kick * kg * belly);

  // ---------- Neck, leaves, baby ----------
  vec2 N0 = A(vec2(0.468, 0.375)), N1 = A(vec2(0.485, 0.245));
  float neck = 1.0 - smoothstep(0.03, 0.065, seg(q, N0, N1, h));
  q = rot(q, N0, (0.035 * sin(t * 0.5) + 0.02 * tilt.x) * neck * h);
  dbg.g = neck;
  float leaves = blob(q, A(vec2(0.20, 0.405)), 0.03, 0.085);
  q = rot(q, A(vec2(0.265, 0.43)), (0.07 * sin(t * 1.3) + 0.04 * sin(t * 2.9)) * leaves);
  dbg.b = leaves;
  vec2 Bb = A(vec2(0.858, 0.765));
  q = Bb + (q - Bb) * (1.0 - 0.04 * (0.5 + 0.5 * sin(t * 1.6)) * blob(q, Bb, 0.0, 0.05));


  // ---------- Sky flowing into the vortex ----------
  // Sky = everything above the floor that is not the figure (figure is "near" in the depth map).
  float skyMask = (1.0 - smoothstep(0.50, 0.64, uv.y)) * (1.0 - smoothstep(0.32, 0.58, depth)) * skyColor(U(q));
  vec2 V = A(vec2(0.47, 0.245));
  // The painted cloud rings are ellipses about twice as wide as tall: rotate along them.
  const float SQ = 1.9;
  vec2 dv = q - V; dv.y *= SQ;
  float r = length(dv) / SQ;
  float ring = smoothstep(0.03, 0.10, r) * (1.0 - smoothstep(0.7, 1.3, r));
  float spin = 0.2 * (1.0 + 2.5 * boost) * ring * skyMask * (0.45 + 0.05 / (r + 0.05));
  const float T = 4.0;
  float p1 = fract(t / T), p2 = fract(t / T + 0.5);
  vec2 d1 = rot(dv, vec2(0.0), spin * T * (p1 - 0.5)); d1.y /= SQ;
  vec2 d2 = rot(dv, vec2(0.0), spin * T * (p2 - 0.5)); d2.y /= SQ;
  vec2 s1 = clamp(U(V + d1), 0.001, 0.999);
  vec2 s2 = clamp(U(V + d2), 0.001, 0.999);
  // never pull the figure into the sky: if a rotated sample lands on the figure, don't rotate
  s1 = mix(U(q), s1, (1.0 - smoothstep(0.30, 0.50, depthAt(A(s1), s1))) * skyColor(s1));
  s2 = mix(U(q), s2, (1.0 - smoothstep(0.30, 0.50, depthAt(A(s2), s2))) * skyColor(s2));
  vec4 col = mix(texture2D(tex, s1), texture2D(tex, s2), abs(2.0 * p1 - 1.0));

  // ---------- Water under the woman flows downward ----------
  vec2 wb = U(q);
  float pool = waterColor(wb) * smoothstep(0.70, 0.76, uv.y) * (1.0 - smoothstep(0.62, 0.68, uv.x));
  if (pool > 0.001) {
    const float TW = 2.0;
    float w1 = fract(t / TW), w2 = fract(t / TW + 0.5);
    wb.x += 0.0025 * sin(wb.y * 90.0 - t * 3.0);              // liquid wobble
    vec2 a1 = wb - vec2(0.0, 0.05 * w1);                     // sample from above = content moves down
    vec2 a2 = wb - vec2(0.0, 0.05 * w2);
    a1 = mix(wb, a1, waterColor(a1));                         // only ever pull water, never the belly
    a2 = mix(wb, a2, waterColor(a2));
    vec4 wc = mix(texture2D(tex, a1), texture2D(tex, a2), abs(2.0 * w1 - 1.0));
    col = mix(col, wc, pool);
  }

  // ---------- Wet-oil sheen: brushstroke relief catching the light ----------
  vec2 st = U(q);
  float gx = lum(st + vec2(texel.x, 0.0)) - lum(st - vec2(texel.x, 0.0));
  float gy = lum(st + vec2(0.0, texel.y)) - lum(st - vec2(0.0, texel.y));
  vec3 n = normalize(vec3(-gx * 6.0, -gy * 6.0, 1.0));
  vec3 l = normalize(vec3(light.x * 0.7 + 0.35 * sin(t * 0.21), -0.45 + light.y * 0.5, 0.75));
  float spec = pow(max(dot(reflect(-l, n), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);
  col.rgb += spec * 0.16 * (1.0 - skyMask * 0.5);

  // ---------- Vortex light + pigment dust orbiting it ----------
  col.rgb += (1.0 - smoothstep(0.0, 0.3, r)) * skyMask * 0.04 * (0.5 + 0.5 * sin(t * 0.6));
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 pq = rot(A(uv), V, t * (0.05 + 0.03 * fi) * (1.0 + 2.0 * boost)) * (14.0 + 9.0 * fi);
    vec2 cell = floor(pq);
    float rnd = hash(cell + fi * 17.0);
    vec2 off = vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5;
    float dd = length(fract(pq) - 0.5 - off * 0.6);
    float twinkle = 0.5 + 0.5 * sin(t * (1.5 + rnd * 2.0) + rnd * 6.28);
    col.rgb += smoothstep(0.07, 0.0, dd) * step(0.88, rnd) * twinkle * skyMask * 0.35 * vec3(1.0, 0.95, 0.9);
  }

  // ---------- Heartbeat glow on the belly ----------
  float ph = fract(t / 0.9);
  float beat = exp(-pow(ph * 14.0, 2.0)) + 0.6 * exp(-pow((ph - 0.2) * 14.0, 2.0));
  float bellyGlow = blob(A(uv), B, 0.04, 0.22);
  col.rgb += vec3(1.0, 0.45, 0.35) * bellyGlow * (heart * 0.07 * beat + 0.12 * exp(-kickAge * 2.0) * step(0.0, kickAge));

  if (debug > 1.5) col.rgb = vec3(depth);
  else if (debug > 0.5) col.rgb = mix(col.rgb, dbg + vec3(ring * skyMask * 0.6, ring * skyMask * 0.6, 0.0), 0.45);
  gl_FragColor = vec4(col.rgb, 1.0);
}`

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const el = frame.value
  const cv = canvas.value
  const gl = cv.getContext('webgl', { antialias: false })
  if (!gl) return

  const compile = (type, src) => {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh))
    return sh
  }
  let prog
  try {
    prog = gl.createProgram()
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
  } catch (e) {
    console.warn('Living painting disabled:', e)
    return
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const u = {}
  for (const name of ['t', 'tilt', 'light', 'aspect', 'kickAge', 'kickPos', 'heart', 'handAim', 'boost', 'debug', 'texel']) {
    u[name] = gl.getUniformLocation(prog, name)
  }
  const dbgParam = new URLSearchParams(location.search).get('lpdebug')
  gl.uniform1f(u.debug, dbgParam === null ? 0 : dbgParam === 'depth' ? 2 : 1)

  let aspect = 1
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const r = el.getBoundingClientRect()
    cv.width = Math.round(r.width * dpr)
    cv.height = Math.round(r.height * dpr)
    gl.viewport(0, 0, cv.width, cv.height)
  }

  // ---- Input state (targets are eased every frame) ----
  const s = {
    tilt: [0, 0], tiltT: [0, 0],
    heart: 0,
    boost: 0, boostT: 0,
    kickAt: -100000, kickPos: [0.36, 0.73],
    gyro: false,
  }
  const toImage = (e) => {
    const r = el.getBoundingClientRect()
    // undo the 1.04 zoom used in the shader
    const x = 0.5 + ((e.clientX - r.left) / r.width - 0.5) / 1.04
    const y = 0.5 + ((e.clientY - r.top) / r.height - 0.5) / 1.04
    return [x, y]
  }
  const dist = (a, b) => Math.hypot((a[0] - b[0]) * aspect, a[1] - b[1])
  
  // pointer cursor over the belly so visitors can discover the kick (no hover animation)
  const onMove = (e) => { pointerOnBelly.value = dist(toImage(e), P.belly) < 0.2 }
  const onLeave = () => { pointerOnBelly.value = false }
  const onDown = (e) => {
    const p = toImage(e)
    if (dist(p, P.belly) < 0.2) {
      s.kickAt = performance.now()
      s.kickPos = p
      if (soundOn.value && audio) thump(audio.currentTime, 1.2)
    }
    askGyro()
  }

  // Phone tilt (iOS asks permission on the first tap)
  const onOrient = (e) => {
    if (e.beta == null) return
    s.gyro = true
    s.tiltT = [
      Math.max(-1, Math.min(1, (e.gamma || 0) / 25)),
      Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 25)),
    ]
  }
  let gyroAsked = false
  const askGyro = () => {
    if (gyroAsked) return
    gyroAsked = true
    const DOE = window.DeviceOrientationEvent
    if (DOE && typeof DOE.requestPermission === 'function') {
      DOE.requestPermission().then((r) => { if (r === 'granted') window.addEventListener('deviceorientation', onOrient) }).catch(() => {})
    }
  }
  window.addEventListener('deviceorientation', onOrient)

  // Scrolling speeds up the sky
  let lastY = window.scrollY
  const onScroll = () => {
    const dy = Math.abs(window.scrollY - lastY)
    lastY = window.scrollY
    s.boostT = Math.min(1, s.boostT + dy / 300)
  }

  // ---- Heartbeat sound (synthesized, only after the visitor turns it on) ----
  let audio = null, nextBeat = 0, beatTimer = 0
  const t0 = performance.now()
  const clock = () => (performance.now() - t0) / 1000
  function thump(when, strength = 1) {
    const o = audio.createOscillator()
    const g = audio.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(70, when)
    o.frequency.exponentialRampToValueAtTime(38, when + 0.14)
    g.gain.setValueAtTime(0.0001, when)
    g.gain.exponentialRampToValueAtTime(0.45 * strength, when + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.2)
    o.connect(g).connect(audio.destination)
    o.start(when)
    o.stop(when + 0.22)
  }
  const scheduleBeats = () => {
    // same rhythm as the shader: beats at phase 0 and 0.2 of a 0.9s cycle
    const now = clock()
    while (nextBeat < now + 0.4) {
      if (nextBeat >= now) {
        const at = audio.currentTime + (nextBeat - now)
        thump(at, 1)
        thump(at + 0.18, 0.6)
      }
      nextBeat += 0.9
    }
  }
  toggleSound = () => {
    soundOn.value = !soundOn.value
    if (soundOn.value) {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)()
      audio.resume()
      nextBeat = Math.ceil(clock() / 0.9) * 0.9
      beatTimer = setInterval(scheduleBeats, 150)
    } else {
      clearInterval(beatTimer)
    }
  }

  // ---- Render loop ----
  let visible = false, running = false, stopped = false, ready = false
  const lerp = (a, b, k) => a + (b - a) * k
  const loop = (now) => {
    if (stopped || !visible || document.hidden) { running = false; return }
    const t = clock()
    // idle drift so it moves in 3D even without a mouse
    const idle = s.gyro ? 0 : 0.35
    const tx = s.tiltT[0] + idle * Math.sin(t * 0.23)
    const ty = s.tiltT[1] + idle * Math.cos(t * 0.17)
    s.tilt[0] = lerp(s.tilt[0], tx, 0.05)
    s.tilt[1] = lerp(s.tilt[1], ty, 0.05)
    s.heart = lerp(s.heart, soundOn.value ? 1 : 0, 0.05)
    s.boostT *= 0.96
    s.boost = lerp(s.boost, s.boostT, 0.08)

    gl.uniform1f(u.t, t)
    gl.uniform2f(u.tilt, s.tilt[0], s.tilt[1])
    gl.uniform2f(u.light, s.tilt[0], s.tilt[1])
    gl.uniform1f(u.kickAge, (now - s.kickAt) / 1000)
    gl.uniform2f(u.kickPos, s.kickPos[0], s.kickPos[1])
    gl.uniform1f(u.heart, s.heart)
    gl.uniform1f(u.handAim, 0)
    gl.uniform1f(u.boost, s.boost)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    requestAnimationFrame(loop)
  }
  const start = () => {
    if (!ready || running || stopped) return
    running = true
    requestAnimationFrame(loop)
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) start()
  })
  const onVis = () => { if (!document.hidden && visible) start() }

  const img = new Image()
  img.onload = () => {
    if (stopped) return
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    aspect = img.naturalWidth / img.naturalHeight
    gl.uniform1f(u.aspect, aspect)
    gl.uniform2f(u.texel, 1.5 / img.naturalWidth, 1.5 / img.naturalHeight)
    resize()
    gl3d.value = true
    ready = true
    start()
  }
  img.src = props.texture

  window.addEventListener('resize', resize)
  window.addEventListener('scroll', onScroll, { passive: true })
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerleave', onLeave)
  el.addEventListener('pointerdown', onDown)
  document.addEventListener('visibilitychange', onVis)
  io.observe(el)

  cleanup = () => {
    stopped = true
    io.disconnect()
    clearInterval(beatTimer)
    audio?.close()
    window.removeEventListener('resize', resize)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('deviceorientation', onOrient)
    document.removeEventListener('visibilitychange', onVis)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
    el.removeEventListener('pointerdown', onDown)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <div ref="frame" class="living-painting"
       :class="{ 'is-gl': gl3d, 'on-belly': pointerOnBelly }">
    <img v-bind="$attrs">
    <canvas ref="canvas" class="living-painting__canvas" aria-hidden="true"></canvas>
    <button v-if="gl3d" type="button" class="living-painting__sound"
            :aria-pressed="soundOn" :aria-label="soundOn ? 'Mute heartbeat' : 'Play heartbeat'"
            @click.stop="toggleSound()">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
              :fill="soundOn ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.6"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>
.living-painting { position: relative; overflow: hidden; }
.living-painting img {
  display: block;
}
/* WebGL took over: keep the img for layout and alt text, but hide it */
.living-painting.is-gl img { opacity: 0; transition: none; }
.living-painting.on-belly { cursor: pointer; }
.living-painting__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.living-painting__sound {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  color: #fff;
  background: rgba(37, 37, 37, 0.35);
  backdrop-filter: blur(6px);
  opacity: 0.75;
  transition: opacity .2s ease, background .2s ease;
}
.living-painting__sound:hover,
.living-painting__sound:focus-visible,
.living-painting__sound[aria-pressed="true"] { opacity: 1; background: rgba(150, 45, 60, 0.6); }
</style>
