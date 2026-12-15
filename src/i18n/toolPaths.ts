import type { Lang } from './ui';

// Lokalisierte Slugs fuer STI-Test-Rechner, Polysaturation-Rechner und
// Check-in-Generator. DE ohne Praefix, alle anderen mit /{lang}. Die drei Maps
// liest auch astro.config.mjs (readSlugMap) fuer die hreflang-Angaben der Sitemap.
export const STI_SLUG: Record<Lang, string> = {
  de: 'sti-test-rechner',
  en: 'sti-window-period-calculator',
  nl: 'soa-test-calculator',
  es: 'calculadora-periodo-ventana-its',
  da: 'koenssygdom-test-beregner',
  sv: 'sti-test-kalkylator',
  pt: 'calculadora-janela-imunologica-ist',
};

export const SATURATION_SLUG: Record<Lang, string> = {
  de: 'polysaturation-rechner',
  en: 'polysaturation-calculator',
  nl: 'polysaturatie-calculator',
  es: 'calculadora-polisaturacion',
  da: 'polysaturation-beregner',
  sv: 'polysaturation-kalkylator',
  pt: 'calculadora-polissaturacao',
};

export const CHECKIN_SLUG: Record<Lang, string> = {
  de: 'beziehungs-check-in-generator',
  en: 'relationship-check-in-template',
  nl: 'relatie-check-in-template',
  es: 'plantilla-check-in-pareja',
  da: 'parforholds-check-in-skabelon',
  sv: 'relations-check-in-mall',
  pt: 'modelo-check-in-relacionamento',
};

// Mit abschliessendem Slash – muss zur canonical-/Sitemap-Form passen.
const toPath = (slugs: Record<Lang, string>) => (lang: Lang) =>
  lang === 'de' ? `/${slugs.de}/` : `/${lang}/${slugs[lang]}/`;

export const stiPath = toPath(STI_SLUG);
export const saturationPath = toPath(SATURATION_SLUG);
export const checkinPath = toPath(CHECKIN_SLUG);
