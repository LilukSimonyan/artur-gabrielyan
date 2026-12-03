<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// Page markup uses plain <a href> links. Route the ones that point to a Vue page
// through the router (no full reload); let everything else behave normally.
function onLinkClick(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest('a[href]')
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return

  const url = new URL(link.href, location.href)
  if (url.origin !== location.origin) return
  // Same-page #anchor: let the browser scroll
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return

  const match = router.resolve(url.pathname)
  if (!match.matched.length || match.name === 'not-found') return

  event.preventDefault()
  router.push(url.pathname + url.search + url.hash)
}
</script>

<template>
  <div @click="onLinkClick">
    <RouterView :key="$route.path" />
  </div>
</template>
