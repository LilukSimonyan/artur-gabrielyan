<script setup>
// Converted from /collections/oil/oilIndex.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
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
                        <a :href="localePath('/collections/wood')" class="block px-4 py-3 rounded-lg hover:bg-[#ebe6dd] transition-colors">{{ t('common.wood_sculptures') }}</a>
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

    <div id="mobileMenu"
         class="hidden lg:hidden bg-[#f7f4ee] border-b border-[#ded9d0] absolute top-full left-0 w-full z-[60] max-h-[calc(100vh-72px)] overflow-y-auto px-6 py-6 flex-col gap-6 shadow-lg">
        <nav class="flex flex-col gap-5 text-base font-medium text-[#252525]">
            <a :href="localePath('/')" class="mobile-nav-link">{{ t('common.home') }}</a>
            <a :href="localePath('/collections/oil')" class="mobile-nav-link">{{ t('common.oil_paintings') }}</a>
            <a :href="localePath('/collections/ink')" class="mobile-nav-link">{{ t('common.ink_drawings') }}</a>
            <a :href="localePath('/collections/wood')" class="mobile-nav-link">{{ t('common.wood_sculptures') }}</a>
            <a :href="localePath('/about')" class="mobile-nav-link">{{ t('common.biography') }}</a>
            <a :href="localePath('/contact')" class="mobile-nav-link">{{ t('common.contact') }}</a>
        </nav>

        <div class="h-px bg-[#ded9d0] w-full"></div>

        <div class="flex items-center gap-6">
            <a href="https://t.me/arthurgabrielyanart" class="text-[#55514c] hover:text-[#111]" target="_blank" rel="noopener noreferrer">{{ t('common.telegram') }}</a>
            <a href="https://www.instagram.com/arthur.gabrielyan.iron" class="text-[#55514c] hover:text-[#111]" target="_blank" rel="noopener noreferrer">{{ t('common.instagram') }}</a>
        </div>

        <LanguageSwitcher />
    </div>
</header>


<!-- Oil Paintings Collection -->
<main class="pt-32 pb-20 px-6">
    <section class="max-w-7xl mx-auto">
        <div class="max-w-2xl mb-12">
            <p class="text-sm uppercase tracking-[0.2em] text-[#8a8175] mb-4">
                {{ t('oil.the_art_of_oil_painting') }}
            </p>

            <h1 class="text-4xl md:text-6xl font-medium text-[#252525] mb-6">
                {{ t('common.oil_paintings') }}
            </h1>

            <p class="text-base md:text-lg leading-relaxed text-[#686159]">
                {{ t('oil.explore_oil_paintings_by_artur') }}
            </p>
        </div>
    </section>
</main>


