// After `vite build`: write an HTML entry for every page in every language so
// direct links and refreshes work on static hosting. GitHub Pages serves /about
// from about.html, so clean URLs need no server config. Each file gets the
// page's translated <title> and <html lang>. Old .html addresses get the
// plain entry page and the router redirects them.
import fs from 'node:fs'
import path from 'node:path'
import { LOCALES, PAGES, REDIRECTS, NOT_FOUND_TITLE, localePath } from '../src/routeTable.js'

const dist = path.resolve('dist')
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const messages = Object.fromEntries(
  LOCALES.map((l) => [l.code, JSON.parse(fs.readFileSync(path.resolve(`src/locales/${l.code}.json`), 'utf8'))]),
)

const lookup = (dict, key) => key.split('.').reduce((node, part) => node?.[part], dict)
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function page(titleKey, locale) {
  const title = lookup(messages[locale.code], titleKey) ?? lookup(messages.en, titleKey)
  return shell
    .replace(/<html lang="[^"]*">/, `<html lang="${locale.htmlLang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
}

function write(url, html, { overwrite = true } = {}) {
  const file = path.join(dist, url === '/' ? 'index.html' : url.endsWith('.html') ? url : `${url}.html`)
  if (!overwrite && fs.existsSync(file)) return false
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  return true
}

let count = 0
for (const locale of LOCALES) {
  for (const p of PAGES) {
    if (write(localePath(p.path, locale.code), page(p.title, locale))) count++
  }
}
// /contact and the old /contact.html share one file: keep the real page
for (const url of Object.keys(REDIRECTS)) if (write(url, shell, { overwrite: false })) count++

fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND_TITLE, LOCALES[0]))
console.log(`wrote ${count} route pages + 404.html`)
