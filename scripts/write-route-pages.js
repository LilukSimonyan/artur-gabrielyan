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
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const SITE = 'https://arturgabrielyan.com'

// Structured data: tells Google this site is the artist's official home and
// links his profiles, which helps searches for his name.
const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#artist`,
  name: 'Artur Gabrielyan',
  alternateName: ['Arthur Gabrielyan', 'Արթուր Գաբրիելյան', 'Артур Габриелян'],
  jobTitle: 'Artist',
  birthDate: '1972',
  birthPlace: { '@type': 'Place', name: 'Gyumri, Armenia' },
  nationality: { '@type': 'Country', name: 'Armenia' },
  url: `${SITE}/`,
  image: `${SITE}/image/preview.jpg`,
  sameAs: [
    'https://www.instagram.com/arthur.gabrielyan.iron',
    'https://www.facebook.com/arthurgabrielyangallery',
    'https://www.youtube.com/@arthurgabrielyan2822',
    'https://t.me/arthurgabrielyanart',
  ],
}
const personScript = `<script type="application/ld+json">${JSON.stringify(PERSON).replace(/</g, '\\u003c')}</script>`

const setMeta = (html, attr, name, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*"`), `$1${escapeHtml(value)}"`)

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
  const description = messages[locale.code].description ?? messages.en.description
  let html = shell
    .replace(/<html lang="[^"]*">/, `<html lang="${locale.htmlLang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = setMeta(html, 'name', 'description', description)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'name', 'twitter:title', title)
  if (pagePath) {
    const { canonical, tags } = seoLinks(pagePath, locale)
    html = setMeta(html, 'property', 'og:url', canonical).replace(
      '</head>',
      `${tags}    ${personScript}\n</head>`,
    )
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

// sitemap.xml: every page in every language, each listing its translations
const urlEntry = (p, locale) => {
  const alternates = LOCALES.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l.htmlLang}" href="${SITE}${localePath(p.path, l.code)}"/>`,
  )
  alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p.path}"/>`)
  return `  <url>\n    <loc>${SITE}${localePath(p.path, locale.code)}</loc>\n${alternates.join('\n')}\n  </url>`
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LOCALES.flatMap((l) => PAGES.map((p) => urlEntry(p, l))).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log(`wrote ${count} route pages + 404.html, sitemap.xml (${LOCALES.length * PAGES.length} URLs), robots.txt`)
