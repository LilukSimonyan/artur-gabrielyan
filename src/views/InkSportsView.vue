<script setup>
// Converted from /collections/ink/sports/sportsIndex.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
import { SHOW_WOOD } from '../routeTable'
import { t, localePath } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const root = ref(null)
const { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork } = useLegacyPage(root, {
  bodyClass: "bg-[#f7f4ee] text-[#252525] antialiased",
})
</script>

<template>
  <div ref="root">
<!-- Фоновые элементы (Laser Background) -->
<div class="laser-background" aria-hidden="true">
    <div class="laser-background__beam laser-background__beam--primary"></div>
    <div class="laser-background__beam laser-background__beam--secondary"></div>
    <div class="laser-background__flare laser-background__flare--one"></div>
    <div class="laser-background__flare laser-background__flare--two"></div>
</div>

<!-- Global Header -->

<header id="header"
        class="site-header fixed top-0 left-0 w-full bg-[#f7f4ee]/95 backdrop-blur-md border-b border-[#ded9d0] z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-[auto_1fr_auto] items-center">

        <a :href="localePath('/')"
           class="site-logo hover:opacity-70 transition-opacity whitespace-nowrap">
            {{ t('common.artur_gabrielyan') }}
        </a>

        <nav class="hidden lg:flex justify-center items-center gap-8 text-sm text-[#55514c] font-medium">
            <a :href="localePath('/')" class="hover:text-[#111] transition-colors">{{ t('common.home') }}</a>

            <div class="relative group" id="collections-menu">
                <button type="button"
                        id="collections-button"
                        class="flex items-center gap-1 hover:text-[#111] transition-colors">
                    {{ t('common.collections') }}
                    <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                         fill="none" stroke="currentColor" stroke-width="1.5"
                         viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 9l6 6 6-6"/>
                    </svg>
                </button>

                <div id="collections-dropdown"
                     class="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible transition-all duration-200">
                    <div class="w-52 rounded-xl border border-[#ded9d0] bg-[#f7f4ee] relative z-10 shadow-lg p-2">
                        <a :href="localePath('/collections/oil')" class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">{{ t('common.oil_paintings') }}</a>
                        <a :href="localePath('/collections/ink')" class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">{{ t('common.ink_drawings') }}</a>
                        <a v-if="SHOW_WOOD" :href="localePath('/collections/wood')" class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">{{ t('common.wood_sculptures') }}</a>
                    </div>
                </div>
            </div>

            <a :href="localePath('/about')" class="hover:text-[#111] transition-colors">{{ t('common.biography') }}</a>
            <a :href="localePath('/contact')" class="hover:text-[#111] transition-colors">{{ t('common.contact') }}</a>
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
                <a href="https://www.instagram.com/arturgabrielyangallery/"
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

    <div id="mobileMenu"
         class="hidden lg:hidden bg-[#f7f4ee] border-b border-[#ded9d0] absolute top-full left-0 w-full z-[60] max-h-[calc(100vh-72px)] overflow-y-auto px-6 py-6 flex-col gap-6 shadow-lg">
        <nav class="flex flex-col gap-5 text-base font-medium text-[#252525]">
            <a :href="localePath('/')" class="mobile-nav-link">{{ t('common.home') }}</a>
            <a :href="localePath('/collections/oil')" class="mobile-nav-link">{{ t('common.oil_paintings') }}</a>
            <a :href="localePath('/collections/ink')" class="mobile-nav-link">{{ t('common.ink_drawings') }}</a>
            <a v-if="SHOW_WOOD" :href="localePath('/collections/wood')" class="mobile-nav-link">{{ t('common.wood_sculptures') }}</a>
            <a :href="localePath('/about')" class="mobile-nav-link">{{ t('common.biography') }}</a>
            <a :href="localePath('/contact')" class="mobile-nav-link">{{ t('common.contact') }}</a>
        </nav>

        <div class="h-px bg-[#ded9d0] w-full"></div>

        <div class="flex items-center gap-6">
            <a href="https://t.me/arthurgabrielyanart" class="text-[#55514c] hover:text-[#111]" target="_blank" rel="noopener noreferrer">{{ t('common.telegram') }}</a>
            <a href="https://www.instagram.com/arturgabrielyangallery/" class="text-[#55514c] hover:text-[#111]" target="_blank" rel="noopener noreferrer">{{ t('common.instagram') }}</a>
        </div>

        <LanguageSwitcher />
    </div>
