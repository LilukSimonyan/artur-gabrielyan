import { LOCALES, PAGES, REDIRECTS, NOT_FOUND_TITLE, localePath } from './routeTable'

const views = import.meta.glob('./views/*.vue')

export default [
  // Every page in every language: /about, /am/about, /ru/about ...
  ...LOCALES.flatMap((l) =>
    PAGES.map((page) => ({
      path: localePath(page.path, l.code),
      name: `${l.code}-${page.name}`,
      component: views[`./views/${page.view}.vue`],
      meta: { locale: l.code, title: page.title },
    })),
  ),
  ...Object.entries(REDIRECTS).map(([path, redirect]) => ({ path, redirect })),
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: views['./views/NotFoundView.vue'],
    meta: { title: NOT_FOUND_TITLE },
  },
]
