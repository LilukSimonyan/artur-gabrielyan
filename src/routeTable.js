// Plain data (no Vue imports) so the build script can read it too.

export const LOCALES = [
  { code: 'en', prefix: '', label: 'EN', htmlLang: 'en' },
  { code: 'hy', prefix: '/am', label: 'AM', htmlLang: 'hy' },
  { code: 'ru', prefix: '/ru', label: 'RU', htmlLang: 'ru' },
]

// Wood sculptures section: set to true when the photos are ready.
// false = the page, its menu links and the home-page card are all hidden.
export const SHOW_WOOD = false

export const PAGES = [
  { path: '/', name: 'home', view: 'HomeView', title: 'titles.home' },
  { path: '/about', name: 'about', view: 'AboutView', title: 'titles.about' },
  { path: '/contact', name: 'contact', view: 'ContactView', title: 'titles.contact' },
  { path: '/collections/oil', name: 'oil', view: 'OilView', title: 'titles.oil' },
  { path: '/collections/ink', name: 'ink', view: 'InkView', title: 'titles.ink' },
  { path: '/collections/ink/sports', name: 'ink-sports', view: 'InkSportsView', title: 'titles.inkSports' },
  { path: '/collections/ink/pomegranates', name: 'ink-pomegranates', view: 'InkPomegranatesView', title: 'titles.inkPomegranates' },
  { path: '/collections/ink/sleepwalker', name: 'ink-sleepwalker', view: 'InkSleepwalkerView', title: 'titles.inkSleepwalker' },
  { path: '/collections/ink/provocativeSurrealism', name: 'ink-provocative-surrealism', view: 'InkProvocativeSurrealismView', title: 'titles.inkProvocativeSurrealism' },
  { path: '/collections/ink/constitution', name: 'ink-constitution', view: 'InkConstitutionView', title: 'titles.inkConstitution' },
  { path: '/collections/ink/hypnosis', name: 'ink-hypnosis', view: 'InkHypnosisView', title: 'titles.inkHypnosis' },
  { path: '/collections/ink/mushrooms', name: 'ink-mushrooms', view: 'InkMushroomsView', title: 'titles.inkMushrooms' },
  { path: '/collections/ink/strongerSex', name: 'ink-stronger-sex', view: 'InkStrongerSexView', title: 'titles.inkStrongerSex' },
  { path: '/collections/ink/music', name: 'ink-music', view: 'InkMusicView', title: 'titles.inkMusic' },
  { path: '/collections/ink/sacredLair', name: 'ink-sacred-lair', view: 'InkSacredLairView', title: 'titles.inkSacredLair' },
  { path: '/collections/ink/witch', name: 'ink-witch', view: 'InkWitchView', title: 'titles.inkWitch' },
  { path: '/collections/ink/timeAndSpace', name: 'ink-time-and-space', view: 'InkTimeAndSpaceView', title: 'titles.inkTimeAndSpace' },
  { path: '/collections/ink/sins', name: 'ink-sins', view: 'InkSinsView', title: 'titles.inkSins' },
  { path: '/collections/ink/lightAndShadowOfDarkness', name: 'ink-light-and-shadow', view: 'InkLightAndShadowOfDarknessView', title: 'titles.inkLightAndShadow' },
  { path: '/collections/ink/cocktails', name: 'ink-cocktails', view: 'InkCocktailsView', title: 'titles.inkCocktails' },
  { path: '/collections/ink/redThreat', name: 'ink-red-threat', view: 'InkRedThreatView', title: 'titles.inkRedThreat' },
  { path: '/collections/ink/he', name: 'ink-he', view: 'InkHeView', title: 'titles.inkHe' },
  ...(SHOW_WOOD ? [{ path: '/collections/wood', name: 'wood', view: 'WoodView', title: 'titles.wood' }] : []),
]

// Old .html addresses keep working by redirecting to the new ones
export const REDIRECTS = {
  '/index.html': '/',
  '/general-en.html': '/',
  '/aboutMeIndex.html': '/about',
  '/contact.html': '/contact',
  '/collections/oil/oilIndex.html': '/collections/oil',
  '/collections/ink/inkIndex.html': '/collections/ink',
  '/collections/ink/sports/sportsIndex.html': '/collections/ink/sports',
  '/collections/ink/pomegranates/pomegranatesIndex.html': '/collections/ink/pomegranates',
  ...(SHOW_WOOD ? { '/collections/wood/woodIndex.html': '/collections/wood' } : {}),
  '/hy': '/am',
  // Album addresses that were misspelled before; old links keep working in every language
  ...Object.fromEntries(
    LOCALES.flatMap((l) => [
      [localePath('/collections/ink/sleapwalker', l.code), localePath('/collections/ink/sleepwalker', l.code)],
      [localePath('/collections/ink/provocativeSurrelism', l.code), localePath('/collections/ink/provocativeSurrealism', l.code)],
    ]),
  ),
}

export const NOT_FOUND_TITLE = 'titles.notFound'

/** '/about' in a locale -> '/am/about'; keeps ?query and #hash */
export function localePath(path, code) {
  const { prefix } = LOCALES.find((l) => l.code === code) ?? LOCALES[0]
  if (!prefix) return path
  const [, base, rest] = path.match(/^([^?#]*)(.*)$/)
  return (base === '/' ? prefix : prefix + base) + rest
}

/** '/am/about' -> { code: 'hy', path: '/about' } */
export function splitLocale(path) {
  for (const l of LOCALES) {
    if (l.prefix && (path === l.prefix || path.startsWith(l.prefix + '/'))) {
      return { code: l.code, path: path.slice(l.prefix.length) || '/' }
    }
  }
  return { code: 'en', path }
}
