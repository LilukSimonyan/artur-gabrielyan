<script setup>
// Converted from /collections/ink/inkIndex.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
import { t, localePath, locale } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const root = ref(null)
const { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork } = useLegacyPage(root, {
  bodyClass: "bg-[#f7f4ee] text-[#252525] antialiased",
})

// Each album: a cover plus two more drawings that peek out behind it like a stack of sheets
const img = (dir, name) => {
  const base = encodeURI(`/collections/ink/${dir}/images/${name}`)
  return { src: `${base}-600w.JPG`, srcset: `${base}-600w.JPG 600w, ${base}-1200w.JPG 1200w` }
}
const albums = [
  {
    key: 'sleapwalker',
    path: '/collections/ink/sleapwalker',
    count: 15,
    years: '2004–2018',
    cover: img('sleapwalker', '1лунатик-41x30-2008'),
    back: [img('sleapwalker', '4тореадор1-39x29-2005'), img('sleapwalker', '10сон мизантропа-57x41-2006')],
  },
  {
    key: 'provocative_surrealism',
    path: '/collections/ink/provocativeSurrelism',
    count: 9,
    years: '2016–2023',
    cover: img('provocativeSurrelism', '4я не шлюха-42x30-2020'),
    back: [img('provocativeSurrelism', '1цепочка размножения-30x42-2022'), img('provocativeSurrelism', '6turbo lover-42x30-2021')],
  },
  {
    key: 'constitution',
    path: '/collections/ink/constitution',
    count: 18,
    years: '2002–2025',
    cover: img('constitution', '7обрыв-24x30-2008'),
    back: [img('constitution', '19первооткрыватель-41x30-2002'), img('constitution', '11урбанизация-30x42-2022')],
  },
  {
    key: 'light_and_shadow',
    path: '/collections/ink/lightAndShadowOfDarkness',
    count: 12,
    years: '1999–2022',
    cover: img('lightAndShadowOfDarkness', '4Синее одиночество-56x43-2015'),
    back: [img('lightAndShadowOfDarkness', '1Легкая смерть-37x28-2016'), img('lightAndShadowOfDarkness', '8Один, но не одинок-42x30-2022')],
  },
  {
    key: 'mushrooms',
    path: '/collections/ink/mushrooms',
    count: 10,
    years: '2003–2025',
    cover: img('mushrooms', "2It's all lies darling-42x30-2020"),
    back: [img('mushrooms', '1great architect-30x42-2022'), img('mushrooms', '10star of pigs-56x43-2003')],
  },
  {
    key: 'hypnosis',
    path: '/collections/ink/hypnosis',
    count: 10,
    years: '2002–2025',
    cover: img('hypnosis', '1гость-42x30-2020'),
    back: [img('hypnosis', '7гипнотизер-30x42-2004'), img('hypnosis', '4ловец галлюцинаций-42x30-2020')],
  },
  {
    key: 'sacred_lair',
    path: '/collections/ink/sacredLair',
    count: 10,
    years: '1999–2025',
    cover: img('sacredLair', '1Мать дочь и мерзкая сущность-42x30-2025'),
    back: [img('sacredLair', '3великий лицемер-42x30-2024-07-22'), img('sacredLair', '10dissident-42x61-2003')],
  },
  {
    key: 'witch',
    path: '/collections/ink/witch',
    count: 11,
    years: '2006–2022',
    cover: img('witch', '2crazy sun-38x51-2010'),
    back: [img('witch', '1исповедь святого отца-42x30-2021'), img('witch', '4ведьмин круг-34x26-2014')],
  },
  {
    key: 'time_and_space',
    path: '/collections/ink/timeAndSpace',
    count: 18,
    years: '1999–2023',
    cover: img('timeAndSpace', '2лунный прилив-42x30-2023'),
    back: [img('timeAndSpace', '6space locust-43x56-2018'), img('timeAndSpace', '8butterfly effect-30x42-2020')],
  },
  {
    key: 'sins',
    path: '/collections/ink/sins',
    count: 5,
    years: '2002–2023',
    cover: img('sins', '1одинокий срущий-35x27-2011-05-06'),
    back: [img('sins', '3killer-61x43-2002-08-12'), img('sins', '5у каждого свой будда-42x30-2023-01-20')],
  },
  {
    key: 'stronger_sex',
    path: '/collections/ink/strongerSex',
    count: 7,
    years: '2002–2020',
    cover: img('strongerSex', '1feminodactil and spermatosaur-29x21-2008'),
    back: [img('strongerSex', '5bermuda triangle-55x43-2002'), img('strongerSex', '7хозяин кошек-59x42-2002')],
  },
  {
    key: 'sports',
    path: '/collections/ink/sports',
    count: 11,
    years: '2006–2008',
    cover: img('sports', 'knockout'),
    back: [img('sports', 'gymnast'), img('sports', 'wrestling')],
  },
  {
    key: 'pomegranates',
    path: '/collections/ink/pomegranates',
    count: 4,
    years: '2006–2011',
    cover: img('pomegranates', '1another prayer-43x30-2011'),
    back: [img('pomegranates', "2gods' cracked fund-31x34-2006"), img('pomegranates', '3утрата-28x22-2009')],
  },
  {
    key: 'music',
    path: '/collections/ink/music',
    count: 3,
    years: '2008–2016',
    cover: img('music', '2jazz cocktail-31x22-2016'),
    back: [img('music', '1jazz cafe-32x37-2008'), img('music', '3grand piano-25x30-2011')],
  },
]

