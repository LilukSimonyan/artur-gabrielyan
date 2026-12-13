<script setup>
// Converted from /aboutMeIndex.html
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
<!-- Global Header -->
<header id="header"
        class="site-header fixed top-0 left-0 w-full bg-[#f7f4ee]/95 backdrop-blur-md border-b border-[#ded9d0] z-50 transition-all duration-300">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-[auto_1fr_auto] items-center">

    <!-- Logo -->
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
                class="flex items-center gap-1
                 hover:text-[#111]
                 transition-colors">

          {{ t('common.collections') }}

          <svg xmlns="http://www.w3.org/2000/svg"
               width="14"
               height="14"
               viewBox="0 0 24 24"
               fill="none"
               stroke="currentColor"
               stroke-width="2"
               stroke-linecap="round"
               stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>

        </button>

        <div id="collections-dropdown"
             class="absolute top-full left-1/2
              -translate-x-1/2 pt-4
              opacity-0 invisible
              transition-all duration-200">

          <div class="w-52 rounded-xl
                border border-[#ded9d0]
                bg-[#f7f4ee]
                relative z-10
                shadow-lg p-2">

            <a :href="localePath('/collections/oil')"
               class="block px-4 py-3 rounded-lg
                hover:bg-[#ebe6dd]
                transition-colors">
              {{ t('common.oil_paintings') }}
            </a>

            <a :href="localePath('/collections/ink')"
               class="block px-4 py-3 rounded-lg
                hover:bg-[#ebe6dd]
                transition-colors">
              {{ t('common.ink_drawings') }}
            </a>

            <a v-if="SHOW_WOOD" :href="localePath('/collections/wood')"
               class="block px-4 py-3 rounded-lg
                hover:bg-[#ebe6dd]
                transition-colors">
              {{ t('common.wood_sculptures') }}
            </a>

          </div>
        </div>

      </div>
      <a :href="localePath('/about')"
         class="text-[#111] font-medium">
        {{ t('common.biography') }}
      </a>
      <a :href="localePath('/contact')"
         class="hover:text-[#111]
                      transition-colors">
        {{ t('common.contact') }}
      </a>
    </nav>

    <!-- Right side: social links, language switch, mobile menu button -->
    <div class="flex items-center gap-5 justify-end">
    <!-- Social Links -->
    <div class="hidden lg:flex items-center gap-4">

      <!-- Telegram -->
      <a href="https://t.me/arthurgabrielyanart"
         target="_blank"
         rel="noopener noreferrer"
         :aria-label="t('common.telegram')"
         class="hover:text-[#111] transition-colors">

        <svg width="18"
             height="18"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
          <path d="m22 2-7 20-4-9-9-4Z"/>
          <path d="M22 2 11 13"/>
        </svg>
      </a>

      <!-- Instagram -->
      <a href="https://www.instagram.com/arturgabrielyangallery/"
         target="_blank"
         rel="noopener noreferrer"
         :aria-label="t('common.instagram')"
         class="hover:text-[#111] transition-colors">

        <svg width="18"
             height="18"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
          <rect width="20"
                height="20"
                x="2"
                y="2"
                rx="5"
                ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8
                     4 4 0 0 1 16 11.37z"/>
          <line x1="17.5"
                x2="17.51"
                y1="6.5"
                y2="6.5"/>
        </svg>
      </a>

      <!-- Facebook -->
      <a href="https://www.facebook.com/arthurgabrielyangallery"
         target="_blank"
         rel="noopener noreferrer"
         :aria-label="t('common.facebook')"
         class="hover:text-[#111] transition-colors">

        <svg width="18"
             height="18"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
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
            type="button"
            class="lg:hidden text-sm font-medium"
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
                absolute top-full left-0 w-full
                max-h-[calc(100vh-72px)]
                overflow-y-auto
                px-6 py-5
                flex flex-col gap-5
                shadow-xl
                mobile-menu-scroll">
    <nav class="flex flex-col gap-5 text-base">
      <a :href="localePath('/')"
         class="hover:text-[#111]">
        {{ t('common.home') }}
      </a>
      <a :href="localePath('/collections/oil')"
         class="hover:text-[#111]">
        {{ t('common.oil_paintings') }}
      </a>
      <a :href="localePath('/collections/ink')"
         class="hover:text-[#111]">
        {{ t('common.ink_drawings') }}
      </a>
      <a v-if="SHOW_WOOD" :href="localePath('/collections/wood')"
         class="hover:text-[#111]">
        {{ t('common.wood_sculptures') }}
      </a>
      <a :href="localePath('/about')"
         class="font-medium text-[#111]">
        {{ t('common.biography') }}
      </a>
      <a :href="localePath('/contact')"
         class="hover:text-[#111]">
        {{ t('common.contact') }}
      </a>
    </nav>
    <div class="h-px bg-[#ded9d0] w-full"></div>
    <div class="flex items-center gap-5 text-sm">
      <a href="https://t.me/arthurgabrielyanart"
         target="_blank"
         rel="noopener noreferrer">
        {{ t('common.telegram') }}
      </a>
      <a href="https://www.instagram.com/arturgabrielyangallery/"
         target="_blank"
         rel="noopener noreferrer">
        {{ t('common.instagram') }}
      </a>
      <a href="https://www.facebook.com/arthurgabrielyangallery"
         target="_blank"
         rel="noopener noreferrer">
        {{ t('common.facebook') }}
      </a>
    </div>
  
    <LanguageSwitcher />
  </div>
</header>

<!-- Global Header -->

<main>
  <!-- ABOUT THE ARTIST -->
  <section id="about" class="px-6 pt-28 pb-20 max-w-7xl mx-auto fade-in">
    <!-- md+: two rows. Row 1 = eyebrow + name; row 2 = subtitle + text, with the photo beside it,
         so the photo's top always lines up with the subtitle however the name wraps -->
    <div class="grid grid-cols-1 md:grid-cols-2
            gap-x-14 lg:gap-x-20
            items-start">
      <!-- TITLE -->
      <div class="order-2 md:col-start-1 md:row-start-1">
        <p class="text-sm uppercase
                  tracking-[0.22em]
                  text-[#99928a]">
          {{ t('about.about_the_artist') }}
        </p>
        <h1 class="mt-4
                   text-4xl md:text-5xl lg:text-6xl
                   font-semibold
                   tracking-tight">
          {{ t('common.artur_gabrielyan') }}
        </h1>
      </div>
      <!-- TEXT -->
      <div class="order-3 md:col-start-1 md:row-start-2">
        <p class="mt-4
                  text-lg md:text-xl
                  text-[#6e6963]">
          {{ t('about.self_taught_armenian_artist_gyumri') }}
        </p>
        <div class="mt-10
                    space-y-6
                    text-base md:text-lg
                    leading-relaxed
                    text-[#55514c]">
          <p>
            {{ t('about.artur_gabrielyan_b_1972_gyumri') }}
          </p>
          <p>
            {{ t('about.artur_began_drawing_at_an') }}
          </p>
          <p>
            {{ t('about.rather_than_following_a_formal') }}
          </p>
          <p>
            {{ t('about.today_artur_works_primarily_with') }}
          </p>
        </div>
      </div>
      <!-- IMAGE -->
      <!-- md:mt-4 matches the subtitle's mt-4, so both start at the same height -->
      <div class="order-1 mb-14 md:mb-0 md:mt-4
                md:col-start-2 md:row-start-2
                flex justify-center md:justify-end">
        <!-- Photo fills the whole column (up to 576px) -->
        <div class="w-full
                    overflow-hidden
                    rounded-2xl">
          <img
                  src="/about/images/aboutTheArtist.JPG"
         srcset="/about/images/aboutTheArtist-600w.JPG 600w, /about/images/aboutTheArtist-1200w.JPG 1200w, /about/images/aboutTheArtist.JPG 1597w"
         sizes="(min-width: 1280px) 576px, (min-width: 768px) 50vw, 100vw"
         width="1597" height="1532" loading="lazy" decoding="async"
                  :alt="t('about.artur_in_a_rocking_chair')"
                  class="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- THE NEED TO CREATE -->
  <section id="need-to-create"
           class="px-6 py-20 md:py-24
                max-w-5xl mx-auto fade-in">
    <div class="max-w-3xl mx-auto text-center">
      <p class="text-sm uppercase
                  tracking-[0.22em]
                  text-[#99928a]">
        {{ t('about.the_need_to_create') }}
      </p>
      <blockquote class="mt-8
                           text-3xl md:text-4xl lg:text-5xl
                           leading-tight
                           font-semibold
                           tracking-tight
                           text-[#252525]">

        {{ t('about.i_simply_cannot_not_draw') }}
      </blockquote>
      <div class="mt-10
                    space-y-6
                    text-base md:text-lg
                    leading-relaxed
                    text-[#55514c]
                    text-left">

        <p>
          {{ t('about.for_artur_creating_is_not') }}
        </p>

        <p>
          {{ t('about.drawing_allows_him_to_express') }}
        </p>

      </div>

    </div>

  </section>

  <!-- ARTISTIC PRACTICE -->
  <section id="artistic-practice"
           class="px-6 py-20 md:py-24
                max-w-7xl mx-auto fade-in">

    <div class="grid grid-cols-1 md:grid-cols-2
                gap-14 lg:gap-20
                items-stretch">

      <!-- TITLE + PHOTO: on wider screens the photo fills the height left under the title,
           so it always lines up with the end of the text column, whatever the language -->
      <div class="flex flex-col">
        <p class="text-sm uppercase
                      tracking-[0.22em]
                      text-[#99928a]">
          {{ t('about.artistic_practice') }}
        </p>

        <h2 class="mt-4
                       text-4xl md:text-5xl
                       font-semibold
                       tracking-tight">
          {{ t('about.beyond_the_visible') }}
        </h2>

        <!-- md+: the box takes the free height; the photo is laid over it so it never makes the row taller -->
        <div class="mt-8 md:relative md:flex-1 md:min-h-[260px]">
          <img
                  src="/about/images/beyondTheVisible.JPG"
                  srcset="/about/images/beyondTheVisible-600w.JPG 600w, /about/images/beyondTheVisible.JPG 959w"
                  sizes="(min-width: 768px) 320px, 320px"
                  width="959" height="1280"
                  loading="lazy" decoding="async"
                  :alt="t('about.artur_in_a_venetian_mask')"
                  class="w-full max-w-xs
                         md:absolute md:inset-y-0 md:left-0 md:w-auto md:h-full md:max-w-full
                         rounded-2xl object-cover"
          />
        </div>
      </div>

      <!-- TEXT -->
      <div class="space-y-6
                    text-base md:text-lg
                    leading-relaxed
                    text-[#55514c]">

        <p>
          {{ t('about.artur_s_work_is_deeply') }}
        </p>

        <p>
          {{ t('about.this_is_why_the_faces') }}
        </p>

        <p>
          {{ t('about.human_relationships_different_types_of') }}
        </p>
      </div>
    </div>

    <!-- MATERIALS -->
    <div class="mt-20 md:mt-28
                grid grid-cols-1 md:grid-cols-2
                gap-10 lg:gap-16">
      <div class="border-t border-black/10 pt-6">
        <p class="text-sm uppercase
                      tracking-[0.18em]
                      text-[#99928a]">
          {{ t('about.ink') }}
        </p>
        <p class="mt-4
                      text-base md:text-lg
                      leading-relaxed
                      text-[#55514c]">
          {{ t('about.the_pen_is_a_familiar') }}
        </p>
      </div>
      <div class="border-t border-black/10 pt-6">
        <p class="text-sm uppercase
                      tracking-[0.18em]
                      text-[#99928a]">
          {{ t('about.oil') }}
        </p>
        <p class="mt-4
                      text-base md:text-lg
                      leading-relaxed
                      text-[#55514c]">
          {{ t('about.in_oil_painting_artur_finds') }}
        </p>
      </div>
    </div>
  </section>

  <!-- RECOGNITION & ARTISTIC JOURNEY -->
  <section id="recognition"
           class="px-6 py-20 md:py-24
                max-w-5xl mx-auto fade-in">
    <div class="max-w-3xl">
      <p class="text-sm uppercase
                  tracking-[0.22em]
                  text-[#99928a]">
        {{ t('about.recognition_artistic_journey') }}
      </p>
      <h2 class="mt-4
                   text-4xl md:text-5xl
                   font-semibold
                   tracking-tight">
        {{ t('about.a_path_shaped_by_independent') }}
      </h2>
      <p class="mt-8
                  text-base md:text-lg
                  leading-relaxed
                  text-[#55514c]">
        {{ t('about.alongside_his_independent_artistic_pract') }}
      </p>
    </div>
    <!-- TIMELINE -->
    <div class="mt-16
                border-t border-black/10">
      <!-- 2003 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8
                    border-b border-black/10">
        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2003
        </p>
        <div class="space-y-6">
          <div>
            <h3 class="text-lg md:text-xl font-semibold">
              {{ t('about.first_prize') }}
            </h3>
            <p class="mt-2
                              text-[#55514c]
                              leading-relaxed">
              {{ t('about.live_and_let_live_exhibition') }}
            </p>
          </div>
          <div>
            <h3 class="text-lg md:text-xl font-semibold">
              {{ t('about.second_prize') }}
            </h3>
            <p class="mt-2
                              text-[#55514c]
                              leading-relaxed">
              {{ t('about.best_poster_exhibition_organized_within') }}
            </p>
          </div>
        </div>
      </div>
      <!-- 2003–2010 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8
                    border-b border-black/10">
        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2003–2010
        </p>
        <div>
          <h3 class="text-lg md:text-xl font-semibold">
            {{ t('about.national_exhibitions_competitions') }}
          </h3>

          <p class="mt-2
                          text-[#55514c]
                          leading-relaxed">
            {{ t('about.participant_in_national_exhibitions_comp') }}
          </p>
        </div>
      </div>
      <!-- 2006 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8
                    border-b border-black/10">
        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2006
        </p>
        <div>
          <h3 class="text-lg md:text-xl font-semibold">
            {{ t('about.first_prize') }}
          </h3>
          <p class="mt-2
                          text-[#55514c]
                          leading-relaxed">
            {{ t('about.yes_to_youth_no_to') }}
          </p>
        </div>
      </div>
      <!-- 2008 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8
                    border-b border-black/10">
        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2008
        </p>
        <div>
          <h3 class="text-lg md:text-xl font-semibold">
            {{ t('about.first_prize') }}
          </h3>
          <p class="mt-2
                          text-[#55514c]
                          leading-relaxed">
            {{ t('about.awareness_of_the_problems_of') }}
          </p>
        </div>
      </div>
      <!-- 2009 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8
                    border-b border-black/10">

        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2009
        </p>
        <div>
          <h3 class="text-lg md:text-xl font-semibold">
            {{ t('about.solo_exhibition') }}
          </h3>
          <p class="mt-2
                          text-[#55514c]
                          leading-relaxed">
            {{ t('about.the_humorist_shirak_diocese_social') }}
          </p>
        </div>
      </div>
      <!-- 2010 -->
      <div class="grid grid-cols-1 md:grid-cols-[120px_1fr]
                    gap-4 md:gap-10
                    py-8">

        <p class="text-sm
                      tracking-[0.12em]
                      text-[#99928a]">
          2010
        </p>
        <div>
          <h3 class="text-lg md:text-xl font-semibold">
            {{ t('about.certificate_of_appreciation') }}
          </h3>

          <p class="mt-2
                          text-[#55514c]
                          leading-relaxed">
            {{ t('about.call_of_freedom_exhibition_action') }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- ARTIST'S PERSPECTIVE -->
  <section id="artist-perspective"
           class="px-6 pt-12 md:pt-16 pb-24 md:pb-36
                max-w-5xl mx-auto fade-in">

    <div class="max-w-4xl mx-auto text-center">

      <p class="text-sm uppercase
                  tracking-[0.22em]
                  text-[#99928a]">
        {{ t('about.artist_s_perspective') }}
      </p>

      <!-- MAIN QUOTE -->
      <blockquote class="mt-8
                           text-3xl md:text-4xl lg:text-5xl
                           leading-tight
                           font-semibold
                           tracking-tight
                           text-[#252525]">
        {{ t('about.i_want_my_paintings_to') }}
      </blockquote>

      <!-- TEXT -->
      <div class="mt-12
                    max-w-3xl mx-auto
                    space-y-6
                    text-base md:text-lg
                    leading-relaxed
                    text-[#55514c]
                    text-left">
        <p>
          {{ t('about.artur_sees_his_paintings_as') }}
        </p>
        <p>
          {{ t('about.his_art_is_also_intended') }}
        </p>
        <p>
          {{ t('about.perhaps_this_is_why_artur') }}
        </p>
        <p>
          {{ t('about.for_artur_the_painting_ultimately') }}
        </p>
      </div>

      <!-- SIGNATURE -->
      <div class="mt-14
                    flex flex-col
                    items-end
                    max-w-3xl mx-auto">
        <img
                src="/image/signatureArt.png" loading="lazy" decoding="async"
                :alt="t('about.artur_gabrielyan_signature')"
                class="w-32 md:w-40 h-auto object-contain"
        />
        <p class="mt-2
                      text-sm
                      text-[#77716b]">
          {{ t('common.artur_gabrielyan') }}
        </p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-[#ded9d0]
               bg-[#f7f4ee]
               text-[#55514c]">
    <div class="max-w-7xl mx-auto
                px-6
                py-2 lg:py-3">
      <!-- Signature -->
      <div class="flex justify-center mb-10">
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
                    gap-3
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
</main>
  </div>
</template>