</header>

<!-- Sports - Ink drawing Collection -->
<main class="pt-32 pb-20 px-6">
    <section class="max-w-7xl mx-auto">
        <div class="max-w-2xl mb-12">
            <p class="text-sm uppercase tracking-[0.2em] text-[#8a8175] mb-4">
                {{ t('inkSports.the_art_of_sport') }}
            </p>

            <h1 class="text-3xl sm:text-4xl md:text-6xl font-medium text-[#252525] mb-6">
                {{ t('inkSports.sports_collection') }}
            </h1>

            <p class="text-base md:text-lg leading-relaxed text-[#686159]">
                {{ t('inkSports.explore_sports_collection_of_ink') }}
            </p>
        </div>
    </section>
</main>

<!-- Sports - Ink Drawings Gallery -->
<section id="sports-gallery" class="px-6 pb-24">
    <div class="max-w-7xl mx-auto">

        <div class="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <!-- Artwork cards will be added here -->

            <!-- Artwork Card: Gymnast -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_gymnast_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/gymnast.JPG"
         srcset="/collections/ink/sports/images/gymnast-600w.JPG 600w, /collections/ink/sports/images/gymnast-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/gymnast-full.JPG" decoding="async"
                                :alt="t('inkSports.gymnast_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>
                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.gymnast') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_43_30_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Knockout -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_knockout_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/knockout.JPG"
         srcset="/collections/ink/sports/images/knockout-600w.JPG 600w, /collections/ink/sports/images/knockout-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/knockout-full.JPG" decoding="async"
                                :alt="t('inkSports.knockout_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.knockout') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2006_ink_on_paper') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_39_32_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Shat himself-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('common.view_toreador_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/shatHimself.JPG"
         srcset="/collections/ink/sports/images/shatHimself-600w.JPG 600w, /collections/ink/sports/images/shatHimself-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/shatHimself-full.JPG" decoding="async"
                                :alt="t('inkSports.shat_himself_ink_drawing_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.shat_himself') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2007_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_39_29_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Basketball-->
            <article class="group">
                <!-- Artwork image with gallery-style background -->
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_basketball_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/basketball.JPG"
         srcset="/collections/ink/sports/images/basketball-600w.JPG 600w, /collections/ink/sports/images/basketball-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/basketball-full.JPG" decoding="async"
                                :alt="t('inkSports.basketball_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.basketball') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_29_21_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Bodybuilder -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_bodybuilder_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/bodybuilder.JPG"
         srcset="/collections/ink/sports/images/bodybuilder-600w.JPG 600w, /collections/ink/sports/images/bodybuilder-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/bodybuilder-full.JPG" decoding="async"
                                :alt="t('inkSports.bodybuilder_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.bodybuilder') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_34_28_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Martin-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_martin_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/martin.JPG"
         srcset="/collections/ink/sports/images/martin-600w.JPG 600w, /collections/ink/sports/images/martin-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/martin-full.JPG" decoding="async"
                                :alt="t('inkSports.martin_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.martin') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_41_28_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Weightlifter-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_weightlifter_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/weightlifter.JPG"
         srcset="/collections/ink/sports/images/weightlifter-600w.JPG 600w, /collections/ink/sports/images/weightlifter-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/weightlifter-full.JPG" decoding="async"
                                :alt="t('inkSports.weightlifter_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.weightlifter') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_26_38_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Swimmers-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('common.view_swimmers_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/swimmers.JPG"
         srcset="/collections/ink/sports/images/swimmers-600w.JPG 600w, /collections/ink/sports/images/swimmers-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/swimmers-full.JPG" decoding="async"
                                :alt="t('inkSports.swimmers_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.swimmers') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2006_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_35_30_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Wrestling-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_wrestling_in_large_size')">
                        <img
                                src="/collections/ink/sports/images/wrestling.JPG"
         srcset="/collections/ink/sports/images/wrestling-600w.JPG 600w, /collections/ink/sports/images/wrestling-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/wrestling-full.JPG" decoding="async"
                                :alt="t('inkSports.wrestling_ink_drawing_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.wrestling') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_26_31_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: On a log-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_on_a_log_in')">
                        <img
                                src="/collections/ink/sports/images/onALog.JPG"
         srcset="/collections/ink/sports/images/onALog-600w.JPG 600w, /collections/ink/sports/images/onALog-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/onALog-full.JPG" decoding="async"
                                :alt="t('inkSports.on_a_log_ink_drawing')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.on_a_log') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_46_32_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: We're Calling Terminator-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_we_are_calling_terminator')">
                        <img
                                src="/collections/ink/sports/images/weAreCallingTerminator.JPG"
         srcset="/collections/ink/sports/images/weAreCallingTerminator-600w.JPG 600w, /collections/ink/sports/images/weAreCallingTerminator-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/weAreCallingTerminator.JPG" decoding="async"
                                :alt="t('inkSports.we_are_calling_terminator_alt')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.we_are_calling_terminator') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.we_are_calling_terminator_year') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.we_are_calling_terminator_dimensions') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Rhythmic gymnastics-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('inkSports.view_rhythmic_gymnastics_in_large')">
                        <img
                                src="/collections/ink/sports/images/rhythmicGymnastics.JPG"
         srcset="/collections/ink/sports/images/rhythmicGymnastics-600w.JPG 600w, /collections/ink/sports/images/rhythmicGymnastics-1200w.JPG 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/collections/ink/sports/images/rhythmicGymnastics-full.JPG" decoding="async"
                                :alt="t('inkSports.rhythmic_gymnastics_ink_drawing_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('inkSports.rhythmic_gymnastics') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.2008_ink_on_paper') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('inkSports.dimensions_35_21_cm') }}
                    </p>
                </div>
            </article>

        </div>
    </div>
