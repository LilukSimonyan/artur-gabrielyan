<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LOCALES, splitLocale } from '../routeTable'
import { locale, localePath } from '../i18n'

// compact: smaller pill for the desktop header
defineProps({ compact: Boolean })

const route = useRoute()
const basePath = computed(() => splitLocale(route.path).path)
const hrefFor = (code) => localePath(basePath.value, code) + (route.hash || '')
</script>

<template>
  <div class="lang-switcher flex items-center bg-[#ebe6dd] rounded-full p-1 w-max" role="navigation" aria-label="Language">
    <template v-for="l in LOCALES" :key="l.code">
      <span
        v-if="l.code === locale"
        :class="compact ? 'px-3 py-1' : 'px-4 py-1.5'"
        class="bg-white rounded-full shadow-sm text-[#252525] text-xs font-medium"
        aria-current="true"
      >{{ l.label }}</span>
      <a
        v-else
        :href="hrefFor(l.code)"
        :hreflang="l.htmlLang"
        :class="compact ? 'px-3 py-1' : 'px-4 py-1.5'"
        class="text-[#77716a] hover:text-[#252525] transition-colors text-xs font-medium"
      >{{ l.label }}</a>
    </template>
  </div>
</template>
