<script setup>
// "Late Pregnancy" repainted from scratch in code (no photo).
// Every part is its own layer with a real joint, so it can move:
// the hand strokes the belly with bending fingers, the arm moves at shoulder and
// elbow, chest and belly breathe, the neck sways, the sky spirals into the vortex,
// leaves sway, the baby breathes, the cradle hands rock, the water ripples.
// Interaction: 3D parallax (mouse / phone tilt), tap the belly -> kick,
// hover the belly -> heartbeat glow, optional heartbeat sound.
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineOptions({ inheritAttrs: false })

// Shape outlines shared by fills and clip paths
const BELLY = 'M 252 468 C 204 478, 152 516, 126 578 C 100 640, 104 718, 150 760 C 190 792, 250 788, 292 778 C 296 720, 286 650, 276 590 C 270 540, 270 500, 252 468 Z'
const BROWN = 'M 270 410 C 300 430, 340 440, 380 440 C 410 438, 424 420, 430 400 C 446 440, 432 500, 414 540 C 444 580, 452 640, 442 692 C 432 742, 402 772, 352 782 C 322 788, 300 784, 290 778 C 292 720, 284 650, 274 592 C 266 544, 262 470, 270 410 Z'
const PEEL = 'M 242 444 C 262 470, 292 506, 278 546 C 264 590, 294 640, 292 690 C 290 730, 298 760, 296 780 L 280 778 C 282 740, 274 700, 272 650 C 268 600, 250 560, 256 520 C 260 490, 250 466, 230 452 Z'
const POOL = 'M 92 700 C 140 676, 420 668, 484 698 C 476 742, 404 760, 362 802 C 300 814, 196 806, 116 792 C 76 762, 66 722, 92 700 Z'

const W = 752, H = 900
const VX = 354, VY = 222 // eye of the vortex = top of the neck

// ---------- seeded randomness so the painting is the same every visit ----------
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pick = (r, a) => a[Math.floor(r() * a.length)]
const f = (n) => n.toFixed(1)

// Sky: brush spirals flowing into the vortex
function makeSpirals() {
  const r = rng(7)
  const colors = ['#ffffff', '#f4f6fc', '#c6d6f1', '#aeb2e4', '#e9d3e6', '#8fa6de', '#d8e4f6', '#9a98d8']
  const out = []
  for (let i = 0; i < 64; i++) {
    const a0 = r() * Math.PI * 2
    const turns = 1.1 + r() * 0.9
    const rMax = 140 + r() * 360
    const squash = 0.46 + r() * 0.1
    let d = ''
    for (let s = 0; s <= 1.0001; s += 1 / 140) {
      const th = a0 + s * turns * Math.PI * 2
      const rad = rMax * Math.pow(1 - s, 0.85) + 12
      const x = VX + rad * Math.cos(th) + (1 - s) * 18
      const y = VY + rad * squash * Math.sin(th) - (1 - s) * 10
      d += (s === 0 ? 'M' : 'L') + f(x) + ' ' + f(y)
    }
    const dash = 120 + r() * 320
    out.push({
      d,
      color: pick(r, colors),
      width: 6 + r() * 26,
      opacity: 0.25 + r() * 0.4,
      dash: `${f(dash)} ${f(20 + r() * 70)} ${f(dash * 0.5)} ${f(10 + r() * 40)}`,
      speed: 14 + r() * 26,
      phase: r() * 400,
    })
  }
  return out
}

// Generic brush texture: short curved strokes inside a box
function makeStrokes(seed, n, [x0, y0, x1, y1], colors, { len = [20, 60], width = [2, 5], angle = 0, spread = 0.6, opacity = [0.35, 0.8] } = {}) {
  const r = rng(seed)
  const out = []
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0)
    const a = angle + (r() - 0.5) * spread
    const L = len[0] + r() * (len[1] - len[0])
    const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L
    const bend = (r() - 0.5) * L * 0.5
    const cx = (x + ex) / 2 - Math.sin(a) * bend, cy = (y + ey) / 2 + Math.cos(a) * bend
    out.push({
      d: `M${f(x)} ${f(y)} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`,
      color: pick(r, colors),
      width: width[0] + r() * (width[1] - width[0]),
      opacity: opacity[0] + r() * (opacity[1] - opacity[0]),
    })
  }
  return out
}