// "12 drawings" with the right plural form for each language
const drawingsCount = (n) => {
  const form = new Intl.PluralRules(locale.value).select(n)
  return t(`ink.drawings_${form}`).replace('{n}', n)
}
</script>

<template>
  <div ref="root">
<!-- Laser Background -->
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

<!-- Ink Drawings Collection -->
<main class="pt-32 pb-20 px-6">
    <section class="max-w-7xl mx-auto">
        <div class="max-w-2xl mb-12">
            <p class="text-sm uppercase tracking-[0.2em] text-[#8a8175] mb-4">
                {{ t('ink.the_art_of_ink_drawing') }}
            </p>

            <h1 class="text-4xl md:text-6xl font-medium text-[#252525] mb-6">
                {{ t('common.ink_drawings') }}
            </h1>

            <p class="text-base md:text-lg leading-relaxed text-[#686159]">
                {{ t('ink.explore_ink_drawings_by_artur') }}
            </p>
        </div>
    </section>
</main>


<!-- Ink Drawings Albums -->
<section id="ink-gallery" class="px-6 pb-24">
    <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">

            <article v-for="album in albums" :key="album.key" class="group">
                <a :href="localePath(album.path)"
                   class="album-card block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#252525]"
                   :aria-label="t(`ink.explore_${album.key}_album`)">

                    <!-- Stack: two drawings behind, the cover on top -->
                    <div class="aspect-[4/5] w-full rounded-sm bg-[#ebe6dd] flex items-center justify-center overflow-hidden">
                        <div class="relative w-[62%] aspect-[3/4]">
                            <div v-for="(sheet, i) in album.back" :key="i"
                                 class="album-sheet absolute inset-0 bg-[#fbf9f5] p-2 shadow-[0_6px_18px_rgba(37,37,37,0.12)]"
                                 :class="i === 0 ? 'album-sheet--left' : 'album-sheet--right'"
                                 aria-hidden="true">
                                <img :src="sheet.src" :srcset="sheet.srcset" sizes="200px"
                                     alt="" decoding="async" loading="lazy"
                                     class="w-full h-full object-cover opacity-80"/>
                            </div>

                            <div class="album-cover absolute inset-0 bg-[#fbf9f5] p-2.5 sm:p-3 shadow-[0_14px_34px_rgba(37,37,37,0.22)]">
                                <img :src="album.cover.src" :srcset="album.cover.srcset"
                                     sizes="(min-width: 1024px) 22vw, (min-width: 640px) 32vw, 62vw"
                                     :alt="t(`ink.${album.key}_album_alt`)"
                                     decoding="async" loading="lazy"
                                     class="w-full h-full object-cover"/>
                            </div>
                        </div>
                    </div>

                    <div class="pt-5 flex items-start justify-between gap-4">
                        <div>
                            <p class="text-xs uppercase tracking-[0.2em] text-[#8a8175]">
                                {{ t('ink.album') }}
                            </p>
                            <h2 class="mt-2 text-2xl font-medium text-[#252525] leading-snug">
                                {{ t(`ink.${album.key}`) }}
                            </h2>
                            <p class="mt-2 text-sm text-[#77716a]">
                                {{ drawingsCount(album.count) }}<template v-if="album.years"> · {{ album.years }}</template>
                            </p>
                        </div>

                        <span class="mt-7 shrink-0 w-10 h-10 rounded-full border border-[#ded9d0] flex items-center justify-center text-[#55514c] transition-colors duration-300 group-hover:bg-[#252525] group-hover:border-[#252525] group-hover:text-[#f7f4ee]"
                              aria-hidden="true">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                                <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </span>
                    </div>
                </a>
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

    <!-- Enlarged artwork -->
    <img
            id="lightboxImage"
            alt=""
            class="max-w-full max-h-[90vh] object-contain"
            draggable="false"/>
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

<style scoped>
.album-sheet,
.album-cover {
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.album-sheet--left { transform: translate(-9%, 3%) rotate(-7deg); }
.album-sheet--right { transform: translate(9%, 2%) rotate(6deg); }

/* Hover / keyboard focus: the sheets fan out and the cover lifts */
.album-card:hover .album-sheet--left,
.album-card:focus-visible .album-sheet--left { transform: translate(-17%, 4%) rotate(-11deg); }
.album-card:hover .album-sheet--right,
.album-card:focus-visible .album-sheet--right { transform: translate(17%, 3%) rotate(10deg); }
.album-card:hover .album-cover,
.album-card:focus-visible .album-cover { transform: translateY(-3%); }

@media (prefers-reduced-motion: reduce) {
  .album-sheet, .album-cover { transition: none; }
}
</style>
