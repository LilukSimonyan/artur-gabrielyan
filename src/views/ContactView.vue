<script setup>
// Converted from /contact.html
import { ref } from 'vue'
import { useLegacyPage } from '../composables/useLegacyPage'
import { t, localePath } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'
import pageScript from '../pages/ContactView.js'

const root = ref(null)
const { toggleMenu, closeMobileMenu, goBack, openArtwork, openTriptych, closeArtwork, zoomArtwork } = useLegacyPage(root, {
  bodyClass: "bg-[#f7f4ee] text-[#252525] antialiased",
  script: pageScript,
})
</script>

<template>
  <div ref="root">
<!-- Global Header -->
<<header id="header"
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
                      border border-[#c9c3ba]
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

                        <a :href="localePath('/collections/wood')"
                           class="block px-4 py-3 rounded-lg
                      hover:bg-[#ebe6dd]
                      transition-colors">
                            {{ t('common.wood_sculptures') }}
                        </a>

                    </div>
                </div>

            </div>

            <a :href="localePath('/about')"
               class="hover:text-[#111]
                transition-colors">
                {{ t('common.biography') }}
            </a>

            <a :href="localePath('/contact')"
               class="text-[#111] font-medium">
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
            <a href="https://www.instagram.com/arthur.gabrielyan.iron"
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

            <!-- YouTube -->
            <a href="https://www.youtube.com/@arthurgabrielyan2822"
               target="_blank"
               rel="noopener noreferrer"
               :aria-label="t('common.youtube')"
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
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96
                   C18.88 4 12 4 12 4s-6.88 0-8.6.46
                   A2.78 2.78 0 0 0 1.46 6.42
                   29 29 0 0 0 1 12
                   a29 29 0 0 0 .46 5.58
                   2.78 2.78 0 0 0 1.94 1.96
                   C5.12 20 12 20 12 20
                   s6.88 0 8.6-.46
                   a2.78 2.78 0 0 0 1.94-1.96
                   A29 29 0 0 0 23 12
                   a29 29 0 0 0-.46-5.58z"/>
                    <polygon points="10 15 15 12 10 9 10 15"/>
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

            <a :href="localePath('/collections/wood')"
               class="hover:text-[#111]">
                {{ t('common.wood_sculptures') }}
            </a>

            <a :href="localePath('/about')"
               class="hover:text-[#111]">
                {{ t('common.biography') }}
            </a>

            <a :href="localePath('/contact')"
               class="font-medium text-[#111]">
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

            <a href="https://www.instagram.com/arthur.gabrielyan.iron"
               target="_blank"
               rel="noopener noreferrer">
                {{ t('common.instagram') }}
            </a>

            <a href="https://www.facebook.com/arthurgabrielyangallery"
               target="_blank"
               rel="noopener noreferrer">
                {{ t('common.facebook') }}
            </a>

            <a href="https://www.youtube.com/@arthurgabrielyan2822"
               target="_blank"
               rel="noopener noreferrer">
                {{ t('common.youtube') }}
            </a>

        </div>

    
    <LanguageSwitcher />
  </div>
</header>
<section class="px-6 pt-36 pb-24
                max-w-7xl mx-auto fade-in">

    <div class="grid grid-cols-1 lg:grid-cols-2
                gap-16 lg:gap-24
                items-start">

        <!-- Left: Introduction -->
        <div>

            <p class="text-sm uppercase
                      tracking-[0.22em]
                      text-[#99928a]">
                {{ t('common.contact') }}
            </p>

            <h1 class="mt-4
                       text-4xl md:text-5xl lg:text-6xl
                       font-semibold
                       tracking-tight">
                {{ t('contact.get_in_touch') }}
            </h1>

            <p class="mt-6
                      max-w-xl
                      text-lg md:text-xl
                      leading-relaxed
                      text-[#6e6963]">
                {{ t('contact.for_artwork_inquiries_exhibitions_collab') }}
            </p>

            <div class="mt-12 space-y-8">

                <div>
                    <p class="text-sm uppercase
                              tracking-[0.18em]
                              text-[#99928a]">
                        {{ t('contact.email') }}
                    </p>

                    <a href="mailto:arthur.gabrielyan9@gmail.com"
                       class="mt-2 inline-block
                              text-base md:text-lg
                              hover:text-[#77716b]
                              transition-colors">
                        {{ t('common.arthur_gabrielyan9_gmail_com') }}
                    </a>
                </div>

                <div>
                    <p class="text-sm uppercase
                              tracking-[0.18em]
                              text-[#99928a]">
                        {{ t('contact.based_in') }}
                    </p>

                    <p class="mt-2
                              text-base md:text-lg
                              text-[#55514c]">
                        {{ t('contact.gyumri_armenia') }}
                    </p>
                </div>

            </div>

        </div>


        <!-- Right: Contact Form -->
        <div>
            <div id="form-result"
                 class="hidden mb-6 rounded-xl border border-[#b9b2a8] bg-[#eeebe4] px-5 py-4 text-base font-medium text-[#3f3b37]">
            </div>
            <form id="contact-form"
                  class="space-y-6"
                  action="https://api.web3forms.com/submit"
                  method="POST">
                <input type="hidden"
                       name="redirect"
                       value="https://web3forms.com/success">
                <!-- Access Key for web 3 forms-->
                <input type="hidden"
                       name="access_key"
                       value="2cf7c673-4b85-4a76-908e-307f1be02f71">
                <input type="hidden"
                       name="subject"
                       value="New message from Artur Gabrielyan website">
                <input type="hidden"
                       name="from_name"
                       value="Artur Gabrielyan Website">
                <input type="checkbox"
                       name="botcheck"
                       class="hidden"
                       tabindex="-1"
                       autocomplete="off">
                <div>
                    <label for="name"
                           class="block text-sm
                                  font-medium
                                  text-[#55514c]">
                        {{ t('contact.name') }}
                    </label>

                    <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            class="mt-2 w-full
                               rounded-xl
                               border border-[#c9c3ba]
                               bg-transparent
                               px-4 py-3
                               outline-none
                               focus:border-[#aaa39b]
                               transition-colors"
                    />
                </div>


                <div>
                    <label for="email"
                           class="block text-sm
                                  font-medium
                                  text-[#55514c]">
                        {{ t('contact.email') }}
                    </label>

                    <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            class="mt-2 w-full
                               rounded-xl
                               border border-[#c9c3ba]
                               bg-transparent
                               px-4 py-3
                               outline-none
                               focus:border-[#aaa39b]
                               transition-colors"
                    />
                </div>


                <div>
                    <label for="subject"
                           class="block text-sm
                                  font-medium
                                  text-[#55514c]">
                        {{ t('contact.subject') }}
                    </label>

                    <input
                            type="text"
                            id="subject"
                            name="user_subject"
                            required
                            class="mt-2 w-full
                               rounded-xl
                               border border-[#c9c3ba]
                               bg-transparent
                               px-4 py-3
                               outline-none
                               focus:border-[#aaa39b]
                               transition-colors"
                    />
                </div>


                <div>
                    <label for="message"
                           class="block text-sm
                                  font-medium
                                  text-[#55514c]">
                        {{ t('contact.message') }}
                    </label>

                    <textarea
                            id="message"
                            name="message"
                            rows="7"
                            required
                            class="mt-2 w-full
                               rounded-xl
                               border border-[#c9c3ba]
                               bg-transparent
                               px-4 py-3
                               outline-none
                               resize-none
                               focus:border-[#aaa39b]
                               transition-colors"></textarea>
                </div>


                <button
                        type="submit"
                        class="w-full
                           rounded-xl
                           bg-[#252525]
                           px-6 py-3.5
                           text-sm
                           font-medium
                           text-white
                           hover:bg-[#3a3a3a]
                           transition-colors">
                    {{ t('contact.send_message') }}
                </button>

            </form>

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
  </div>
</template>