const spirals = makeSpirals()
const leftEdge = makeStrokes(11, 26, [-10, 60, 55, 560], ['#6d68bb', '#8a86d0', '#5d58aa', '#a9a7e0'], { len: [60, 160], width: [5, 16], angle: Math.PI / 2, spread: 0.5 })
const floorTop = makeStrokes(12, 70, [-40, 560, 760, 700], ['#ffffff', '#f2e6ef', '#e8c7dc', '#cfd9f2', '#efd9e6'], { len: [160, 420], width: [6, 18], angle: 0, spread: 0.1, opacity: [0.25, 0.55] })
const floorLow = makeStrokes(13, 90, [-40, 680, 760, 905], ['#e39ec4', '#c87fb6', '#8ea8e4', '#b9a5de', '#ffffff', '#f0c6dc', '#9c6fb5'], { len: [160, 420], width: [6, 20], angle: -0.05, spread: 0.14, opacity: [0.3, 0.65] })
const brownTex = makeStrokes(14, 320, [230, 360, 450, 790], ['#2e1a0b', '#4a2d15', '#6b4426', '#8a6034', '#5d5a24', '#3a2410', '#9a7040'], { len: [5, 16], width: [3, 8], angle: Math.PI / 2, spread: 3, opacity: [0.25, 0.6] })
const purpleTex = makeStrokes(15, 80, [100, 470, 300, 790], ['#5a1858', '#a23d90', '#d77cc0', '#7a2470', '#3d0e3f', '#c457a8'], { len: [40, 120], width: [8, 18], angle: Math.PI / 2 + 0.4, spread: 0.7, opacity: [0.18, 0.45] })
const poolTex = makeStrokes(16, 40, [80, 680, 490, 805], ['#1f2fae', '#3b55d8', '#5a74e4', '#2a3cc2', '#8aa2ee'], { len: [60, 180], width: [4, 12], angle: 0.08, spread: 0.2 })

// Fingers on the belly: [knuckle x, y, tip x, y, bend]
const fingers = [
  { k: [312, 574], tip: [284, 543], c: [292, 556], w: 13, phase: 0.0 },   // thumb
  { k: [298, 581], tip: [248, 574], c: [270, 572], w: 12, phase: 0.35 },
  { k: [293, 594], tip: [246, 606], c: [268, 596], w: 12, phase: 0.6 },
  { k: [296, 607], tip: [256, 633], c: [274, 620], w: 11, phase: 0.85 },
  { k: [307, 616], tip: [286, 643], c: [294, 630], w: 10, phase: 1.1 },
]
const groundFingers = [
  { k: [612, 804], tip: [566, 836] }, { k: [622, 810], tip: [590, 857] },
  { k: [638, 812], tip: [626, 862] }, { k: [654, 810], tip: [670, 850] },
  { k: [666, 798], tip: [706, 806] },
]

