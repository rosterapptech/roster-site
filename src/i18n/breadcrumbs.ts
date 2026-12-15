import { t, type Lang } from './ui';
import { withSlash } from './url';
import { rosterPolyPath } from './rosterPolyPath';
import { polyculePath } from './polyculePath';
import { menuPath } from './menuPath';
import { agreementPath } from './agreementPath';

const homeUrl = (lang: Lang) => (lang === 'de' ? '/' : `/${lang}/`);
const blogUrl = (lang: Lang) => withSlash(lang === 'de' ? '/blog' : `/${lang}/blog`);
const featuresUrl = (lang: Lang) => (lang === 'de' ? '/#features' : `/${lang}/#features`);

function list(site: URL, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site).href,
    })),
  };
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function blogBreadcrumb(lang: Lang, title: string, id: string, site: URL) {
  const tr = t(lang);
  const path = withSlash(lang === 'de' ? `/blog/${id}` : `/${lang}/blog/${id}`);
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name: tr('nav.blog'), path: blogUrl(lang) },
    { name: title, path },
  ]);
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function featureBreadcrumb(lang: Lang, name: string, slug: string, site: URL) {
  const tr = t(lang);
  const path = withSlash(lang === 'de' ? `/features/${slug}` : `/${lang}/features/${slug}`);
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name: tr('nav.features'), path: featuresUrl(lang) },
    { name, path },
  ]);
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function rosterPolyBreadcrumb(lang: Lang, name: string, site: URL) {
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name, path: withSlash(rosterPolyPath(lang)) },
  ]);
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function polyculeBreadcrumb(lang: Lang, name: string, site: URL) {
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name, path: withSlash(polyculePath(lang)) },
  ]);
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function menuBreadcrumb(lang: Lang, name: string, site: URL) {
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name, path: withSlash(menuPath(lang)) },
  ]);
}

/** BreadcrumbList-Node (ohne @context, fuer Einbettung in @graph). */
export function agreementBreadcrumb(lang: Lang, name: string, site: URL) {
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name, path: withSlash(agreementPath(lang)) },
  ]);
}

/** BreadcrumbList-Node fuer Seiten direkt unter der Startseite (Tools). */
export function pageBreadcrumb(lang: Lang, name: string, path: string, site: URL) {
  return list(site, [
    { name: 'Roster', path: homeUrl(lang) },
    { name, path: withSlash(path) },
  ]);
}
