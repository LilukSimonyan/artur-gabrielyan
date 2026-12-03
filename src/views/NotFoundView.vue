<script setup>
// Converted from /404.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
import { t, localePath } from '../i18n'

const root = ref(null)
const { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork } = useLegacyPage(root, {
  bodyClass: "bg-gradient-to-b from-[#ffffff] to-[#f8f9fa] text-[#1d1d1f] antialiased",
})
</script>

<template>
  <div ref="root">
<!-- HEADER -->

  <header class="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-xl z-50 border-b border-gray-100 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    <a :href="localePath('/')" class="text-sm font-medium tracking-tight hover:opacity-80 transition-opacity">
      {{ t('common.artur_gabrielyan') }}
    </a>
    
 
   
  </div>
  
 
</header>
<!-- 404 -->

<main class="min-h-screen flex items-center justify-center px-6 pt-32 pb-24">

  <div class="max-w-3xl text-center">

    <div class="text-[120px] md:text-[180px] font-semibold tracking-[-0.08em] leading-none text-[#1d1d1f]">
      404
    </div>

    <h1 class="mt-6 text-4xl md:text-6xl font-medium tracking-tight leading-[0.95]">
       {{ t('notFound.page_not_found') }}
    </h1>

    <p class="mt-8 text-lg text-gray-500 leading-8 max-w-xl mx-auto">
      {{ t('notFound.the_page_you_re_looking') }}
    </p>

    <div class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">

      <a
        :href="localePath('/')"
        class="px-8 py-3.5 bg-[#1d1d1f] text-white text-sm font-medium rounded-full hover:scale-[1.02] transition-transform"
      >
        {{ t('notFound.back_to_home') }}
      </a>

    </div>

  </div>

</main>


<footer class="py-12  text-center text-gray-400 text-xs font-light tracking-widest bg-white">
  <p class="text-gray-600 text-xl"><a :href="localePath('/')">{{ t('common.artur_gabrielyan') }}</a></p>
  <p class="text-gray-400 text-sm font-light mb-4">{{ t('common.artist_gyumri_armenia') }}</p>
  <span>{{ t('notFound.2026_artur_gabrielyan_all_rights') }}</span>
 
</footer>
  </div>
</template>
