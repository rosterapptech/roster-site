import type { Lang } from './ui';
import type { AppHintText } from './appHint';

/** Seitentexte rund um ein Tool – gerendert von components/ToolPage.astro. */
export interface ToolPageContent {
  title: string;
  description: string;
  breadcrumb: string;
  h1: string;
  lede: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  whyTitle: string;
  whyIntro: string;
  why: { name: string; text: string }[];
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  /** App-Hinweis nach dem Export */
  hint: AppHintText;
}

/** Texte, die in allen Tools gleich lauten. */
export interface ToolCommon {
  ctaButton: string;
  relatedTitle: string;
  faqTitle: string;
  print: string;
  copy: string;
  copied: string;
  reset: string;
  noscript: string;
  privacyNote: string;
}

export const TOOL_COMMON: Record<Lang, ToolCommon> = {
  de: {
    ctaButton: 'Roster im App Store', relatedTitle: 'Weitermachen', faqTitle: 'Häufige Fragen',
    print: 'Drucken / PDF', copy: 'Als Text kopieren', copied: 'Kopiert ✓', reset: 'Neu anfangen',
    noscript: 'Dieses Tool braucht JavaScript. Die Erklärungen weiter unten kannst du trotzdem lesen.',
    privacyNote: 'Kein Konto, keine Cookies, kein Server: Deine Angaben bleiben in diesem Browser-Tab und werden nirgendwo gespeichert.',
  },
  en: {
    ctaButton: 'Get Roster on the App Store', relatedTitle: 'Where to go next', faqTitle: 'Frequently asked questions',
    print: 'Print / PDF', copy: 'Copy as text', copied: 'Copied ✓', reset: 'Start over',
    noscript: 'This tool needs JavaScript. You can still read the explanations further down.',
    privacyNote: 'No account, no cookies, no server: what you enter stays in this browser tab and is never stored.',
  },
  nl: {
    ctaButton: 'Roster in de App Store', relatedTitle: 'Verder', faqTitle: 'Veelgestelde vragen',
    print: 'Afdrukken / pdf', copy: 'Als tekst kopiëren', copied: 'Gekopieerd ✓', reset: 'Opnieuw beginnen',
    noscript: 'Deze tool heeft JavaScript nodig. De uitleg verderop kun je wel lezen.',
    privacyNote: 'Geen account, geen cookies, geen server: wat je invult blijft in dit browsertabblad en wordt nergens opgeslagen.',
  },
  es: {
    ctaButton: 'Roster en el App Store', relatedTitle: 'Para seguir', faqTitle: 'Preguntas frecuentes',
    print: 'Imprimir / PDF', copy: 'Copiar como texto', copied: 'Copiado ✓', reset: 'Empezar de nuevo',
    noscript: 'Esta herramienta necesita JavaScript. Aun así, puedes leer las explicaciones más abajo.',
    privacyNote: 'Sin cuenta, sin cookies, sin servidor: lo que escribes se queda en esta pestaña del navegador y no se guarda en ningún sitio.',
  },
  da: {
    ctaButton: 'Roster i App Store', relatedTitle: 'Gå videre', faqTitle: 'Ofte stillede spørgsmål',
    print: 'Udskriv / PDF', copy: 'Kopiér som tekst', copied: 'Kopieret ✓', reset: 'Start forfra',
    noscript: 'Værktøjet kræver JavaScript. Du kan stadig læse forklaringerne længere nede.',
    privacyNote: 'Ingen konto, ingen cookies, ingen server: det, du skriver, bliver i denne browserfane og gemmes ingen steder.',
  },
  sv: {
    ctaButton: 'Roster i App Store', relatedTitle: 'Gå vidare', faqTitle: 'Vanliga frågor',
    print: 'Skriv ut / PDF', copy: 'Kopiera som text', copied: 'Kopierat ✓', reset: 'Börja om',
    noscript: 'Verktyget kräver JavaScript. Du kan ändå läsa förklaringarna längre ner.',
    privacyNote: 'Inget konto, inga cookies, ingen server: det du skriver stannar i den här webbläsarfliken och sparas ingenstans.',
  },
  pt: {
    ctaButton: 'Roster na App Store', relatedTitle: 'Para continuar', faqTitle: 'Perguntas frequentes',
    print: 'Imprimir / PDF', copy: 'Copiar como texto', copied: 'Copiado ✓', reset: 'Recomeçar',
    noscript: 'Esta ferramenta precisa de JavaScript. Mesmo assim, você pode ler as explicações mais abaixo.',
    privacyNote: 'Sem conta, sem cookies, sem servidor: o que você escreve fica nesta aba do navegador e não é salvo em lugar nenhum.',
  },
};
