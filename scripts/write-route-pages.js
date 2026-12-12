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

const SITE = 'https://arturgabrielyan.com'

// canonical = this page's own URL; hreflang = the same page in every language
// (English doubles as x-default). Tells Google the three are translations,
// not competing duplicates.
function seoLinks(pagePath, locale) {
  const url = (code) => SITE + localePath(pagePath, code)
  const canonical = url(locale.code)
  const tags = [
    `<link rel="canonical" href="${canonical}" />`,
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l.htmlLang}" href="${url(l.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url(LOCALES[0].code)}" />`,
  ]
  return { canonical, tags: tags.map((t) => `    ${t}\n`).join('') }
}

function page(titleKey, locale, pagePath) {
  const title = lookup(messages[locale.code], titleKey) ?? lookup(messages.en, titleKey)
  let html = shell
    .replace(/<html lang="[^"]*">/, `<html lang="${locale.htmlLang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  if (pagePath) {
    const { canonical, tags } = seoLinks(pagePath, locale)
    html = html
      .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${canonical}"`)
      .replace('</head>', `${tags}</head>`)
  }
  return html
}

// Old addresses (/hy, /aboutMeIndex.html ...) point Google at the page they redirect to
const redirectShell = (target) =>
  shell.replace('</head>', `    <link rel="canonical" href="${SITE}${target}" />\n</head>`)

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
    if (write(localePath(p.path, locale.code), page(p.title, locale, p.path))) count++
  }
}
// /contact and the old /contact.html share one file: keep the real page
for (const [url, target] of Object.entries(REDIRECTS)) {
  if (write(url, redirectShell(target), { overwrite: false })) count++
}

fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND_TITLE, LOCALES[0]))
console.log(`wrote ${count} route pages + 404.html`)
