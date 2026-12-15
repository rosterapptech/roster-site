import type { Lang } from './ui';

/**
 * Texte fuer den App-Hinweis, der in den Tools nach dem Export erscheint
 * (components/AppHint.astro). Der Button nutzt das ctaButton der jeweiligen Seite.
 */
export interface AppHintText {
  title: string;
  text: string;
}

export const HINT_CLOSE: Record<Lang, string> = {
  de: 'Hinweis schließen',
  en: 'Close',
  nl: 'Melding sluiten',
  es: 'Cerrar aviso',
  da: 'Luk besked',
  sv: 'Stäng meddelandet',
  pt: 'Fechar aviso',
};

/** Polycule-Mapper: nach PNG, SVG oder Datei-Sicherung. */
export const MAP_HINT: Record<Lang, AppHintText> = {
  de: {
    title: 'Deine Karte ist gesichert.',
    text: 'Und wenn sich etwas ändert? In Roster ist die Polycule Map interaktiv – mit Notizen und Erinnerungen zu jeder Person, lokal auf deinem iPhone.',
  },
  en: {
    title: 'Your map is saved.',
    text: 'And when things change? In Roster the polycule map is interactive – with notes and reminders for every person, stored locally on your iPhone.',
  },
  nl: {
    title: 'Je kaart is opgeslagen.',
    text: 'En als er iets verandert? In Roster is de polycule map interactief – met notities en herinneringen per persoon, lokaal op je iPhone.',
  },
  es: {
    title: 'Tu mapa está guardado.',
    text: '¿Y cuando algo cambie? En Roster el mapa de polycule es interactivo, con notas y recordatorios para cada persona, en local en tu iPhone.',
  },
  da: {
    title: 'Dit kort er gemt.',
    text: 'Og når noget ændrer sig? I Roster er polycule-kortet interaktivt – med noter og påmindelser til hver person, lokalt på din iPhone.',
  },
  sv: {
    title: 'Din karta är sparad.',
    text: 'Och när något förändras? I Roster är polycule-kartan interaktiv – med anteckningar och påminnelser för varje person, lokalt på din iPhone.',
  },
  pt: {
    title: 'Seu mapa está salvo.',
    text: 'E quando algo mudar? No Roster, o mapa de polycule é interativo – com notas e lembretes para cada pessoa, tudo local no seu iPhone.',
  },
};

/** Beziehungs-Menue: nach Drucken/PDF oder Kopieren. */
export const MENU_HINT: Record<Lang, AppHintText> = {
  de: {
    title: 'Und jetzt das Gespräch.',
    text: 'Roster hat Gesprächsvorlagen für Grenzen und Vereinbarungen – und einen Platz für Notizen zu jeder Beziehung, lokal auf deinem iPhone.',
  },
  en: {
    title: 'Now for the conversation.',
    text: 'Roster has conversation templates for boundaries and agreements – and a place for notes on every relationship, stored locally on your iPhone.',
  },
  nl: {
    title: 'En nu het gesprek.',
    text: 'Roster heeft gesprekssjablonen voor grenzen en afspraken – en een plek voor notities bij elke relatie, lokaal op je iPhone.',
  },
  es: {
    title: 'Y ahora, la conversación.',
    text: 'Roster tiene plantillas de conversación sobre límites y acuerdos, y un lugar para tus notas de cada relación, en local en tu iPhone.',
  },
  da: {
    title: 'Og nu samtalen.',
    text: 'Roster har samtaleskabeloner til grænser og aftaler – og et sted til noter om hvert forhold, lokalt på din iPhone.',
  },
  sv: {
    title: 'Och nu samtalet.',
    text: 'Roster har samtalsmallar för gränser och överenskommelser – och en plats för anteckningar om varje relation, lokalt på din iPhone.',
  },
  pt: {
    title: 'E agora, a conversa.',
    text: 'O Roster tem modelos de conversa sobre limites e acordos – e um lugar para notas de cada relacionamento, tudo local no seu iPhone.',
  },
};

/** Vereinbarungs-Generator: nach Drucken/PDF oder Kopieren. */
export const AGREEMENT_HINT: Record<Lang, AppHintText> = {
  de: {
    title: 'Gut, dass es jetzt aufgeschrieben ist.',
    text: 'Roster hilft beim Dranbleiben: Gesprächsvorlagen für Grenzen und STI-Status, dazu Notizen zu jeder Verbindung – lokal auf deinem iPhone.',
  },
  en: {
    title: 'Good to have it in writing.',
    text: 'Roster helps you keep it up: conversation templates for boundaries and STI status, plus notes on every connection – stored locally on your iPhone.',
  },
  nl: {
    title: 'Fijn dat het nu op papier staat.',
    text: 'Roster helpt je het vol te houden: gesprekssjablonen voor grenzen en soa-status, plus notities bij elke connectie – lokaal op je iPhone.',
  },
  es: {
    title: 'Ya está por escrito.',
    text: 'Roster te ayuda a mantenerlo: plantillas de conversación sobre límites y estado de ITS, y notas de cada vínculo, en local en tu iPhone.',
  },
  da: {
    title: 'Godt at have det på skrift.',
    text: 'Roster hjælper jer med at holde fast: samtaleskabeloner til grænser og STI-status samt noter om hver forbindelse – lokalt på din iPhone.',
  },
  sv: {
    title: 'Skönt att ha det nedskrivet.',
    text: 'Roster hjälper er att hålla i det: samtalsmallar för gränser och STI-status, plus anteckningar om varje kontakt – lokalt på din iPhone.',
  },
  pt: {
    title: 'Que bom que agora está por escrito.',
    text: 'O Roster ajuda a manter o combinado: modelos de conversa sobre limites e status de ISTs, além de notas de cada conexão – tudo local no seu iPhone.',
  },
};
