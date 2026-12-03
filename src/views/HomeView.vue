<script setup>
// Converted from /general-en.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
import { t, localePath } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'
import LivingPainting from '../components/LivingPainting.vue'

const root = ref(null)
const { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork } = useLegacyPage(root, {
  bodyClass: "bg-[#f7f4ee] text-[#252525] antialiased",
})
</script>

<template>
  <div ref="root">
<!-- Global Header -->
    <header id="header"
            class="site-header fixed top-0 left-0 w-full bg-[#f7f4ee]/95 backdrop-blur-md border-b border-[#ded9d0] z-50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-[auto_1fr_auto] items-center">
            <!-- Logo / Artist Name -->
            <a :href="localePath('/')"
               class="site-logo hover:opacity-70 transition-opacity whitespace-nowrap">
                {{ t('common.artur_gabrielyan') }}
            </a>
            <!-- Desktop Navigation -->
            <nav class="hidden lg:flex justify-center items-center gap-8 text-sm text-[#55514c] font-medium">
                <a :href="localePath('/')"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.home') }}
                </a>
                <!-- Collections -->
                <div class="relative group" id="collections-menu">

                    <button type="button"
                            id="collections-button"
                            class="flex items-center gap-1 hover:text-[#111] transition-colors">

                        {{ t('common.collections') }}

                        <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.5"
                             viewBox="0 0 24 24"
                             aria-hidden="true">
                            <path d="M6 9l6 6 6-6"/>
                        </svg>

                    </button>

                    <div id="collections-dropdown"
                         class="absolute top-full left-1/2 -translate-x-1/2 pt-4
            opacity-0 invisible
            transition-all duration-200">

                        <div class="w-52 rounded-xl border border-[#ded9d0]
                    bg-[#f7f4ee]
                    relative z-10
                    shadow-lg p-2">

                            <a :href="localePath('/collections/oil')"
                               class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">
                                {{ t('common.oil_paintings') }}
                            </a>

                            <a :href="localePath('/collections/ink')"
                               class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">
                                {{ t('common.ink_drawings') }}
                            </a>

                            <a :href="localePath('/collections/wood')"
                               class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">
                                {{ t('common.wood_sculptures') }}
                            </a>

                        </div>

                    </div>

                </div>
                <a :href="localePath('/about')"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.biography') }}
                </a>
                <a :href="localePath('/contact')"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.contact') }}
                </a>
            </nav>

            <!-- Social Networks -->
            <div class="flex items-center gap-5 justify-end">

                <div class="hidden lg:flex items-center gap-4">

                    <!-- Telegram -->
                    <a href="https://t.me/arthurgabrielyanart"
                       class="text-[#55514c] hover:text-[#111] transition-colors"
                       target="_blank"
                       rel="noopener noreferrer"
                       :aria-label="t('common.telegram')">

                        <svg width="18"
                             height="18"
                             viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.7"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <path d="m22 2-7 20-4-9-9-4Z"/>
                            <path d="M22 2 11 13"/>
                        </svg>
                    </a>

                    <!-- Instagram -->
                    <a href="https://www.instagram.com/arthur.gabrielyan.iron"
                       class="text-[#55514c] hover:text-[#111] transition-colors"
                       target="_blank"
                       rel="noopener noreferrer"
                       :aria-label="t('common.instagram')">

                        <svg width="18"
                             height="18"
                             viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.7"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <rect width="20"
                                  height="20"
                                  x="2"
                                  y="2"
                                  rx="5"/>

                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>

                            <line x1="17.5"
                                  x2="17.51"
                                  y1="6.5"
                                  y2="6.5"/>
                        </svg>
                    </a>

                    <!-- Facebook -->
                    <a href="https://www.facebook.com/arthurgabrielyangallery"
                       class="text-[#55514c] hover:text-[#111] transition-colors"
                       target="_blank"
                       rel="noopener noreferrer"
                       :aria-label="t('common.facebook')">

                        <svg width="18"
                             height="18"
                             viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.7"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                        </svg>
                    </a>

                    <!-- YouTube -->
                    <a href="https://www.youtube.com/@arthurgabrielyan2822"
                       class="text-[#55514c] hover:text-[#111] transition-colors"
                       target="_blank"
                       rel="noopener noreferrer"
                       :aria-label="t('common.youtube')">

                        <svg width="18"
                             height="18"
                             viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.7"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>

                            <polygon points="10 15 15 12 10 9 10 15"/>
                        </svg>
                    </a>

                </div>

                <LanguageSwitcher compact class="hidden lg:flex" />

                <!-- Mobile Menu Button -->
                <button id="mobileMenuToggle"
                        class="text-sm font-medium text-[#55514c] lg:hidden"
                        type="button"
                        aria-controls="mobileMenu"
                        aria-expanded="false"
                        @click.stop="toggleMenu()">

                    {{ t('common.menu') }}
                </button>

            </div>
        </div>


        <!-- Mobile Menu -->
        <div id="mobileMenu"
             class="hidden lg:hidden
                bg-[#f7f4ee]
                border-b border-[#ded9d0]
                absolute top-full left-0 w-full z-[60]
                max-h-[calc(100vh-72px)]
                overflow-y-auto
                px-6 py-6
                flex-col gap-6
                shadow-lg">

            <nav class="flex flex-col gap-5 text-base font-medium text-[#252525]">

                <a :href="localePath('/')"
                   class="mobile-nav-link">
                    {{ t('common.home') }}
                </a>
                <a :href="localePath('/collections/oil')"
                   class="mobile-nav-link">
                    {{ t('common.oil_paintings') }}
                </a>
                <a :href="localePath('/collections/ink')"
                   class="mobile-nav-link">
                    {{ t('common.ink_drawings') }}
                </a>
                <a :href="localePath('/collections/wood')"
                   class="mobile-nav-link">
                    {{ t('common.wood_sculptures') }}
                </a>
                <a :href="localePath('/about')"
                   class="mobile-nav-link">
                    {{ t('common.biography') }}
                </a>
                <a :href="localePath('/contact')"
                   class="mobile-nav-link">
                    {{ t('common.contact') }}
                </a>
            </nav>
            <div class="h-px bg-[#ded9d0] w-full"></div>

            <!-- Mobile Social Networks -->
            <div class="flex items-center gap-6">

                <a href="https://t.me/arthurgabrielyanart"
                   class="text-[#55514c] hover:text-[#111]"
                   target="_blank"
                   rel="noopener noreferrer"
                   :aria-label="t('common.telegram')">
                    {{ t('common.telegram') }}
                </a>
                <a href="https://www.instagram.com/arthur.gabrielyan.iron"
                   class="text-[#55514c] hover:text-[#111]"
                   target="_blank"
                   rel="noopener noreferrer"
                   :aria-label="t('common.instagram')">
                    {{ t('common.instagram') }}
                </a>
            </div>

            <!-- Language Switcher -->
            <LanguageSwitcher />

        </div>
    </header>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center bg-[#f7f4ee] overflow-hidden">

        <div class="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12
                pt-28 pb-16 lg:pt-32 lg:pb-20">

            <div class="grid grid-cols-1 lg:grid-cols-2
                    items-center gap-12 lg:gap-20">

                <!-- Left: Artist Introduction -->
                <div class="max-w-xl">

                    <p class="text-xs sm:text-sm uppercase
                          tracking-[0.28em]
                          text-[#77716a] mb-6">
                        {{ t('common.artist_gyumri_armenia') }}
                    </p>

                    <h1 class="text-5xl sm:text-6xl lg:text-7xl
                           font-light tracking-[-0.03em]
                           leading-[0.95] text-[#252525] mb-8">
                        {{ t('home.artur') }}<br>
                        {{ t('home.gabrielyan') }}
                    </h1>

                    <p class="text-lg sm:text-xl
                          leading-relaxed
                          text-[#5f5a54]
                          max-w-lg mb-10">
                        {{ t('home.a_self_taught_armenian_artist') }}
                    </p>
                    <a href="#collections"
                       class="inline-flex items-center gap-3
                          text-sm font-medium
                          text-[#252525]
                          border-b border-[#252525]
                          pb-2
                          hover:opacity-60
                          transition-opacity">
                        {{ t('home.explore_works') }}
                        <svg class="w-4 h-4"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.5"
                             viewBox="0 0 24 24"
                             aria-hidden="true">

                            <path d="M5 12h14"/>
                            <path d="m13 6 6 6-6 6"/>
                        </svg>
                    </a>
                </div>

                <!-- Right: Featured Artwork -->
                <div class="relative flex justify-center lg:justify-end">
                    <div class="w-full max-w-xl">
                        <LivingPainting texture="/image/latePregnancy-1200w.jpg"
         src="/image/latePregnancy.jpg"
         srcset="/image/latePregnancy-600w.jpg 600w, /image/latePregnancy-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/latePregnancy-full.jpg" fetchpriority="high" decoding="async"
                             :alt="t('home.late_pregnancy_2021_artur_gabrielyan')"
                             class="w-full h-auto object-contain" />
                        <div class="flex justify-between items-start
                                mt-5 text-sm text-[#6f6962]">
                            <div>
                                <p class="text-[#252525]">
                                    {{ t('common.late_pregnancy') }}
                                </p>
                                <p class="mt-1">
                                    2021
                                </p>
                            </div>
                            <p>
                                {{ t('common.artur_gabrielyan') }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Biography Section -->
    <section id="biography"
             class="py-24 lg:py-32 px-6 bg-[#f7f4ee]">
        <div class="max-w-7xl mx-auto">
            <!-- Section Heading -->
            <div class="mb-16 lg:mb-20">
                <p class="text-xs sm:text-sm uppercase
                      tracking-[0.28em]
                      text-[#77716a] mb-5">
                    {{ t('home.the_artist') }}
                </p>
                <h2 class="text-4xl md:text-6xl
                       font-light tracking-[-0.02em]
                       text-[#252525]
                       leading-[1.05]">
                    {{ t('common.biography') }}
                </h2>
            </div>
            <!-- Biography Content -->
            <div class="grid grid-cols-1 lg:grid-cols-2
                    gap-12 lg:gap-20
                    items-start">
                <!-- Image -->
                <div class="overflow-hidden">

                    <img src="/image/sleepwalker.JPG"
         srcset="/image/sleepwalker-600w.JPG 600w, /image/sleepwalker-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/sleepwalker-full.JPG" decoding="async"
                         loading="lazy"
                         :alt="t('home.artur_gabrielyan_artwork')"
                         class="w-full h-auto object-cover">
                </div>
                <!-- Text -->
                <div class="max-w-xl lg:pt-4">

                    <h3 class="text-2xl md:text-3xl
                           font-light
                           text-[#252525]
                           mb-7">
                        {{ t('common.artur_gabrielyan') }}
                    </h3>
                    <div class="space-y-5
                            text-base md:text-lg
                            text-[#5f5a54]
                            font-light
                            leading-relaxed">
                        <p>
                            {{ t('home.artur_gabrielyan_is_a_self') }}
                        </p>
                        <p>
                            {{ t('home.working_primarily_with_ink_and') }}
                        </p>
                        <p>
                            {{ t('home.rather_than_following_a_fixed') }}
                        </p>
                    </div>
                    <!-- Link -->
                    <a :href="localePath('/about')"
                       class="inline-flex items-center gap-3
                          mt-10
                          text-sm font-medium
                          text-[#252525]
                          border-b border-[#252525]
                          pb-2
                          hover:opacity-60
                          transition-opacity">
                        {{ t('home.read_biography') }}
                        <svg class="w-4 h-4"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.5"
                             viewBox="0 0 24 24"
                             aria-hidden="true">
                            <path d="M5 12h14"/>
                            <path d="m13 6 6 6-6 6"/>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Collections Section -->
    <section id="collections"
             class="fade-in max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <!-- Section Heading -->
        <div class="mb-16 lg:mb-20">
            <p class="text-xs sm:text-sm uppercase
                  tracking-[0.28em]
                  text-[#77716a] mb-5">
                {{ t('home.selected_works') }}
            </p>
            <h2 class="text-4xl md:text-6xl
                   font-light tracking-[-0.02em]
                   text-[#252525]
                   leading-[1.05]
                   max-w-3xl">
                {{ t('common.collections') }}
            </h2>
            <p class="mt-6
                  text-lg md:text-xl
                  text-[#6a645d]
                  max-w-2xl
                  leading-relaxed
                  font-light">
                {{ t('home.a_selection_of_works_exploring') }}
            </p>
        </div>
        <!-- Collection Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <!-- Oil Paintings -->
            <a id="oil-paintings"
               :href="localePath('/collections/oil')"
               class="group block">
                <div class="relative aspect-[4/3]
                        overflow-hidden
                        bg-[#ebe6dd]
                        mb-6">
                    <img src="/image/violinist.jpg"
         srcset="/image/violinist-600w.jpg 600w, /image/violinist-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/violinist-full.jpg" decoding="async"
                         loading="lazy"
                         :alt="t('home.late_pregnancy_oil_paintings')"
                         class="w-full h-full object-cover
                            transition-transform duration-700
                            group-hover:scale-[1.03]">
                </div>
                <div class="flex items-start justify-between gap-6">
                    <div>
                        <p class="text-xs uppercase
                              tracking-[0.22em]
                              text-[#77716a]
                              mb-3">
                            {{ t('home.collection_i') }}
                        </p>
                        <h3 class="text-2xl md:text-3xl
                               font-light
                               text-[#252525]
                               group-hover:opacity-60
                               transition-opacity">
                            {{ t('common.oil_paintings') }}
                        </h3>
                    </div>
                    <svg class="w-5 h-5 mt-1
                            text-[#55514c]
                            transition-transform duration-300
                            group-hover:translate-x-1"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.5"
                         viewBox="0 0 24 24"
                         aria-hidden="true">
                        <path d="M5 12h14"/>
                        <path d="m13 6 6 6-6 6"/>
                    </svg>
                </div>
            </a>
            <!-- Ink Drawings -->
            <a id="ink-drawings"
               :href="localePath('/collections/ink')"
               class="group block">
                <div class="relative aspect-[4/3]
                        overflow-hidden
                        bg-[#ebe6dd]
                        mb-6">
                    <img src="/image/sleepwalker.JPG"
         srcset="/image/sleepwalker-600w.JPG 600w, /image/sleepwalker-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/sleepwalker-full.JPG" decoding="async"
                         loading="lazy"
                         :alt="t('home.ink_drawings_artur_gabrielyan')"
                         class="w-full h-full object-cover
                            transition-transform duration-700
                            group-hover:scale-[1.03]">
                </div>
                <div class="flex items-start justify-between gap-6">
                    <div>
                        <p class="text-xs uppercase
                              tracking-[0.22em]
                              text-[#77716a]
                              mb-3">
                            {{ t('home.collection_ii') }}
                        </p>
                        <h3 class="text-2xl md:text-3xl
                               font-light
                               text-[#252525]
                               group-hover:opacity-60
                               transition-opacity">
                            {{ t('common.ink_drawings') }}
                        </h3>
                    </div>
                    <svg class="w-5 h-5 mt-1
                            text-[#55514c]
                            transition-transform duration-300
                            group-hover:translate-x-1"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.5"
                         viewBox="0 0 24 24"
                         aria-hidden="true">
                        <path d="M5 12h14"/>
                        <path d="m13 6 6 6-6 6"/>
                    </svg>
                </div>
            </a>
            <!-- Wood Sculptures -->
            <a id="wood-sculptures"
               :href="localePath('/collections/wood')"
               class="group block">
                <div class="relative aspect-[4/3]
                overflow-hidden
                bg-[#ebe6dd]
                mb-6">
                    <img src="/image/blueGirl.jpg"
         srcset="/image/blueGirl-600w.jpg 600w, /image/blueGirl-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" decoding="async"
                         loading="lazy"
                         :alt="t('home.wood_sculptures_artur_gabrielyan')"
                         class="w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-[1.03]">
                </div>
                <div class="flex items-start justify-between gap-6">
                    <div>
                        <p class="text-xs uppercase
                      tracking-[0.22em]
                      text-[#77716a]
                      mb-3">
                            {{ t('home.collection_iii') }}
                        </p>
                        <h3 class="text-2xl md:text-3xl
                       font-light
                       text-[#252525]
                       group-hover:opacity-60
                       transition-opacity">
                            {{ t('common.wood_sculptures') }}
                        </h3>
                    </div>
                    <svg class="w-5 h-5 mt-1
                    text-[#55514c]
                    transition-transform duration-300
                    group-hover:translate-x-1"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.5"
                         viewBox="0 0 24 24"
                         aria-hidden="true">
                        <path d="M5 12h14"/>
                        <path d="m13 6 6 6-6 6"/>
                    </svg>
                </div>
            </a>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact"
             class="py-8 lg:py-10
                border-t border-[#ded9d0]
                bg-[#f7f4ee]
                fade-in">
        <div class="max-w-4xl mx-auto
                px-6
                text-center">
            <p class="text-xs sm:text-sm uppercase
                  tracking-[0.28em]
                  text-[#77716a]
                  mb-6">
                {{ t('common.contact') }}
            </p>
            <h2 class="text-4xl md:text-6xl
                   font-light
                   tracking-[-0.02em]
                   text-[#252525]
                   leading-[1.05]
                   mb-7">
                {{ t('home.get_in_touch') }}
            </h2>
            <p class="text-lg md:text-xl
                  text-[#6a645d]
                  font-light
                  leading-relaxed
                  max-w-2xl
                  mx-auto
                  mb-10">
                {{ t('home.for_inquiries_about_artworks_exhibitions') }}
            </p>
            <a href="mailto:arthur.gabrielyan9@gmail.com"
               class="inline-flex items-center gap-3
                  text-base md:text-lg
                  text-[#252525]
                  border-b border-[#252525]
                  pb-2
                  hover:opacity-60
                  transition-opacity">
                {{ t('common.arthur_gabrielyan9_gmail_com') }}
                <svg class="w-4 h-4"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.5"
                     viewBox="0 0 24 24"
                     aria-hidden="true">
                    <path d="M5 12h14"/>
                    <path d="m13 6 6 6-6 6"/>
                </svg>
            </a>
        </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-[#ded9d0]
           bg-[#f7f4ee]
           text-[#55514c]
           mt-2">
        <div class="max-w-7xl mx-auto
                px-6
                py-2 lg:py-3">
            <!-- Signature -->
            <div class="flex justify-center mb-10">
                <a :href="localePath('/about')"
                   :aria-label="t('common.home')"
                   class="block">
                    <img src="/image/signatureArt.png" decoding="async"
                         loading="lazy"
                         class="w-48 sm:w-56 h-auto object-contain
                            opacity-80
                            hover:opacity-100
                            transition-opacity duration-300"
                         :alt="t('common.artur_gabrielyan')">
                </a>
            </div>
            <!-- Artist -->
            <div class="text-center mb-8">
                <p class="text-sm tracking-wide text-[#6f6962]">
                    {{ t('common.artur_gabrielyan') }}
                </p>
                <p class="text-xs uppercase
                      tracking-[0.22em]
                      text-[#99928a]
                      mt-2">
                    {{ t('common.artist_gyumri_armenia') }}
                </p>
            </div>
            <!-- Social Links -->
            <div class="flex flex-wrap justify-center items-center gap-x-4 sm:gap-x-5 gap-y-2 text-sm mb-10">
                <a href="https://t.me/arthurgabrielyanart"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.telegram') }}
                </a>
                <span class="text-[#c2bbb2]">•</span>
                <a href="https://www.instagram.com/arthur.gabrielyan.iron"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.instagram') }}
                </a>
                <span class="text-[#c2bbb2]">•</span>
                <a href="https://www.facebook.com/arthurgabrielyangallery"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.facebook') }}
                </a>
                <span class="text-[#c2bbb2]">•</span>
                <a href="https://www.youtube.com/@arthurgabrielyan2822"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="hover:text-[#111] transition-colors">
                    {{ t('common.youtube') }}
                </a>
            </div>
            <!-- Copyright -->
            <div class="pt-6
                    border-t border-[#ded9d0]
                    flex flex-col sm:flex-row
                    justify-between
                    items-center
                    gap-3
                    text-xs
                    text-[#99928a]">
            <span>
                {{ t('common.2026_artur_gabrielyan') }}
            </span>
                <span>
                {{ t('common.all_rights_reserved') }}
            </span>
            </div>
        </div>
    </footer>
    <!-- Scripts -->
  </div>
</template>
