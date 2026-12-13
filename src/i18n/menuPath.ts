import type { Lang } from './ui';

// Lokalisierte Slugs fuer das Beziehungs-Menue. DE ohne Praefix, alle anderen
// mit /{lang} -- gleiche Konvention wie Blog, Quiz und Polycule-Mapper.
//
// EN nutzt bewusst "smorgasbord": so heisst das Werkzeug in der englischen
// Beziehungsanarchie-Szene, und danach wird gesucht.
export const MENU_SLUG: Record<Lang, string> = {
  de: 'beziehungs-menue',
  en: 'relationship-smorgasbord',
  nl: 'relatie-menukaart',
  es: 'menu-de-relaciones',
  da: 'forholdsmenu',
  sv: 'relationsmeny',
  pt: 'menu-de-relacionamentos',
};

// Mit abschliessendem Slash – muss zur canonical-/Sitemap-Form passen.
export function menuPath(lang: Lang): string {
  return lang === 'de' ? `/${MENU_SLUG.de}/` : `/${lang}/${MENU_SLUG[lang]}/`;
}