<!-- Oil Paintings Gallery -->
<section id="oil-gallery" class="px-6 pb-24">
    <div class="max-w-7xl mx-auto">

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <!-- Artwork cards will be added here -->

            <!-- Artwork Card: Kind, Indifferent, and Evil -->
            <article class="group sm:col-span-2 lg:col-span-3">
                <div class="bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full cursor-zoom-in"
                            @click="openTriptych($event.currentTarget)"
                            data-lightbox-src="/image/oil-image/kind-indifferent-evil.jpg"
                            :aria-label="t('oil.view_kind_indifferent_and_evil')">

                        <div class="grid grid-cols-3 gap-3 items-center">
                            <img
                                    src="/image/oil-image/kind.jpg"
         srcset="/image/oil-image/kind-600w.jpg 600w, /image/oil-image/kind-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/kind-full.jpg" decoding="async"
                                    :alt="t('oil.kind_part_of_the_triptych')"
                                    class="w-full h-auto object-contain"
                                    loading="lazy"/>

                            <img
                                    src="/image/oil-image/indifferent.jpg"
         srcset="/image/oil-image/indifferent-600w.jpg 600w, /image/oil-image/indifferent-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/indifferent-full.jpg" decoding="async"
                                    :alt="t('oil.indifferent_part_of_the_triptych')"
                                    class="w-full h-auto object-contain"
                                    loading="lazy"/>

                            <img
                                    src="/image/oil-image/evil.jpg"
         srcset="/image/oil-image/evil-600w.jpg 600w, /image/oil-image/evil-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/evil-full.jpg" decoding="async"
                                    :alt="t('oil.evil_part_of_the_triptych')"
                                    class="w-full h-auto object-contain"
                                    loading="lazy"/>
                        </div>
                    </button>
                </div>
                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.kind_indifferent_and_evil') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2023_oil_on_canvas_triptych') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_60_120_cm_overall') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Late Pregnancy -->
            <article class="group">
                <!-- Artwork image with gallery-style background -->
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_late_pregnancy_in_large')">
                        <img
                                src="/image/oil-image/latePregnancy.jpg"
         srcset="/image/oil-image/latePregnancy-600w.jpg 600w, /image/oil-image/latePregnancy-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/latePregnancy-full.jpg" decoding="async"
                                :alt="t('oil.late_pregnancy_oil_painting_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('common.late_pregnancy') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2021_oil_on_canvas') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('common.dimensions_60_50_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Afternoon nap -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_afternoon_nap_in_large')">
                        <img
                                src="/image/oil-image/afternoonNap.jpg"
         srcset="/image/oil-image/afternoonNap-600w.jpg 600w, /image/oil-image/afternoonNap-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/afternoonNap-full.jpg" decoding="async"
                                :alt="t('oil.afternoon_nap_oil_painting_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.afternoon_nap') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2020_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_35_45_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Feminodactylus and Spermatosaurus -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_feminodactylus_and_spermatosaurus_i')">
                        <img
                                src="/image/oil-image/feminodactylusAndSpermatosaurus.jpg"
         srcset="/image/oil-image/feminodactylusAndSpermatosaurus-600w.jpg 600w, /image/oil-image/feminodactylusAndSpermatosaurus-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/feminodactylusAndSpermatosaurus-full.jpg" decoding="async"
                                :alt="t('oil.feminodactylus_and_spermatosaurus_oil_pa')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.feminodactylus_and_spermatosaurus') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2026_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_70_60_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Toreador-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('common.view_toreador_in_large_size')">
                        <img
                                src="/image/oil-image/toreador.jpg"
         srcset="/image/oil-image/toreador-600w.jpg 600w, /image/oil-image/toreador-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/toreador-full.jpg" decoding="async"
                                :alt="t('oil.toreador_oil_painting_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.toreador') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2017_oil_on_canvas') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_50_40_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Misanthrope-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_misanthrope_in_large_size')">
                        <img
                                src="/image/oil-image/misanthrope.jpg"
         srcset="/image/oil-image/misanthrope-600w.jpg 600w, /image/oil-image/misanthrope-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/misanthrope-full.jpg" decoding="async"
                                :alt="t('oil.misanthrope_oil_painting_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.misanthrope') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2021_oil_on_canvas') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_50_40_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: The Holy Father's strictness-->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_the_holy_father_s')">
                        <img
                                src="/image/oil-image/holyFathersStrictness.jpg"
         srcset="/image/oil-image/holyFathersStrictness-600w.jpg 600w, /image/oil-image/holyFathersStrictness-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/holyFathersStrictness-full.jpg" decoding="async"
                                :alt="t('oil.the_holy_father_s_strictness')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.the_holy_father_s_strictness_2') }}
                    </h2>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2022_oil_on_canvas') }}
                    </p>

                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('common.dimensions_60_50_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Violinist -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_violinist_in_large_size')">
                        <img
                                src="/image/oil-image/violinist.jpg"
         srcset="/image/oil-image/violinist-600w.jpg 600w, /image/oil-image/violinist-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/violinist-full.jpg" decoding="async"
                                :alt="t('oil.violinist_oil_painting_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.violinist') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2026_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_60_70_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: I see something you will never see -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_i_see_something_you')">
                        <img
                                src="/image/oil-image/iSeeSomethingYouWillNeverSee.jpg"
         srcset="/image/oil-image/iSeeSomethingYouWillNeverSee-600w.jpg 600w, /image/oil-image/iSeeSomethingYouWillNeverSee-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/iSeeSomethingYouWillNeverSee-full.jpg" decoding="async"
                                :alt="t('oil.i_see_something_you_will')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.i_see_something_you_will_2') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2019_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_50_40_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Collector -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_collector_in_large_size')">
                        <img
                                src="/image/oil-image/collector.jpg"
         srcset="/image/oil-image/collector-600w.jpg 600w, /image/oil-image/collector-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/collector-full.jpg" decoding="async"
                                :alt="t('oil.collector_oil_painting_by_artur')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.collector') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2019_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_40_50_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Swimmers -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('common.view_swimmers_in_large_size')">
                        <img
                                src="/image/oil-image/swimmers.jpg"
         srcset="/image/oil-image/swimmers-600w.jpg 600w, /image/oil-image/swimmers-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/swimmers-full.jpg" decoding="async"
                                :alt="t('oil.at_your_feet_oil_painting')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.the_swimmers') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2020_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_40_30_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Jazz Cafe -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_jazz_cafe_in_large')">
                        <img
                                src="/image/oil-image/jazzCafe.jpg"
         srcset="/image/oil-image/jazzCafe-600w.jpg 600w, /image/oil-image/jazzCafe-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/jazzCafe-full.jpg" decoding="async"
                                :alt="t('oil.jazz_cafe_oil_painting_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.jazz_cafe') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2019_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_40_50_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: Bloody Mary -->
            <article class="group">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_bloody_mary_in_large')">
                        <img
                                src="/image/oil-image/bloodyMary.jpg"
         srcset="/image/oil-image/bloodyMary-600w.jpg 600w, /image/oil-image/bloodyMary-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/bloodyMary-full.jpg" decoding="async"
                                :alt="t('oil.bloody_mary_oil_painting_by')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.bloody_mary') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2026_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('common.dimensions_60_50_cm') }}
                    </p>
                </div>
            </article>

            <!-- Artwork Card: At your feet -->
            <article class="group lg:col-start-2">
                <div class="aspect-[4/5] overflow-hidden bg-[#ebe6dd] rounded-sm p-4 sm:p-8">
                    <button
                            type="button"
                            class="block w-full h-full cursor-zoom-in"
                            @click="openArtwork($event.currentTarget)"
                            :aria-label="t('oil.view_at_your_feet_in')">
                        <img
                                src="/image/oil-image/atYourFeet.jpg"
         srcset="/image/oil-image/atYourFeet-600w.jpg 600w, /image/oil-image/atYourFeet-1200w.jpg 1200w"
         sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
         data-full="/image/oil-image/atYourFeet-full.jpg" decoding="async"
                                :alt="t('oil.at_your_feet_oil_painting')"
                                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"/>
                    </button>
                </div>

                <div class="pt-4">
                    <h2 class="text-xl font-medium text-[#252525]">
                        {{ t('oil.at_your_feet') }}
                    </h2>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.2019_oil_on_canvas') }}
                    </p>
                    <p class="mt-1 text-sm text-[#77716a]">
                        {{ t('oil.dimensions_35_25_cm') }}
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