// ---------- live state ----------
const svg = ref(null)
const parts = {}
const setPart = (name) => (el) => { if (el) parts[name] = el }
const soundOn = ref(false)
const onBelly = ref(false)
const revealDone = ref(false)
let cleanup = () => {}
let toggleSound = () => {}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const el = svg.value
  const t0 = performance.now()
  const clock = () => (performance.now() - t0) / 1000
  const s = { tilt: [0, 0], tiltT: [0, 0], heart: 0, heartT: 0, kickAt: -1e9, kickPos: [330, 690], pointer: false, gyro: false }

  const rot = (node, a, cx, cy) => node && node.setAttribute('transform', `rotate(${a.toFixed(3)} ${cx} ${cy})`)
  const scl = (node, k, cx, cy, ky = k) => node && node.setAttribute('transform', `translate(${cx} ${cy}) scale(${k.toFixed(4)} ${ky.toFixed(4)}) translate(${-cx} ${-cy})`)
  const mv = (node, x, y) => node && node.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`)

  // brushstroke entrance
  const revealPaths = el.querySelectorAll('.reveal-stroke')
  revealPaths.forEach((p, i) => {
    const len = p.getTotalLength()
    p.style.strokeDasharray = `${len} ${len}`
    p.style.strokeDashoffset = reduce ? 0 : len
    p.dataset.len = len
    p.dataset.delay = i * 0.16
  })
  if (reduce) revealDone.value = true

  const spiralEls = el.querySelectorAll('.spiral')
  const toSvg = (e) => {
    const r = el.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]
  }
  const inBelly = ([x, y]) => Math.hypot((x - 290) / 175, (y - 650) / 140) < 1
  const onMove = (e) => {
    const p = toSvg(e)
    s.pointer = true
    if (!s.gyro) s.tiltT = [(p[0] / W - 0.5) * 2, (p[1] / H - 0.5) * 2]
    onBelly.value = inBelly(p)
    s.heartT = onBelly.value ? 1 : 0
  }
  const onLeave = () => { s.pointer = false; if (!s.gyro) s.tiltT = [0, 0]; s.heartT = 0; onBelly.value = false }
  const onDown = (e) => {
    const p = toSvg(e)
    if (inBelly(p)) {
      s.kickAt = performance.now(); s.kickPos = p
      if (soundOn.value && audio) thump(audio.currentTime, 1.2)
    }
    askGyro()
  }
  const onOrient = (e) => {
    if (e.beta == null) return
    s.gyro = true
    s.tiltT = [Math.max(-1, Math.min(1, (e.gamma || 0) / 25)), Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 25))]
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

  // heartbeat sound (synthesized, only after the visitor presses the button)
  let audio = null, nextBeat = 0, beatTimer = 0
  function thump(when, strength = 1) {
    const o = audio.createOscillator(), g = audio.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(70, when)
    o.frequency.exponentialRampToValueAtTime(38, when + 0.14)
    g.gain.setValueAtTime(0.0001, when)
    g.gain.exponentialRampToValueAtTime(0.45 * strength, when + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.2)
    o.connect(g).connect(audio.destination)
    o.start(when); o.stop(when + 0.22)
  }
  const scheduleBeats = () => {
    const now = clock()
    while (nextBeat < now + 0.4) {
      if (nextBeat >= now) {
        const at = audio.currentTime + (nextBeat - now)
        thump(at, 1); thump(at + 0.18, 0.6)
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
    } else clearInterval(beatTimer)
  }

  let raf = 0, visible = true
  const lerp = (a, b, k) => a + (b - a) * k
  const frame = () => {
    raf = 0
    if (!visible || document.hidden) return
    const t = clock()

    // entrance
    if (!revealDone.value) {
      let done = true
      revealPaths.forEach((p) => {
        const k = Math.min(1, Math.max(0, (t - +p.dataset.delay) / 1.1))
        const e = 1 - Math.pow(1 - k, 3)
        p.style.strokeDashoffset = +p.dataset.len * (1 - e)
        if (k < 1) done = false
      })
      if (done) revealDone.value = true
    }

    if (!reduce) {
      // input easing
      const idle = s.pointer || s.gyro ? 0 : 0.4
      s.tilt[0] = lerp(s.tilt[0], s.tiltT[0] + idle * Math.sin(t * 0.23), 0.05)
      s.tilt[1] = lerp(s.tilt[1], s.tiltT[1] + idle * Math.cos(t * 0.17), 0.05)
      s.heart = lerp(s.heart, Math.max(s.heartT, soundOn.value ? 1 : 0), 0.06)

      // parallax depth layers
      const [tx, ty] = s.tilt
      mv(parts.sky, tx * -6, ty * -4)
      mv(parts.floor, tx * -2, ty * -1)
      mv(parts.figure, tx * 8, ty * 5)
      mv(parts.cradleLayer, tx * 6, ty * 4)

      // sky flows into the vortex
      spiralEls.forEach((p, i) => { p.style.strokeDashoffset = -(spirals[i].phase + t * spirals[i].speed) })
      rot(parts.vortexGlow, t * -8, VX, VY)
      parts.vortexGlow?.setAttribute('opacity', (0.55 + 0.25 * Math.sin(t * 0.6)).toFixed(3))

      // breathing
      const breath = 0.5 + 0.5 * Math.sin(t * 1.05)
      const age = (performance.now() - s.kickAt) / 1000
      const kick = age < 3 ? Math.exp(-age * 2.4) * Math.sin(age * 16) : 0
      scl(parts.belly, 1 + 0.018 * breath, 290, 780, 1 + 0.012 * breath)
      mv(parts.chest, 0, -2.2 * breath)
      if (parts.kickBump) {
        parts.kickBump.setAttribute('cx', s.kickPos[0]); parts.kickBump.setAttribute('cy', s.kickPos[1])
        parts.kickBump.setAttribute('r', (26 + 22 * Math.abs(kick)).toFixed(1))
        parts.kickBump.setAttribute('opacity', (Math.abs(kick) * 0.9).toFixed(3))
      }
      if (kick) scl(parts.bellyKick, 1 + 0.03 * kick, s.kickPos[0], s.kickPos[1])

      // heartbeat glow
      const ph = (t / 0.9) % 1
      const beat = Math.exp(-((ph * 14) ** 2)) + 0.6 * Math.exp(-(((ph - 0.2) * 14) ** 2))
      parts.heartGlow?.setAttribute('opacity', (s.heart * 0.55 * beat + (age < 2 ? 0.5 * Math.exp(-age * 2) : 0)).toFixed(3))

      // neck sways into the vortex
      rot(parts.neck, 1.6 * Math.sin(t * 0.5) + tx * 0.8, 354, 338)

      // arm: shoulder, elbow, wrist, fingers (a slow caress)
      const c = Math.sin(t * 0.75)
      rot(parts.upperArm, 1.2 * c, 436, 372)
      rot(parts.forearm, 3.2 * c, 507, 524)
      rot(parts.hand, -4 * Math.sin(t * 0.75 - 0.7), 344, 592)
      fingers.forEach((fg, i) => rot(parts['finger' + i], 7 * Math.sin(t * 0.75 - 1.1 - fg.phase), fg.k[0], fg.k[1]))

      // leaves and small fruit
      rot(parts.leaves, 5 * Math.sin(t * 1.3) + 2.5 * Math.sin(t * 2.9), 168, 372)
      rot(parts.fruit, 1.5 * Math.sin(t * 0.9), 255, 420)
      rot(parts.claws, 3 * Math.sin(t * 1.1 + 1), 250, 430)

      // cradle rocks, baby breathes, ground fingers tap
      rot(parts.cradle, 2.2 * Math.sin(t * 0.6), 640, 790)
      scl(parts.baby, 1 + 0.06 * (0.5 + 0.5 * Math.sin(t * 1.6)), 650, 690)
      groundFingers.forEach((g, i) => rot(parts['gfinger' + i], 6 * Math.max(0, Math.sin(t * 1.4 - i * 0.5)) ** 3, g.k[0], g.k[1]))

      // water ripples
      parts.rippleNoise?.setAttribute('baseFrequency', `${(0.012 + 0.002 * Math.sin(t * 0.8)).toFixed(4)} ${(0.06 + 0.01 * Math.sin(t * 1.1)).toFixed(4)}`)
      parts.rippleNoise?.setAttribute('seed', String(Math.floor(t * 3) % 50))
    }

    if (!reduce || !revealDone.value) raf = requestAnimationFrame(frame)
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(frame) }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() })
  const onVis = () => { if (!document.hidden) start() }

  io.observe(el)
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerleave', onLeave)
  el.addEventListener('pointerdown', onDown)
  window.addEventListener('deviceorientation', onOrient)
  document.addEventListener('visibilitychange', onVis)
  start()

  cleanup = () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    clearInterval(beatTimer)
    audio?.close()
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
    el.removeEventListener('pointerdown', onDown)
    window.removeEventListener('deviceorientation', onOrient)
    document.removeEventListener('visibilitychange', onVis)
  }
})
onBeforeUnmount(() => cleanup())
</script>

<template>
  <div class="painted-scene" :class="{ 'on-belly': onBelly }">
    <svg ref="svg" :viewBox="`0 0 ${W} ${H}`" role="img" v-bind="$attrs" class="painted-scene__svg">
      <defs>
        <!-- painterly wobble on every edge -->
        <filter id="ps-paint" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
 <filter id="ps-blend" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="b" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ps-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="ps-ripple" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence :ref="setPart('rippleNoise')" type="turbulence" baseFrequency="0.012 0.06" numOctaves="2" seed="1" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="10" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <!-- canvas weave -->
        <filter id="ps-canvas" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.85" numOctaves="2" seed="9" />
          <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.28  0 0 0 0.55 0" />
        </filter>

        <linearGradient id="ps-skyGrad" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stop-color="#8c90d4" />
          <stop offset="0.28" stop-color="#b9c6ec" />
          <stop offset="0.55" stop-color="#e3eaf6" />
          <stop offset="0.7" stop-color="#f3f1f4" />
        </linearGradient>
        <radialGradient id="ps-vortexGrad" cx="0.47" cy="0.25" r="0.35">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.5" stop-color="#eef2fb" stop-opacity="0.5" />
          <stop offset="1" stop-color="#eef2fb" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="ps-skyFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stop-color="#fff" />
          <stop offset="0.72" stop-color="#000" />
        </linearGradient>
        <mask id="ps-skyMask"><rect x="-50" y="-50" :width="W + 100" :height="H + 100" fill="url(#ps-skyFade)" /></mask>
        <linearGradient id="ps-floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3eef2" />
          <stop offset="1" stop-color="#ecdde8" />
        </linearGradient>
        <radialGradient id="ps-purple" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#d86fbc" />
          <stop offset="0.35" stop-color="#9a2f88" />
          <stop offset="0.75" stop-color="#5c1659" />
          <stop offset="1" stop-color="#2e0a30" />
        </radialGradient>
        <radialGradient id="ps-brown" cx="0.5" cy="0.7" r="0.7">
          <stop offset="0" stop-color="#6a5a26" />
          <stop offset="0.4" stop-color="#4d3015" />
          <stop offset="1" stop-color="#2a170a" />
        </radialGradient>
        <linearGradient id="ps-skin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#c9958a" />
          <stop offset="0.35" stop-color="#efcdbb" />
          <stop offset="0.7" stop-color="#e5bba6" />
          <stop offset="1" stop-color="#b98478" />
        </linearGradient>
        <linearGradient id="ps-skinV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#efcfbe" />
          <stop offset="1" stop-color="#d7a796" />
        </linearGradient>
        <linearGradient id="ps-fruit" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stop-color="#5f7f32" />
          <stop offset="0.45" stop-color="#8a9a4a" />
          <stop offset="0.7" stop-color="#c46aa6" />
          <stop offset="1" stop-color="#8e2f80" />
        </linearGradient>
        <linearGradient id="ps-cradle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d48ac6" />
          <stop offset="0.5" stop-color="#a24a96" />
          <stop offset="1" stop-color="#6e2a6a" />
        </linearGradient>
        <radialGradient id="ps-pool" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stop-color="#2233b8" />
          <stop offset="0.7" stop-color="#3550d6" />
          <stop offset="1" stop-color="#7f9cec" />
        </radialGradient>
        <radialGradient id="ps-warm"><stop offset="0" stop-color="#ffb08a" stop-opacity="0.9" /><stop offset="1" stop-color="#ff7a6a" stop-opacity="0" /></radialGradient>

        <clipPath id="ps-bellyClip"><path :d="BELLY" /></clipPath>
        <clipPath id="ps-brownClip"><path :d="BROWN" /></clipPath>
        <clipPath id="ps-poolClip"><path :d="POOL" /></clipPath>
        <clipPath id="ps-frame"><rect :width="W" :height="H" /></clipPath>

        <!-- brushstroke entrance -->
        <mask id="ps-reveal">
          <rect :width="W" :height="H" :fill="revealDone ? '#fff' : '#000'" />
          <g v-if="!revealDone" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="150">
            <path class="reveal-stroke" d="M -60 60 C 200 20, 500 110, 820 40" />
            <path class="reveal-stroke" d="M 820 170 C 560 230, 260 130, -60 210" />
            <path class="reveal-stroke" d="M -60 330 C 220 290, 520 380, 820 300" />
            <path class="reveal-stroke" d="M 820 440 C 540 500, 240 400, -60 470" />
            <path class="reveal-stroke" d="M -60 590 C 260 540, 520 640, 820 570" />
            <path class="reveal-stroke" d="M 820 710 C 520 760, 240 680, -60 740" />
            <path class="reveal-stroke" d="M -60 860 C 240 820, 520 900, 820 840" />
          </g>
        </mask>
      </defs>

      <g clip-path="url(#ps-frame)" mask="url(#ps-reveal)">
        <!-- ================= SKY ================= -->
        <g :ref="setPart('sky')">
          <rect x="-40" y="-40" :width="W + 80" :height="H + 80" fill="url(#ps-skyGrad)" />
          <g mask="url(#ps-skyMask)" filter="url(#ps-blend)">
            <g fill="none" stroke-linecap="round">
              <path v-for="(p, i) in leftEdge" :key="'le' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
              <path v-for="(p, i) in spirals" :key="'sp' + i" class="spiral" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" :stroke-dasharray="p.dash" />
            </g>
            <ellipse :ref="setPart('vortexGlow')" :cx="VX" :cy="VY" rx="120" ry="58" fill="url(#ps-vortexGrad)" />
          </g>
        </g>

        <!-- ================= FLOOR ================= -->
        <g :ref="setPart('floor')">
          <path d="M -40 600 C 200 570, 520 590, 800 560 L 800 940 L -40 940 Z" fill="url(#ps-floorGrad)" filter="url(#ps-paint)" />
          <g fill="none" stroke-linecap="round" filter="url(#ps-blend)">
            <path v-for="(p, i) in floorTop" :key="'ft' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
            <path v-for="(p, i) in floorLow" :key="'fl' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
          </g>
          <!-- small pool under the cradle hand -->
          <ellipse cx="640" cy="842" rx="95" ry="22" fill="#9fb8ee" opacity="0.8" filter="url(#ps-ripple)" />
        </g>

        <!-- ================= FIGURE ================= -->
        <g :ref="setPart('figure')">
          <!-- blue pool / reflection under the belly -->
          <g filter="url(#ps-ripple)">
            <path :d="POOL" fill="url(#ps-pool)" />
            <g clip-path="url(#ps-poolClip)" fill="none" stroke-linecap="round">
              <path v-for="(p, i) in poolTex" :key="'pt' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
            </g>
          </g>

          <g :ref="setPart('belly')" filter="url(#ps-paint)">
            <g :ref="setPart('bellyKick')">
              <!-- purple eggplant skin -->
              <path :d="BELLY" fill="url(#ps-purple)" />
              <g clip-path="url(#ps-bellyClip)" fill="none" stroke-linecap="round" filter="url(#ps-blend)">
                <path v-for="(p, i) in purpleTex" :key="'pu' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
                <path d="M 150 540 C 130 590, 128 650, 150 710" stroke="#f2b4de" stroke-width="7" opacity="0.7" />
                <path d="M 205 505 C 185 520, 170 545, 165 570" stroke="#ffd6f0" stroke-width="5" opacity="0.8" />
              </g>
              <!-- brown inner body -->
              <path :d="BROWN" fill="url(#ps-brown)" />
              <g clip-path="url(#ps-brownClip)" fill="none" stroke-linecap="round" filter="url(#ps-blend)">
                <path v-for="(p, i) in brownTex" :key="'br' + i" :d="p.d" :stroke="p.color" :stroke-width="p.width" :opacity="p.opacity" />
              </g>
              <!-- peeled pink layer with gold crack -->
              <path :d="PEEL" fill="#e47cc4" />
              <path d="M 246 446 C 262 470, 290 505, 276 545 C 262 590, 292 640, 290 690 C 288 730, 297 760, 294 778" fill="none" stroke="#f6d27a" stroke-width="2.6" />
              <path d="M 236 452 C 250 480, 268 520, 258 552 C 248 590, 274 640, 276 690 C 277 730, 284 760, 282 776" fill="none" stroke="#fff0fa" stroke-width="2" opacity="0.8" />
              <ellipse :ref="setPart('kickBump')" cx="330" cy="690" r="26" fill="url(#ps-warm)" opacity="0" />
            </g>
          </g>
          <ellipse :ref="setPart('heartGlow')" cx="300" cy="660" rx="150" ry="120" fill="url(#ps-warm)" opacity="0" style="mix-blend-mode: screen" />

          <!-- small fruit on the shoulder, stem and leaves -->
          <g :ref="setPart('fruit')" filter="url(#ps-paint)">
            <g :ref="setPart('claws')" fill="none" stroke-linecap="round">
              <path d="M 252 432 C 236 446, 238 466, 222 478" stroke="#fff4fb" stroke-width="9" />
              <path d="M 252 432 C 236 446, 238 466, 222 478" stroke="#ec9bd0" stroke-width="6" />
              <path d="M 262 444 C 246 458, 252 482, 236 494" stroke="#fff4fb" stroke-width="9" />
              <path d="M 262 444 C 246 458, 252 482, 236 494" stroke="#ec9bd0" stroke-width="6" />
              <path d="M 268 458 C 256 474, 262 494, 248 506" stroke="#fff4fb" stroke-width="8" />
              <path d="M 268 458 C 256 474, 262 494, 248 506" stroke="#ec9bd0" stroke-width="5" />
            </g>
            <path d="M 268 422 C 244 444, 204 448, 178 432 C 148 414, 142 382, 166 369 C 190 357, 226 368, 252 386 C 264 396, 272 410, 268 422 Z" fill="url(#ps-fruit)" />
            <path d="M 170 378 C 190 372, 214 380, 230 392" fill="none" stroke="#d9e6a8" stroke-width="4" opacity="0.7" />
            <path d="M 160 378 C 168 366, 182 364, 190 372 C 182 382, 168 384, 160 378 Z" fill="#4f7a2c" />
            <g :ref="setPart('leaves')">
              <path d="M 168 370 C 152 350, 136 336, 120 322" fill="none" stroke="#5c8a30" stroke-width="4" stroke-linecap="round" />
              <path d="M 140 346 C 120 352, 112 372, 118 392 C 136 384, 146 366, 140 346 Z" fill="#4c8a34" />
              <path d="M 150 354 C 158 338, 178 334, 194 344 C 182 358, 164 360, 150 354 Z" fill="#66a046" />
              <path d="M 124 328 C 110 320, 104 306, 110 296 C 122 302, 128 316, 124 328 Z" fill="#5a9640" />
            </g>
          </g>

          <!-- chest + shoulders + corset opening -->
          <g :ref="setPart('chest')" filter="url(#ps-paint)">
            <path d="M 234 372 C 230 330, 276 298, 326 300 L 386 306 C 430 316, 464 350, 462 394 C 446 400, 430 390, 420 380 C 380 376, 300 374, 246 382 Z" fill="url(#ps-skinV)" />
            <path d="M 254 376 L 268 364 L 282 380 L 298 365 L 318 382 L 342 367 L 362 384 L 388 369 L 408 386 L 428 376 C 422 420, 402 444, 378 448 C 354 452, 330 446, 316 440 C 294 428, 268 408, 254 376 Z" fill="#2a1508" stroke="#d6ad4c" stroke-width="3" stroke-linejoin="round" />
            <path d="M 300 400 C 318 420, 350 428, 380 418" fill="none" stroke="#6b4426" stroke-width="5" opacity="0.7" />
          </g>

          <!-- neck reaching into the vortex -->
          <g :ref="setPart('neck')" filter="url(#ps-paint)">
            <path d="M 322 338 C 326 300, 331 262, 328 228 C 340 216, 368 216, 380 226 C 377 262, 382 302, 388 338 Z" fill="url(#ps-skin)" />
            <ellipse cx="354" cy="225" rx="26" ry="7" fill="#c3948a" />
            <path d="M 340 240 C 342 280, 340 310, 344 334" fill="none" stroke="#f7ddd0" stroke-width="5" opacity="0.7" stroke-linecap="round" />
          </g>

          <!-- arm: shoulder > elbow > wrist > fingers -->
          <g :ref="setPart('upperArm')" filter="url(#ps-paint)">
            <path d="M 428 362 C 456 378, 482 420, 502 460 C 516 490, 524 514, 518 532 L 494 526 C 484 496, 464 460, 444 430 C 432 410, 424 392, 418 378 Z" fill="url(#ps-skin)" />
            <g :ref="setPart('forearm')">
              <path d="M 520 526 C 510 546, 474 562, 432 574 C 402 584, 372 592, 346 602 L 340 582 C 366 572, 396 562, 426 552 C 460 540, 488 524, 496 516 Z" fill="url(#ps-skinV)" />
              <path d="M 500 532 C 470 548, 420 562, 360 586" fill="none" stroke="#f7ddd0" stroke-width="4" opacity="0.6" stroke-linecap="round" />
              <g :ref="setPart('hand')">
                <path d="M 352 580 C 336 568, 314 564, 300 572 C 285 580, 280 600, 290 616 C 306 626, 332 620, 350 606 Z" fill="#e7bfa9" />
                <g v-for="(fg, i) in fingers" :key="'fg' + i" :ref="setPart('finger' + i)" fill="none" stroke-linecap="round">
                  <path :d="`M${fg.k[0]} ${fg.k[1]} Q${fg.c[0]} ${fg.c[1]} ${fg.tip[0]} ${fg.tip[1]}`" stroke="#a87064" :stroke-width="fg.w + 3" />
                  <path :d="`M${fg.k[0]} ${fg.k[1]} Q${fg.c[0]} ${fg.c[1]} ${fg.tip[0]} ${fg.tip[1]}`" stroke="#ecc6b2" :stroke-width="fg.w" />
                  <circle :cx="fg.tip[0]" :cy="fg.tip[1]" :r="fg.w * 0.28" fill="#c9665c" />
                </g>
              </g>
            </g>
          </g>
        </g>

        <!-- ================= CRADLE HANDS + BABY ================= -->
        <g :ref="setPart('cradleLayer')" filter="url(#ps-paint)">
          <g :ref="setPart('cradle')">
            <path d="M 618 708 C 616 740, 614 770, 610 806 L 664 806 C 660 770, 660 740, 664 708 Z" fill="#8e3c86" />
            <path d="M 496 642 C 496 598, 562 594, 608 630 C 636 652, 656 690, 652 716 C 616 716, 574 704, 542 686 C 510 670, 496 662, 496 642 Z" fill="url(#ps-cradle)" />
            <path d="M 750 636 C 754 666, 724 694, 692 708 C 672 716, 652 716, 640 714 C 644 690, 664 654, 696 634 C 720 616, 746 610, 750 636 Z" fill="url(#ps-cradle)" />
            <g fill="none" stroke="#c272b6" stroke-width="9" stroke-linecap="round">
              <path d="M 508 626 C 498 616, 500 604, 512 600" />
              <path d="M 520 616 C 514 604, 520 594, 532 594" />
              <path d="M 740 630 C 750 620, 748 608, 738 604" />
              <path d="M 728 624 C 734 612, 728 602, 718 600" />
            </g>
            <path d="M 540 640 C 570 650, 600 668, 630 696" fill="none" stroke="#eab4dc" stroke-width="4" opacity="0.7" />
            <g :ref="setPart('baby')">
              <ellipse cx="640" cy="690" rx="24" ry="12" fill="#d98cc6" />
              <circle cx="664" cy="684" r="10" fill="#e3a0d0" />
              <path d="M 622 692 C 630 700, 650 702, 660 694" fill="none" stroke="#9a4a90" stroke-width="2.5" />
            </g>
          </g>
          <ellipse cx="638" cy="806" rx="40" ry="16" fill="#9a4490" />
          <g v-for="(g, i) in groundFingers" :key="'gf' + i" :ref="setPart('gfinger' + i)" fill="none" stroke-linecap="round">
            <path :d="`M${g.k[0]} ${g.k[1]} L${g.tip[0]} ${g.tip[1]}`" stroke="#6e2a6a" stroke-width="13" />
            <path :d="`M${g.k[0]} ${g.k[1]} L${g.tip[0]} ${g.tip[1]}`" stroke="#b25aa6" stroke-width="10" />
          </g>
        </g>

        <!-- signature -->
        <path d="M 704 878 C 712 860, 724 858, 722 872 C 720 884, 708 880, 716 868 L 736 862 M 712 884 L 742 880" fill="none" stroke="#c8343c" stroke-width="2.2" stroke-linecap="round" />

        <!-- canvas texture over everything -->
        <rect :width="W" :height="H" filter="url(#ps-canvas)" opacity="0.18" style="mix-blend-mode: multiply" pointer-events="none" />
      </g>
    </svg>

    <button type="button" class="painted-scene__sound"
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
.painted-scene { position: relative; }
.painted-scene__svg { display: block; width: 100%; height: auto; touch-action: manipulation; }
.painted-scene.on-belly .painted-scene__svg { cursor: pointer; }
.painted-scene__sound {
  position: absolute; right: 12px; bottom: 12px;
  width: 36px; height: 36px; display: grid; place-items: center;
  border-radius: 999px; color: #fff;
  background: rgba(37, 37, 37, 0.35); backdrop-filter: blur(6px);
  opacity: 0.75; transition: opacity .2s ease, background .2s ease;
}
.painted-scene__sound:hover,
.painted-scene__sound:focus-visible,
.painted-scene__sound[aria-pressed="true"] { opacity: 1; background: rgba(150, 45, 60, 0.6); }
</style>
