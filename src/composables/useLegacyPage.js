import { onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { t } from '../i18n'

/**
 * Shared behaviour for every converted page (ported from the old js/main.js):
 * mobile menu, fade-in on scroll, collections dropdown, artwork lightbox with zoom/drag,
 * page-specific stylesheets and <body> classes, and the page's own script.
 *
 * Everything added here is removed again when the page unmounts, so pages
 * never leak listeners or styles into each other.
 */
export function useLegacyPage(rootRef, { bodyClass = '', stylesheets = [], script = null } = {}) {
  const router = useRouter()
  const cleanups = []
  const $ = (id) => document.getElementById(id)

  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, options)
    cleanups.push(() => target.removeEventListener(type, handler, options))
  }

  /* ---------- Mobile menu ---------- */
  const isMenuOpen = () => {
    const menu = $('mobileMenu')
    return !!menu && !menu.classList.contains('hidden')
  }

  function toggleMenu(forceState) {
    const menu = $('mobileMenu')
    const toggle = $('mobileMenuToggle')
    if (!menu) return
    const open = typeof forceState === 'boolean' ? forceState : !isMenuOpen()
    menu.classList.toggle('hidden', !open)
    toggle?.setAttribute('aria-expanded', String(open))
  }

  const closeMobileMenu = () => toggleMenu(false)

  function goBack() {
    if (window.history.length > 1) router.back()
    else router.push('/')
  }

  /* ---------- Artwork lightbox ---------- */
  let zoom = 1
  let offsetX = 0
  let offsetY = 0

  const resetZoom = () => { zoom = 1; offsetX = 0; offsetY = 0 }

  function showLightbox() {
    $('artworkLightbox').classList.remove('hidden')
    document.body.style.overflow = 'hidden'
  }

  // Detail view: show the gallery image instantly (already downloaded), then swap
  // in the best version we have (data-full = full original resolution) once it
  // has loaded. A newer open/close cancels a swap that is still loading.
  let loadToken = 0

  function showBest(target, image, token) {
    const best = new URL(image.dataset.full || image.src, location.href).href
    target.alt = image.alt
    target.src = image.currentSrc || image.src
    if (target.src === best) return Promise.resolve()

    const hiRes = new Image()
    hiRes.src = best
    return hiRes.decode()
      .then(() => { if (token === loadToken) target.src = best })
      .catch(() => {}) // keep the gallery image if the large file fails
  }

  function loadBest(pairs) {
    const token = ++loadToken
    const lightbox = $('artworkLightbox')
    lightbox.classList.add('is-loading')
    Promise.all(pairs.map(([target, image]) => showBest(target, image, token)))
      .finally(() => { if (token === loadToken) lightbox.classList.remove('is-loading') })
  }

  function openArtwork(button) {
    setCurrent(button)
    const image = button?.querySelector('img')
    const lightboxImage = $('lightboxImage')
    const triptych = $('lightboxTriptych')
    if (!image || !$('artworkLightbox') || !lightboxImage) return

    if (triptych) {
      triptych.classList.add('hidden')
      triptych.classList.remove('flex')
      triptych.style.transform = ''
    }
    lightboxImage.classList.remove('hidden')
    loadBest([[lightboxImage, image]])
    resetZoom()
    lightboxImage.style.transform = 'translate(0px, 0px) scale(1)'
    showLightbox()
  }

  function openTriptych(button) {
    const lightboxImage = $('lightboxImage')
    const triptych = $('lightboxTriptych')
    if (!$('artworkLightbox') || !lightboxImage || !triptych) return

    const images = button.querySelectorAll('img')
    if (images.length !== 3) return
    setCurrent(button)
    loadBest([...images].map((image, index) => [$(`triptychImage${index + 1}`), image]))

    lightboxImage.classList.add('hidden')
    lightboxImage.style.transform = 'translate(0px, 0px) scale(1)'
    triptych.classList.remove('hidden')
    triptych.classList.add('flex')
    resetZoom()
    triptych.style.transform = 'translate(0px, 0px) scale(1)'
    showLightbox()
  }

  function closeArtwork() {
    const lightbox = $('artworkLightbox')
    const lightboxImage = $('lightboxImage')
    const triptych = $('lightboxTriptych')
    if (!lightbox || !lightboxImage) return

    loadToken++ // cancel any high-resolution image still loading
    lightbox.classList.add('hidden')
    lightbox.classList.remove('is-loading')
    lightboxImage.removeAttribute('src')
    lightboxImage.classList.remove('hidden')
    lightboxImage.style.transform = 'translate(0px, 0px) scale(1)'
    if (triptych) {
      triptych.classList.add('hidden')
      triptych.classList.remove('flex')
      triptych.style.transform = ''
      triptych.querySelectorAll('img').forEach((img) => { img.removeAttribute('src'); img.style.transform = '' })
    }
    resetZoom()
    document.body.style.overflow = ''
    current = null
  }

  /* ---------- Browsing the gallery in the detail view ---------- */
  // Previous / next arrows, the arrow keys and a swipe move through the artworks
  // of the gallery the opened one belongs to, wrapping around at either end.
  let current = null
  let navPrev = null
  let navNext = null
  let navCounter = null
  let caption = null

  const galleryButtons = (button) => {
    const gallery = button?.closest('[id$="-gallery"]') || button?.closest('section')
    return gallery ? [...gallery.querySelectorAll('button')].filter((b) => b.querySelector('img')) : []
  }

  function setCurrent(button) {
    current = button
    const buttons = galleryButtons(button)
    const many = buttons.length > 1
    ;[navPrev, navNext, navCounter].forEach((el) => el?.classList.toggle('hidden', !many))
    if (navCounter && many) navCounter.textContent = `${buttons.indexOf(button) + 1} / ${buttons.length}`
    fillCaption(button)
  }

  // Details panel: the title, year/medium and size shown under the card in the gallery.
  // White text on its own dark, semi-transparent panel stays readable on light and dark artworks alike.
  function fillCaption(button) {
    if (!caption) return
    const card = button?.closest('article')
    const title = card?.querySelector('h2')?.textContent.trim()
    caption.replaceChildren()
    caption.classList.toggle('hidden', !title)
    if (!title) return
    const heading = document.createElement('p')
    heading.className = 'text-sm sm:text-base font-medium leading-snug'
    heading.textContent = title
    caption.appendChild(heading)
    card.querySelectorAll('h2 ~ p').forEach((line) => {
      const text = line.textContent.replace(/\s+/g, ' ').trim()
      if (!text) return
      const row = document.createElement('p')
      row.className = 'text-xs sm:text-sm text-white/80 leading-snug mt-0.5'
      row.textContent = text
      caption.appendChild(row)
    })
    caption.style.opacity = '1'
  }

  function stepArtwork(direction) {
    const lightbox = $('artworkLightbox')
    if (!current || !lightbox || lightbox.classList.contains('hidden')) return
    const buttons = galleryButtons(current)
    if (buttons.length < 2) return
    const next = buttons[(buttons.indexOf(current) + direction + buttons.length) % buttons.length]
    if (next.querySelectorAll('img').length === 3) openTriptych(next)
    else openArtwork(next)
    // Keep the grid in step, so closing the detail view lands on the last artwork seen
    next.scrollIntoView({ block: 'center' })
  }

  function setupGalleryNavigation(lightbox) {
    const makeButton = (label, symbol, side, direction) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `lightbox-nav hidden absolute ${side} top-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-black/45 hover:bg-black/70 ring-1 ring-white/25 text-white text-3xl sm:text-4xl leading-none pb-1 z-[110]`
      button.setAttribute('aria-label', label)
      button.textContent = symbol
      button.addEventListener('click', (event) => { event.stopPropagation(); stepArtwork(direction) })
      lightbox.appendChild(button)
      cleanups.push(() => button.remove())
      return button
    }
    navPrev = makeButton(t('common.previous_artwork'), '‹', 'left-2 sm:left-6', -1)
    navNext = makeButton(t('common.next_artwork'), '›', 'right-2 sm:right-6', 1)

    navCounter = document.createElement('p')
    navCounter.className = 'hidden absolute top-[22px] left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/55 text-sm tracking-wider text-white z-[110] pointer-events-none'
    navCounter.setAttribute('aria-live', 'polite')
    lightbox.appendChild(navCounter)
    cleanups.push(() => navCounter.remove())

    // Phones: a slim strip along the bottom edge; larger screens: a panel in the bottom-right corner
    caption = document.createElement('div')
    caption.className = 'lightbox-caption hidden absolute z-[110] pointer-events-none text-white bg-black/65 backdrop-blur-sm transition-opacity duration-200 inset-x-0 bottom-0 px-4 pt-2.5 pb-3 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-sm sm:rounded-xl sm:px-5 sm:py-3.5'
    caption.setAttribute('aria-live', 'polite')
    lightbox.appendChild(caption)
    cleanups.push(() => caption.remove())

    listen(document, 'keydown', (event) => {
      if (lightbox.classList.contains('hidden')) return
      if (event.key === 'ArrowRight') { event.preventDefault(); stepArtwork(1) }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); stepArtwork(-1) }
      else if (event.key === 'Escape') closeArtwork()
    })

    // Swipe left / right on touch screens (only when not zoomed in, where dragging pans the image)
    let touchX = null
    let touchY = null
    listen(lightbox, 'touchstart', (event) => {
      if (event.touches.length !== 1 || zoom > 1) { touchX = null; return }
      touchX = event.touches[0].clientX
      touchY = event.touches[0].clientY
    }, { passive: true })
    listen(lightbox, 'touchend', (event) => {
      if (touchX === null || zoom > 1) return
      const dx = event.changedTouches[0].clientX - touchX
      const dy = event.changedTouches[0].clientY - touchY
      touchX = null
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) stepArtwork(dx < 0 ? 1 : -1)
    }, { passive: true })
  }

  // Keep the zoomed element inside the lightbox bounds
  function clampOffsets(element, lightbox) {
    const maxX = Math.max(0, (element.offsetWidth * zoom - lightbox.clientWidth) / 2)
    const maxY = Math.max(0, (element.offsetHeight * zoom - lightbox.clientHeight) / 2)
    offsetX = Math.max(-maxX, Math.min(maxX, offsetX))
    offsetY = Math.max(-maxY, Math.min(maxY, offsetY))
  }

  const applyTransform = (element) => {
    element.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`
  }

  function zoomArtwork(change) {
    const lightbox = $('artworkLightbox')
    const image = $('lightboxImage')
    const triptych = $('lightboxTriptych')
    if (!lightbox || !image || lightbox.classList.contains('hidden')) return

    const target = triptych && !triptych.classList.contains('hidden') ? triptych : image
    const previous = zoom
    zoom = Math.min(3, Math.max(1, zoom + change))

    if (zoom < previous) {
      offsetX *= zoom / previous
      offsetY *= zoom / previous
    }
    if (zoom === 1) { offsetX = 0; offsetY = 0 } else clampOffsets(target, lightbox)

    target.style.transformOrigin = 'center center'
    applyTransform(target)
    if (caption) caption.style.opacity = zoom > 1 ? '0' : '1'
    lightbox.querySelectorAll('button').forEach((b) => { b.style.zIndex = '110' })
  }

  // Drag a zoomed image (or triptych) around
  function makeDraggable(element) {
    if (!element) return
    let dragging = false
    let startX = 0, startY = 0, originX = 0, originY = 0

    element.style.cursor = 'grab'
    element.style.userSelect = 'none'
    element.style.touchAction = 'none'

    listen(element, 'pointerdown', (event) => {
      if (zoom <= 1 || element.classList.contains('hidden')) return
      dragging = true
      startX = event.clientX
      startY = event.clientY
      originX = offsetX
      originY = offsetY
      element.style.cursor = 'grabbing'
      element.setPointerCapture(event.pointerId)
      event.preventDefault()
    })

    listen(element, 'pointermove', (event) => {
      if (!dragging) return
      event.preventDefault()
      offsetX = originX + (event.clientX - startX)
      offsetY = originY + (event.clientY - startY)
      clampOffsets(element, $('artworkLightbox'))
      applyTransform(element)
    })

    const stop = () => {
      dragging = false
      element.style.cursor = zoom > 1 ? 'grab' : 'default'
    }
    listen(element, 'pointerup', stop)
    listen(element, 'pointercancel', stop)
  }

  /* ---------- Fade-in ---------- */
  function setupFadeIn(root) {
    const elements = root.querySelectorAll('.fade-in')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    elements.forEach((el) => observer.observe(el))
    cleanups.push(() => observer.disconnect())
  }

  /* ---------- Collections dropdown ---------- */
  function setupCollectionsMenu() {
    const menu = $('collections-menu')
    const button = $('collections-button')
    const dropdown = $('collections-dropdown')
    if (!menu || !button || !dropdown) return

    const setOpen = (open) => {
      dropdown.classList.toggle('collections-open', open)
      button.setAttribute('aria-expanded', String(open))
    }
    listen(menu, 'mouseenter', () => setOpen(true))
    listen(menu, 'mouseleave', () => setOpen(false))
    listen(button, 'click', (event) => {
      event.preventDefault()
      setOpen(!dropdown.classList.contains('collections-open'))
    })
    listen(document, 'click', (event) => {
      if (!menu.contains(event.target)) setOpen(false)
    })
  }

  /* ---------- Page stylesheets / body class ---------- */
  function applyPageStyles() {
    stylesheets.forEach((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.dataset.pageStyle = ''
      document.head.appendChild(link)
      cleanups.push(() => link.remove())
    })

    const previous = document.body.className
    document.body.className = bodyClass
    cleanups.push(() => { document.body.className = previous; document.body.style.overflow = '' })
  }

  /* ---------- Page-specific script ---------- */
  // Runs the page's own script with document/window wrappers that record every
  // listener and timer, so they can all be removed when leaving the page.
  function runPageScript() {
    if (!script) return

    const wrap = (target) => new Proxy(target, {
      get(obj, prop) {
        if (prop === 'addEventListener') {
          return (type, handler, options) => {
            // The page is already loaded by the time it mounts in the SPA
            if (type === 'DOMContentLoaded' || type === 'load') {
              queueMicrotask(() => handler.call(obj, new Event(type)))
              return
            }
            listen(obj, type, handler, options)
          }
        }
        const value = Reflect.get(obj, prop, obj)
        return typeof value === 'function' && !/^[A-Z]/.test(String(prop)) ? value.bind(obj) : value
      },
      set(obj, prop, value) {
        obj[prop] = value
        return true
      },
    })

    const timers = {
      setTimeout: (fn, ms, ...a) => { const id = setTimeout(fn, ms, ...a); cleanups.push(() => clearTimeout(id)); return id },
      setInterval: (fn, ms, ...a) => { const id = setInterval(fn, ms, ...a); cleanups.push(() => clearInterval(id)); return id },
      requestAnimationFrame: (fn) => { const id = requestAnimationFrame(fn); cleanups.push(() => cancelAnimationFrame(id)); return id },
    }

    const result = script(wrap(document), wrap(window), timers)
    if (typeof result === 'function') cleanups.push(result)
  }

  onMounted(async () => {
    applyPageStyles()
    await nextTick()
    const root = rootRef.value

    setupFadeIn(root)
    setupCollectionsMenu()

    // Close the mobile menu on outside click or when one of its links is used
    listen(document, 'click', (event) => {
      const menu = $('mobileMenu')
      const toggle = $('mobileMenuToggle')
      if (!isMenuOpen()) return
      if (event.target.closest('#mobileMenu a') || (!menu.contains(event.target) && !toggle?.contains(event.target))) {
        toggleMenu(false)
      }
    })

    const lightbox = $('artworkLightbox')
    if (lightbox) {
      listen(lightbox, 'click', (event) => { if (event.target === lightbox) closeArtwork() })
      makeDraggable($('lightboxImage'))
      makeDraggable($('lightboxTriptych'))
      setupGalleryNavigation(lightbox)
    }

    runPageScript()

    // Reveal anything already in view (e.g. when arriving via #anchor)
    requestAnimationFrame(() => {
      root.querySelectorAll('.fade-in:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('visible')
      })
    })
  })

  onBeforeUnmount(() => {
    cleanups.splice(0).reverse().forEach((fn) => fn())
  })

  return { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork }
}