</section>

<!-- Artwork Lightbox -->
<div
        id="artworkLightbox"
        class="hidden fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="t('common.enlarged_artwork')">

    <!-- Zoom buttons -->
    <div class="absolute top-5 left-6 flex gap-3 z-[110]">
        <button
                type="button"
                @click="zoomArtwork(0.25)"
                class="w-11 h-11 rounded-full bg-white/15 text-white text-2xl hover:bg-white/30"
                :aria-label="t('common.zoom_in')">
            +
        </button>
        <button
                type="button"
                @click="zoomArtwork(-0.25)"
                class="w-11 h-11 rounded-full bg-white/15 text-white text-2xl hover:bg-white/30"
                :aria-label="t('common.zoom_out')">
            −
        </button>
    </div>

    <!-- Close button -->
    <button
            type="button"
            class="absolute top-5 right-5 sm:right-6 w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/30 text-white text-3xl leading-none z-[110]"
            @click="closeArtwork()"
            :aria-label="t('common.close_enlarged_artwork')">
        &times;
    </button>

    <img
            id="lightboxImage"
            alt=""
            class="max-w-full max-h-[90vh] object-contain"
            draggable="false"/>

    <!-- Enlarged artwork: triptych -->
    <div
            id="lightboxTriptych"
            class="hidden max-w-full max-h-[90vh] items-center justify-center gap-2">

        <img
                id="triptychImage1"
                :alt="t('common.kind')"
                class="w-1/3 max-h-[85vh] object-contain"
                draggable="false"/>

        <img
                id="triptychImage2"
                :alt="t('common.indifferent')"
                class="w-1/3 max-h-[85vh] object-contain"
                draggable="false"/>

        <img
                id="triptychImage3"
                :alt="t('common.evil')"
                class="w-1/3 max-h-[85vh] object-contain"
                draggable="false"/>

    </div>

</div>

<!-- Footer -->
<footer class="border-t border-[#ded9d0]
               bg-[#f7f4ee]
               text-[#55514c]">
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
            <a href="https://www.instagram.com/arturgabrielyangallery/"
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
        </div>
        <!-- Copyright -->
        <div class="pt-6
                    border-t border-[#ded9d0]
                    flex flex-col sm:flex-row
                    justify-between
                    items-center
                    gap-4
                    text-s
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
