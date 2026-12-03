import { ref } from 'vue'
import { LOCALES, localePath as toLocalePath } from './routeTable'
import en from './locales/en.json'
import hy from './locales/hy.json'
import ru from './locales/ru.json'

const messages = { en, hy, ru }

/** Current language code: 'en' | 'hy' | 'ru' (set by the router from the URL) */
export const locale = ref('en')

const lookup = (dict, key) => key.split('.').reduce((node, part) => node?.[part], dict)

/** Translate a key like 'home.hero_title'; falls back to English, then to the key. */
export function t(key) {
  return lookup(messages[locale.value], key) ?? lookup(messages.en, key) ?? key
}

/** Same page path in the current (or given) language */
export function localePath(path, code = locale.value) {
  return toLocalePath(path, code)
}

export function setLocale(code) {
  locale.value = code
  document.documentElement.lang = LOCALES.find((l) => l.code === code)?.htmlLang ?? 'en'
}
