import type { Lang } from './ui';

// Lokalisierte Slugs fuer den Vereinbarungs-Generator. DE ohne Praefix, alle
// anderen mit /{lang} -- gleiche Konvention wie Blog, Quiz und Beziehungs-Menue.
//
// Die Slugs zielen auf "Vorlage/Template": der Artikel
// polyamory-rules-agreements deckt schon "Regeln vs. Vereinbarungen" ab.
export const AGREEMENT_SLUG: Record<Lang, string> = {
  de: 'polyamorie-vereinbarung-vorlage',
  en: 'polyamory-agreement-template',
  nl: 'polyamorie-afspraken-template',
  es: 'plantilla-acuerdo-poliamor',
  da: 'polyamori-aftale-skabelon',
  sv: 'polyamori-overenskommelse-mall',
  pt: 'modelo-acordo-poliamoria',
};

// Mit abschliessendem Slash – muss zur canonical-/Sitemap-Form passen.
export function agreementPath(lang: Lang): string {
  return lang === 'de' ? `/${AGREEMENT_SLUG.de}/` : `/${lang}/${AGREEMENT_SLUG[lang]}/`;
}
