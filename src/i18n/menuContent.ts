import type { Lang } from './ui';
import type { RelationshipMenuStrings } from '../components/RelationshipMenu.astro';

/**
 * Seitentexte des Beziehungs-Menues – alle 7 Sprachen an einem Ort
 * (gleiches Muster wie polyculeContent.ts). Die Menuepunkte selbst liegen in
 * menuItems.ts.
 */
export interface MenuContent {
  title: string;
  description: string;
  breadcrumb: string;
  h1: string;
  lede: string;
  tool: RelationshipMenuStrings;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  whyTitle: string;
  whyIntro: string;
  why: { name: string; text: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  relatedTitle: string;
}

/** Artikel fuer "Weiterlesen", per translationKey – gezeigt wird, was es in der Sprache gibt. */
export const MENU_RELATED_KEYS = [
  'relationship-anarchy-vs-polyamory',
  'relationship-escalator',
  'polyamory-rules-agreements',
  'check-ins-polyamory',
  'hierarchical-vs-nonhierarchical-polyamory',
];

export const MENU_CONTENT: Record<Lang, MenuContent> = {
  de: {
    title: 'Beziehungs-Menü: Was gehört in eure Beziehung? | Roster',
    description:
      'Das Beziehungs-Menü aus der Beziehungsanarchie: 41 Punkte von Kuscheln bis Zusammenziehen ankreuzen, zu zweit vergleichen, als PDF sichern. Kostenlos, ohne Konto.',
    breadcrumb: 'Beziehungs-Menü',
    h1: 'Beziehungs-Menü',
    lede:
      'Statt Paket-Deal à la „Beziehung = Sex + Zusammenziehen + Hochzeit“ stellt ihr euch zusammen, was ihr wirklich wollt – Punkt für Punkt. Jede Person kreuzt für sich an, danach zeigt der Vergleich, wo ihr euch einig seid und worüber ihr reden solltet.',
    tool: {
      docTitle: 'Beziehungs-Menü',
      personA: 'Person A',
      personB: 'Person B',
      nameLabel: 'Name (optional)',
      namePlaceholder: 'z. B. Sam',
      tabCompare: 'Vergleich',
      yes: 'Ja',
      maybe: 'Vielleicht',
      no: 'Nein',
      progress: '{n} von {total} Punkten beantwortet – nichts davon ist Pflicht.',
      nextPerson: 'Weiter: {name} ist dran',
      toCompare: 'Zum Vergleich',
      customTitle: 'Eigene Punkte',
      customPlaceholder: 'z. B. Gemeinsam Sport machen',
      customAdd: 'Hinzufügen',
      customRemove: 'Punkt entfernen',
      compareIntro:
        'Hier steht nebeneinander, was ihr beide angekreuzt habt. Unterschiede sind kein schlechtes Zeichen – sie sind der Startpunkt für ein gutes Gespräch.',
      compareMatch: 'Da seid ihr euch einig',
      compareTalk: 'Darüber lohnt sich ein Gespräch',
      compareOpen: 'Nur eine Person hat geantwortet',
      compareEmpty: 'Für den Vergleich müssen beide Personen etwas angekreuzt haben.',
      print: 'Drucken / PDF',
      copy: 'Als Text kopieren',
      copied: 'Kopiert ✓',
      reset: 'Neu anfangen',
      resetConfirm: 'Alle Antworten löschen und neu anfangen?',
      unsavedWarning: 'Deine Antworten werden nicht gespeichert. Seite wirklich verlassen?',
      noscript:
        'Das Menü braucht JavaScript für Vergleich und Export. Die Liste unten kannst du trotzdem ausdrucken und auf Papier ausfüllen.',
      privacyNote:
        'Kein Konto, keine Cookies, kein Server: Deine Antworten bleiben in diesem Browser-Tab und werden nirgendwo gespeichert. Beim Schließen ist alles weg – sichere das Ergebnis vorher als PDF oder Text.',
    },
    stepsTitle: 'So funktioniert das Beziehungs-Menü',
    steps: [
      { title: 'Allein ankreuzen', text: 'Person A geht die Liste durch: Ja, Vielleicht oder Nein. Was nicht passt, bleibt einfach leer.' },
      { title: 'Weitergeben', text: 'Danach ist Person B dran – am besten, ohne vorher auf die Antworten der anderen Person zu schauen.' },
      { title: 'Vergleichen', text: 'Der Vergleich sortiert automatisch: Wo ihr euch einig seid, und wo eure Antworten auseinandergehen.' },
      { title: 'Reden und sichern', text: 'Sprecht über die Unterschiede. Das Ergebnis lässt sich drucken, als PDF speichern oder als Text kopieren.' },
    ],
    whyTitle: 'Warum ein Menü statt Rolltreppe?',
    whyIntro:
      'Viele Beziehungen folgen unausgesprochen einem festen Ablauf: Dating, Exklusivität, Zusammenziehen, Heiraten. Das Menü stellt jeden Baustein einzeln auf den Tisch.',
    why: [
      { name: 'Aus der Beziehungsanarchie', text: 'Die Idee stammt aus der Beziehungsanarchie: Keine Beziehung bekommt automatisch ein Paket an Rechten und Pflichten – alles wird einzeln vereinbart.' },
      { name: 'Für jede Beziehungsform', text: 'Auch monogame Paare, Freundschaften plus und Polycules nutzen das Menü, um Erwartungen sichtbar zu machen, bevor sie zu Enttäuschungen werden.' },
      { name: 'Kein Vertrag', text: 'Ein Menü ist eine Momentaufnahme. Antworten dürfen sich ändern – viele gehen die Liste alle paar Monate wieder durch.' },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      {
        q: 'Was ist ein Beziehungs-Menü?',
        a: 'Ein Beziehungs-Menü ist eine Liste mit Bausteinen, die eine Beziehung haben kann – zum Beispiel Kuscheln, Sex, gemeinsamer Urlaub, Zusammenwohnen oder Familie kennenlernen. Jede Person entscheidet pro Punkt, ob sie ihn möchte. Im Englischen heißt das Werkzeug oft „Relationship Anarchy Smorgasbord“.',
      },
      {
        q: 'Muss ich Beziehungsanarchist:in sein, um das Menü zu nutzen?',
        a: 'Nein. Das Menü kommt aus der Beziehungsanarchie, funktioniert aber für jede Beziehungsform – für Paare, die ihre Erwartungen abgleichen wollen, genauso wie für Freundschaften oder neue Dates.',
      },
      {
        q: 'Werden meine Antworten gespeichert oder übertragen?',
        a: 'Nein. Alles läuft ausschließlich in deinem Browser. Es gibt keinen Server, der die Antworten entgegennimmt, keine Cookies und keine Speicherung auf dem Gerät. Schließt du den Tab, sind die Antworten weg.',
      },
      {
        q: 'Was bedeuten Ja, Vielleicht und Nein?',
        a: '„Ja“ heißt: Das möchte ich in dieser Beziehung. „Vielleicht“ heißt: offen, kommt drauf an oder später. „Nein“ heißt: Das gehört für mich hier nicht dazu. Punkte, zu denen du nichts sagen willst, lässt du einfach leer.',
      },
      {
        q: 'Was machen wir mit den Unterschieden?',
        a: 'Darüber reden. Unterschiede sind normal und kein Zeichen, dass etwas nicht passt. Fangt mit den Punkten an, bei denen eine Person Ja und die andere Nein angekreuzt hat – dort hilft ein Gespräch am meisten.',
      },
      {
        q: 'Kann ich das Menü auch für mehr als zwei Personen nutzen?',
        a: 'Das Menü vergleicht immer zwei Personen – also eine Beziehung. In einem Polycule füllt ihr es einfach für jede Verbindung einzeln aus. Das passt auch zur Idee dahinter: Jede Beziehung darf anders aussehen.',
      },
    ],
    ctaEyebrow: 'Roster App',
    ctaTitle: 'Vereinbarungen im Blick behalten',
    ctaText:
      'In Roster hältst du für jede Beziehung fest, was ihr vereinbart habt – mit Check-ins, Erinnerungen und einem Überblick über dein ganzes Polycule.',
    ctaButton: 'Roster im App Store',
    relatedTitle: 'Weiterlesen',
  },

  en: {
    title: 'Relationship Smorgasbord: Build Your Relationship à la Carte | Roster',
    description:
      'The relationship anarchy smorgasbord as an interactive tool: tick 41 items from cuddling to moving in, compare as a pair, save as PDF. Free, no account.',
    breadcrumb: 'Relationship smorgasbord',
    h1: 'Relationship Smorgasbord',
    lede:
      'Instead of the package deal of “relationship = sex + moving in + marriage”, you pick what you actually want – item by item. Each person fills it in on their own, then the comparison shows where you agree and what to talk about.',
    tool: {
      docTitle: 'Relationship smorgasbord',
      personA: 'Person A',
      personB: 'Person B',
      nameLabel: 'Name (optional)',
      namePlaceholder: 'e.g. Sam',
      tabCompare: 'Compare',
      yes: 'Yes',
      maybe: 'Maybe',
      no: 'No',
      progress: '{n} of {total} items answered – none of them are required.',
      nextPerson: 'Next: {name}’s turn',
      toCompare: 'See the comparison',
      customTitle: 'Your own items',
      customPlaceholder: 'e.g. Working out together',
      customAdd: 'Add',
      customRemove: 'Remove item',
      compareIntro:
        'Here is what you both ticked, side by side. Differences aren’t a bad sign – they’re where a good conversation starts.',
      compareMatch: 'Where you agree',
      compareTalk: 'Worth talking about',
      compareOpen: 'Only one of you answered',
      compareEmpty: 'Both people need to tick something before you can compare.',
      print: 'Print / PDF',
      copy: 'Copy as text',
      copied: 'Copied ✓',
      reset: 'Start over',
      resetConfirm: 'Delete all answers and start over?',
      unsavedWarning: 'Your answers are not saved. Leave the page anyway?',
      noscript:
        'The comparison and export need JavaScript. You can still print the list below and fill it in on paper.',
      privacyNote:
        'No account, no cookies, no server: your answers stay in this browser tab and are never stored. Close it and they’re gone – save the result as a PDF or text first.',
    },
    stepsTitle: 'How the smorgasbord works',
    steps: [
      { title: 'Fill it in alone', text: 'Person A goes through the list: yes, maybe or no. Anything that doesn’t apply simply stays blank.' },
      { title: 'Hand it over', text: 'Then it’s person B’s turn – ideally without looking at the other person’s answers first.' },
      { title: 'Compare', text: 'The comparison sorts everything for you: where you agree, and where your answers differ.' },
      { title: 'Talk and save', text: 'Talk through the differences. Print the result, save it as a PDF or copy it as text.' },
    ],
    whyTitle: 'Why a menu instead of an escalator?',
    whyIntro:
      'Many relationships quietly follow a fixed script: dating, exclusivity, moving in, marriage. The smorgasbord puts every piece on the table separately.',
    why: [
      { name: 'Rooted in relationship anarchy', text: 'The idea comes from relationship anarchy: no relationship automatically gets a bundle of rights and duties – everything is agreed on its own terms.' },
      { name: 'For any relationship style', text: 'Monogamous couples, friends with benefits and whole polycules use it too, to surface expectations before they turn into disappointments.' },
      { name: 'Not a contract', text: 'A smorgasbord is a snapshot. Answers are allowed to change – many people revisit the list every few months.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'What is a relationship smorgasbord?',
        a: 'A relationship smorgasbord is a list of building blocks a relationship can include – cuddling, sex, vacations together, living together or meeting the family. Each person decides item by item whether they want it. It’s often called the relationship anarchy smorgasbord.',
      },
      {
        q: 'Do I have to be a relationship anarchist to use it?',
        a: 'No. The smorgasbord comes from relationship anarchy, but it works for any kind of relationship – for couples who want to align expectations just as much as for friendships or new dates.',
      },
      {
        q: 'Are my answers saved or sent anywhere?',
        a: 'No. Everything runs only in your browser. There is no server receiving your answers, no cookies and no storage on your device. Close the tab and your answers are gone.',
      },
      {
        q: 'What do yes, maybe and no mean?',
        a: '“Yes” means: I want this in this relationship. “Maybe” means: open, it depends, or later. “No” means: this isn’t part of it for me. Leave anything blank that you’d rather not answer.',
      },
      {
        q: 'What do we do with the differences?',
        a: 'Talk about them. Differences are normal and don’t mean something is wrong. Start with the items where one of you said yes and the other said no – that’s where a conversation helps most.',
      },
      {
        q: 'Can more than two people use it?',
        a: 'The tool always compares two people – one relationship. In a polycule, fill it in separately for each connection. That fits the idea behind it, too: every relationship is allowed to look different.',
      },
    ],
    ctaEyebrow: 'Roster app',
    ctaTitle: 'Keep track of your agreements',
    ctaText:
      'Roster lets you note what you’ve agreed for each relationship – with check-ins, reminders and an overview of your whole polycule.',
    ctaButton: 'Get Roster on the App Store',
    relatedTitle: 'Keep reading',
  },

  nl: {
    title: 'Relatie-menukaart: wat hoort er in jullie relatie? | Roster',
    description:
      'De relatie-menukaart uit de relatieanarchie: vink 41 punten aan, van knuffelen tot samenwonen, vergelijk met z’n tweeën en bewaar als pdf. Gratis, zonder account.',
    breadcrumb: 'Relatie-menukaart',
    h1: 'Relatie-menukaart',
    lede:
      'In plaats van het pakketje “relatie = seks + samenwonen + trouwen” stellen jullie zelf samen wat je echt wilt – punt voor punt. Ieder vult apart in, daarna laat de vergelijking zien waar jullie het eens zijn en waarover je moet praten.',
    tool: {
      docTitle: 'Relatie-menukaart',
      personA: 'Persoon A',
      personB: 'Persoon B',
      nameLabel: 'Naam (optioneel)',
      namePlaceholder: 'bijv. Sam',
      tabCompare: 'Vergelijken',
      yes: 'Ja',
      maybe: 'Misschien',
      no: 'Nee',
      progress: '{n} van {total} punten beantwoord – niets is verplicht.',
      nextPerson: 'Verder: {name} is aan de beurt',
      toCompare: 'Naar de vergelijking',
      customTitle: 'Eigen punten',
      customPlaceholder: 'bijv. Samen sporten',
      customAdd: 'Toevoegen',
      customRemove: 'Punt verwijderen',
      compareIntro:
        'Hier staat naast elkaar wat jullie allebei hebben aangevinkt. Verschillen zijn geen slecht teken – ze zijn het begin van een goed gesprek.',
      compareMatch: 'Hierover zijn jullie het eens',
      compareTalk: 'Hierover is een gesprek de moeite waard',
      compareOpen: 'Maar één persoon heeft geantwoord',
      compareEmpty: 'Voor de vergelijking moeten allebei iets hebben aangevinkt.',
      print: 'Afdrukken / pdf',
      copy: 'Als tekst kopiëren',
      copied: 'Gekopieerd ✓',
      reset: 'Opnieuw beginnen',
      resetConfirm: 'Alle antwoorden wissen en opnieuw beginnen?',
      unsavedWarning: 'Je antwoorden worden niet opgeslagen. Pagina toch verlaten?',
      noscript:
        'Voor de vergelijking en de export is JavaScript nodig. De lijst hieronder kun je wel afdrukken en op papier invullen.',
      privacyNote:
        'Geen account, geen cookies, geen server: je antwoorden blijven in dit browsertabblad en worden nergens opgeslagen. Sluit je het, dan is alles weg – bewaar het resultaat eerst als pdf of tekst.',
    },
    stepsTitle: 'Zo werkt de relatie-menukaart',
    steps: [
      { title: 'Alleen invullen', text: 'Persoon A loopt de lijst door: ja, misschien of nee. Wat niet van toepassing is, blijft gewoon leeg.' },
      { title: 'Doorgeven', text: 'Daarna is persoon B aan de beurt – liefst zonder eerst naar de antwoorden van de ander te kijken.' },
      { title: 'Vergelijken', text: 'De vergelijking sorteert automatisch: waar jullie het eens zijn en waar jullie antwoorden uiteenlopen.' },
      { title: 'Praten en bewaren', text: 'Bespreek de verschillen. Het resultaat kun je afdrukken, als pdf opslaan of als tekst kopiëren.' },
    ],
    whyTitle: 'Waarom een menukaart in plaats van een roltrap?',
    whyIntro:
      'Veel relaties volgen ongemerkt een vast script: daten, exclusiviteit, samenwonen, trouwen. De menukaart legt elk onderdeel apart op tafel.',
    why: [
      { name: 'Uit de relatieanarchie', text: 'Het idee komt uit de relatieanarchie: geen enkele relatie krijgt automatisch een pakket aan rechten en plichten – alles wordt los afgesproken.' },
      { name: 'Voor elke relatievorm', text: 'Ook monogame stellen, friends with benefits en polycules gebruiken de kaart om verwachtingen zichtbaar te maken voordat ze teleurstellingen worden.' },
      { name: 'Geen contract', text: 'Een menukaart is een momentopname. Antwoorden mogen veranderen – veel mensen nemen de lijst om de paar maanden opnieuw door.' },
    ],
    faqTitle: 'Veelgestelde vragen',
    faq: [
      {
        q: 'Wat is een relatie-menukaart?',
        a: 'Een relatie-menukaart is een lijst met bouwstenen die een relatie kan hebben – bijvoorbeeld knuffelen, seks, samen op vakantie, samenwonen of de familie ontmoeten. Ieder beslist per punt of hij of zij dat wil. In het Engels heet dit vaak de “relationship anarchy smorgasbord”.',
      },
      {
        q: 'Moet ik relatieanarchist zijn om de kaart te gebruiken?',
        a: 'Nee. De kaart komt uit de relatieanarchie, maar werkt voor elke relatievorm – voor stellen die hun verwachtingen willen afstemmen net zo goed als voor vriendschappen of nieuwe dates.',
      },
      {
        q: 'Worden mijn antwoorden opgeslagen of verstuurd?',
        a: 'Nee. Alles draait alleen in je browser. Er is geen server die je antwoorden ontvangt, geen cookies en geen opslag op je apparaat. Sluit je het tabblad, dan zijn je antwoorden weg.',
      },
      {
        q: 'Wat betekenen ja, misschien en nee?',
        a: '“Ja” betekent: dit wil ik in deze relatie. “Misschien” betekent: open, hangt ervan af of later. “Nee” betekent: dit hoort er voor mij niet bij. Punten waar je niets over wilt zeggen, laat je gewoon leeg.',
      },
      {
        q: 'Wat doen we met de verschillen?',
        a: 'Erover praten. Verschillen zijn normaal en betekenen niet dat er iets mis is. Begin met de punten waar de een ja en de ander nee heeft aangevinkt – daar helpt een gesprek het meest.',
      },
      {
        q: 'Kan ik de kaart met meer dan twee mensen gebruiken?',
        a: 'De kaart vergelijkt altijd twee mensen – één relatie. In een polycule vul je hem gewoon per verbinding apart in. Dat past ook bij het idee erachter: elke relatie mag er anders uitzien.',
      },
    ],
    ctaEyebrow: 'Roster-app',
    ctaTitle: 'Houd je afspraken in beeld',
    ctaText:
      'In Roster leg je per relatie vast wat jullie hebben afgesproken – met check-ins, herinneringen en een overzicht van je hele polycule.',
    ctaButton: 'Roster in de App Store',
    relatedTitle: 'Verder lezen',
  },

  es: {
    title: 'Menú de relaciones: ¿qué queréis en vuestra relación? | Roster',
    description:
      'El menú de relaciones de la anarquía relacional: marca 41 puntos, desde acurrucarse hasta vivir juntos, compara en pareja y guárdalo en PDF. Gratis y sin cuenta.',
    breadcrumb: 'Menú de relaciones',
    h1: 'Menú de relaciones',
    lede:
      'En lugar del paquete cerrado de “relación = sexo + vivir juntos + boda”, elegís lo que de verdad queréis, punto por punto. Cada persona lo rellena por separado y después la comparación muestra en qué coincidís y de qué conviene hablar.',
    tool: {
      docTitle: 'Menú de relaciones',
      personA: 'Persona A',
      personB: 'Persona B',
      nameLabel: 'Nombre (opcional)',
      namePlaceholder: 'p. ej. Sam',
      tabCompare: 'Comparar',
      yes: 'Sí',
      maybe: 'Quizá',
      no: 'No',
      progress: '{n} de {total} puntos respondidos: ninguno es obligatorio.',
      nextPerson: 'Siguiente: le toca a {name}',
      toCompare: 'Ver la comparación',
      customTitle: 'Tus propios puntos',
      customPlaceholder: 'p. ej. Hacer deporte juntos',
      customAdd: 'Añadir',
      customRemove: 'Quitar punto',
      compareIntro:
        'Aquí tenéis, uno al lado del otro, lo que habéis marcado. Las diferencias no son mala señal: son el punto de partida de una buena conversación.',
      compareMatch: 'En esto coincidís',
      compareTalk: 'Vale la pena hablarlo',
      compareOpen: 'Solo una persona ha respondido',
      compareEmpty: 'Para comparar, las dos personas tienen que haber marcado algo.',
      print: 'Imprimir / PDF',
      copy: 'Copiar como texto',
      copied: 'Copiado ✓',
      reset: 'Empezar de nuevo',
      resetConfirm: '¿Borrar todas las respuestas y empezar de nuevo?',
      unsavedWarning: 'Tus respuestas no se guardan. ¿Salir de la página igualmente?',
      noscript:
        'La comparación y la exportación necesitan JavaScript. Aun así puedes imprimir la lista de abajo y rellenarla en papel.',
      privacyNote:
        'Sin cuenta, sin cookies, sin servidor: tus respuestas se quedan en esta pestaña del navegador y no se guardan en ningún sitio. Al cerrarla desaparecen; guarda antes el resultado en PDF o como texto.',
    },
    stepsTitle: 'Cómo funciona el menú de relaciones',
    steps: [
      { title: 'Rellenarlo a solas', text: 'La persona A recorre la lista: sí, quizá o no. Lo que no encaje se queda en blanco.' },
      { title: 'Pasarlo', text: 'Después le toca a la persona B, a ser posible sin mirar antes las respuestas de la otra.' },
      { title: 'Comparar', text: 'La comparación lo ordena todo: en qué coincidís y en qué se separan vuestras respuestas.' },
      { title: 'Hablar y guardar', text: 'Hablad de las diferencias. Podéis imprimir el resultado, guardarlo en PDF o copiarlo como texto.' },
    ],
    whyTitle: '¿Por qué un menú y no una escalera mecánica?',
    whyIntro:
      'Muchas relaciones siguen sin decirlo un guion fijo: citas, exclusividad, vivir juntos, casarse. El menú pone cada pieza sobre la mesa por separado.',
    why: [
      { name: 'Nace de la anarquía relacional', text: 'La idea viene de la anarquía relacional: ninguna relación recibe automáticamente un paquete de derechos y obligaciones; todo se acuerda por separado.' },
      { name: 'Para cualquier tipo de relación', text: 'También parejas monógamas, amistades con derecho y polycules lo usan para hacer visibles las expectativas antes de que se conviertan en decepciones.' },
      { name: 'No es un contrato', text: 'Un menú es una foto del momento. Las respuestas pueden cambiar; mucha gente repasa la lista cada pocos meses.' },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Qué es un menú de relaciones?',
        a: 'Un menú de relaciones es una lista de piezas que puede tener una relación: acurrucarse, sexo, vacaciones juntos, vivir juntos o conocer a la familia. Cada persona decide punto por punto si lo quiere. En inglés se le suele llamar “relationship anarchy smorgasbord”.',
      },
      {
        q: '¿Tengo que ser anarquista relacional para usarlo?',
        a: 'No. El menú viene de la anarquía relacional, pero sirve para cualquier tipo de relación: para parejas que quieren alinear expectativas igual que para amistades o citas nuevas.',
      },
      {
        q: '¿Se guardan o se envían mis respuestas?',
        a: 'No. Todo funciona solo en tu navegador. No hay ningún servidor que reciba tus respuestas, ni cookies, ni nada guardado en tu dispositivo. Si cierras la pestaña, las respuestas desaparecen.',
      },
      {
        q: '¿Qué significan sí, quizá y no?',
        a: '“Sí” significa: quiero esto en esta relación. “Quizá” significa: abierto, depende o más adelante. “No” significa: para mí esto no forma parte. Lo que prefieras no responder, déjalo en blanco.',
      },
      {
        q: '¿Qué hacemos con las diferencias?',
        a: 'Hablarlas. Las diferencias son normales y no significan que algo vaya mal. Empezad por los puntos en los que una persona marcó sí y la otra no: ahí es donde más ayuda una conversación.',
      },
      {
        q: '¿Se puede usar con más de dos personas?',
        a: 'El menú compara siempre a dos personas, es decir, una relación. En un polycule lo rellenáis por separado para cada vínculo. Eso encaja con la idea de fondo: cada relación puede ser distinta.',
      },
    ],
    ctaEyebrow: 'App Roster',
    ctaTitle: 'Ten tus acuerdos a la vista',
    ctaText:
      'En Roster anotas para cada relación lo que habéis acordado, con check-ins, recordatorios y una vista de todo tu polycule.',
    ctaButton: 'Roster en el App Store',
    relatedTitle: 'Sigue leyendo',
  },

  da: {
    title: 'Forholdsmenu: Hvad skal jeres forhold indeholde? | Roster',
    description:
      'Forholdsmenuen fra relationsanarki: sæt kryds ved 41 punkter fra kæl til at flytte sammen, sammenlign to og to, og gem som PDF. Gratis og uden konto.',
    breadcrumb: 'Forholdsmenu',
    h1: 'Forholdsmenu',
    lede:
      'I stedet for pakkeløsningen “forhold = sex + flytte sammen + bryllup” sammensætter I selv, hvad I faktisk vil – punkt for punkt. Hver person udfylder for sig, og bagefter viser sammenligningen, hvor I er enige, og hvad I bør tale om.',
    tool: {
      docTitle: 'Forholdsmenu',
      personA: 'Person A',
      personB: 'Person B',
      nameLabel: 'Navn (valgfrit)',
      namePlaceholder: 'fx Sam',
      tabCompare: 'Sammenlign',
      yes: 'Ja',
      maybe: 'Måske',
      no: 'Nej',
      progress: '{n} af {total} punkter besvaret – intet er obligatorisk.',
      nextPerson: 'Videre: nu er det {name}s tur',
      toCompare: 'Se sammenligningen',
      customTitle: 'Egne punkter',
      customPlaceholder: 'fx Træne sammen',
      customAdd: 'Tilføj',
      customRemove: 'Fjern punkt',
      compareIntro:
        'Her står det, I begge har krydset af, side om side. Forskelle er ikke et dårligt tegn – de er starten på en god samtale.',
      compareMatch: 'Her er I enige',
      compareTalk: 'Det er værd at tale om',
      compareOpen: 'Kun én af jer har svaret',
      compareEmpty: 'For at sammenligne skal begge have krydset noget af.',
      print: 'Udskriv / PDF',
      copy: 'Kopiér som tekst',
      copied: 'Kopieret ✓',
      reset: 'Start forfra',
      resetConfirm: 'Slet alle svar og start forfra?',
      unsavedWarning: 'Dine svar bliver ikke gemt. Vil du forlade siden alligevel?',
      noscript:
        'Sammenligning og eksport kræver JavaScript. Du kan stadig udskrive listen herunder og udfylde den på papir.',
      privacyNote:
        'Ingen konto, ingen cookies, ingen server: Dine svar bliver i denne browserfane og gemmes ingen steder. Lukker du den, er alt væk – gem resultatet som PDF eller tekst først.',
    },
    stepsTitle: 'Sådan fungerer forholdsmenuen',
    steps: [
      { title: 'Udfyld alene', text: 'Person A går listen igennem: ja, måske eller nej. Det, der ikke passer, lader man bare stå tomt.' },
      { title: 'Giv den videre', text: 'Derefter er det person B’s tur – helst uden at kigge på den andens svar først.' },
      { title: 'Sammenlign', text: 'Sammenligningen sorterer automatisk: hvor I er enige, og hvor jeres svar går i forskellige retninger.' },
      { title: 'Tal sammen og gem', text: 'Tal om forskellene. Resultatet kan udskrives, gemmes som PDF eller kopieres som tekst.' },
    ],
    whyTitle: 'Hvorfor en menu i stedet for en rulletrappe?',
    whyIntro:
      'Mange forhold følger uudtalt et fast forløb: dating, eksklusivitet, flytte sammen, gifte sig. Menuen lægger hver byggesten på bordet for sig.',
    why: [
      { name: 'Fra relationsanarki', text: 'Idéen kommer fra relationsanarki: Intet forhold får automatisk en pakke af rettigheder og pligter – alt aftales for sig.' },
      { name: 'Til alle forholdsformer', text: 'Også monogame par, venner med fordele og polycules bruger menuen til at gøre forventninger synlige, før de bliver til skuffelser.' },
      { name: 'Ikke en kontrakt', text: 'En menu er et øjebliksbillede. Svarene må gerne ændre sig – mange gennemgår listen igen med nogle måneders mellemrum.' },
    ],
    faqTitle: 'Ofte stillede spørgsmål',
    faq: [
      {
        q: 'Hvad er en forholdsmenu?',
        a: 'En forholdsmenu er en liste over byggesten, et forhold kan indeholde – fx kæl, sex, ferie sammen, at bo sammen eller at møde familien. Hver person beslutter punkt for punkt, om de vil have det. På engelsk kaldes værktøjet ofte “relationship anarchy smorgasbord”.',
      },
      {
        q: 'Skal jeg være relationsanarkist for at bruge menuen?',
        a: 'Nej. Menuen stammer fra relationsanarki, men fungerer til alle slags forhold – til par, der vil afstemme forventninger, lige så vel som til venskaber eller nye dates.',
      },
      {
        q: 'Bliver mine svar gemt eller sendt videre?',
        a: 'Nej. Alt kører udelukkende i din browser. Der er ingen server, der modtager svarene, ingen cookies og intet gemt på din enhed. Lukker du fanen, er svarene væk.',
      },
      {
        q: 'Hvad betyder ja, måske og nej?',
        a: '“Ja” betyder: Det vil jeg have i det her forhold. “Måske” betyder: åben, det kommer an på det, eller senere. “Nej” betyder: Det hører ikke med for mig. Punkter, du ikke vil svare på, lader du bare stå tomme.',
      },
      {
        q: 'Hvad gør vi med forskellene?',
        a: 'Taler om dem. Forskelle er helt normale og betyder ikke, at noget er galt. Begynd med de punkter, hvor den ene har sagt ja og den anden nej – der hjælper en samtale mest.',
      },
      {
        q: 'Kan menuen bruges af mere end to personer?',
        a: 'Menuen sammenligner altid to personer – altså ét forhold. I en polycule udfylder I den bare for hver forbindelse for sig. Det passer også til tanken bag: Hvert forhold må se forskelligt ud.',
      },
    ],
    ctaEyebrow: 'Roster-appen',
    ctaTitle: 'Hold styr på jeres aftaler',
    ctaText:
      'I Roster noterer du for hvert forhold, hvad I har aftalt – med check-ins, påmindelser og et overblik over hele din polycule.',
    ctaButton: 'Roster i App Store',
    relatedTitle: 'Læs videre',
  },

  sv: {
    title: 'Relationsmeny: Vad ska ingå i er relation? | Roster',
    description:
      'Relationsmenyn från relationsanarkin: kryssa i 41 punkter från gos till att flytta ihop, jämför två och två och spara som PDF. Gratis och utan konto.',
    breadcrumb: 'Relationsmeny',
    h1: 'Relationsmeny',
    lede:
      'I stället för paketlösningen ”relation = sex + flytta ihop + bröllop” väljer ni själva vad ni faktiskt vill ha – punkt för punkt. Var och en fyller i för sig, sedan visar jämförelsen var ni är överens och vad ni behöver prata om.',
    tool: {
      docTitle: 'Relationsmeny',
      personA: 'Person A',
      personB: 'Person B',
      nameLabel: 'Namn (valfritt)',
      namePlaceholder: 't.ex. Sam',
      tabCompare: 'Jämför',
      yes: 'Ja',
      maybe: 'Kanske',
      no: 'Nej',
      progress: '{n} av {total} punkter besvarade – inget är obligatoriskt.',
      nextPerson: 'Vidare: nu är det {name}s tur',
      toCompare: 'Till jämförelsen',
      customTitle: 'Egna punkter',
      customPlaceholder: 't.ex. Träna tillsammans',
      customAdd: 'Lägg till',
      customRemove: 'Ta bort punkt',
      compareIntro:
        'Här står det ni båda har kryssat i bredvid varandra. Skillnader är inget dåligt tecken – de är början på ett bra samtal.',
      compareMatch: 'Här är ni överens',
      compareTalk: 'Värt att prata om',
      compareOpen: 'Bara en av er har svarat',
      compareEmpty: 'För att jämföra måste båda ha kryssat i något.',
      print: 'Skriv ut / PDF',
      copy: 'Kopiera som text',
      copied: 'Kopierat ✓',
      reset: 'Börja om',
      resetConfirm: 'Radera alla svar och börja om?',
      unsavedWarning: 'Dina svar sparas inte. Vill du ändå lämna sidan?',
      noscript:
        'Jämförelsen och exporten kräver JavaScript. Du kan ändå skriva ut listan nedan och fylla i den på papper.',
      privacyNote:
        'Inget konto, inga cookies, ingen server: dina svar stannar i den här webbläsarfliken och sparas ingenstans. Stänger du den är allt borta – spara resultatet som PDF eller text först.',
    },
    stepsTitle: 'Så fungerar relationsmenyn',
    steps: [
      { title: 'Fyll i ensam', text: 'Person A går igenom listan: ja, kanske eller nej. Det som inte passar lämnar man bara tomt.' },
      { title: 'Lämna över', text: 'Sedan är det person B:s tur – helst utan att först titta på den andras svar.' },
      { title: 'Jämför', text: 'Jämförelsen sorterar automatiskt: var ni är överens och var era svar skiljer sig åt.' },
      { title: 'Prata och spara', text: 'Prata om skillnaderna. Resultatet kan skrivas ut, sparas som PDF eller kopieras som text.' },
    ],
    whyTitle: 'Varför en meny i stället för en rulltrappa?',
    whyIntro:
      'Många relationer följer outtalat ett fast manus: dejta, exklusivitet, flytta ihop, gifta sig. Menyn lägger varje del på bordet för sig.',
    why: [
      { name: 'Från relationsanarkin', text: 'Idén kommer från relationsanarkin: ingen relation får automatiskt ett paket av rättigheter och skyldigheter – allt bestäms var för sig.' },
      { name: 'För alla relationsformer', text: 'Även monogama par, knullkompisar och polycules använder menyn för att synliggöra förväntningar innan de blir besvikelser.' },
      { name: 'Inget kontrakt', text: 'En meny är en ögonblicksbild. Svaren får ändras – många går igenom listan igen med några månaders mellanrum.' },
    ],
    faqTitle: 'Vanliga frågor',
    faq: [
      {
        q: 'Vad är en relationsmeny?',
        a: 'En relationsmeny är en lista med byggstenar som en relation kan innehålla – till exempel gos, sex, semester tillsammans, att bo ihop eller att träffa familjen. Var och en bestämmer punkt för punkt om de vill ha det. På engelska kallas verktyget ofta ”relationship anarchy smorgasbord” – ett lånord från svenskans smörgåsbord.',
      },
      {
        q: 'Måste jag vara relationsanarkist för att använda menyn?',
        a: 'Nej. Menyn kommer från relationsanarkin men fungerar för alla sorters relationer – för par som vill stämma av förväntningar lika väl som för vänskaper eller nya dejter.',
      },
      {
        q: 'Sparas eller skickas mina svar någonstans?',
        a: 'Nej. Allt körs enbart i din webbläsare. Det finns ingen server som tar emot svaren, inga cookies och inget sparas på din enhet. Stänger du fliken är svaren borta.',
      },
      {
        q: 'Vad betyder ja, kanske och nej?',
        a: '”Ja” betyder: det vill jag ha i den här relationen. ”Kanske” betyder: öppen, det beror på eller senare. ”Nej” betyder: det hör inte till för mig. Punkter du inte vill svara på lämnar du tomma.',
      },
      {
        q: 'Vad gör vi med skillnaderna?',
        a: 'Pratar om dem. Skillnader är normala och betyder inte att något är fel. Börja med punkterna där den ena svarade ja och den andra nej – där hjälper ett samtal mest.',
      },
      {
        q: 'Kan fler än två personer använda menyn?',
        a: 'Menyn jämför alltid två personer – alltså en relation. I en polycule fyller ni i den för varje relation för sig. Det passar också idén bakom: varje relation får se olika ut.',
      },
    ],
    ctaEyebrow: 'Roster-appen',
    ctaTitle: 'Håll koll på era överenskommelser',
    ctaText:
      'I Roster antecknar du för varje relation vad ni har kommit överens om – med avstämningar, påminnelser och en överblick över hela din polycule.',
    ctaButton: 'Roster i App Store',
    relatedTitle: 'Läs vidare',
  },

  pt: {
    title: 'Menu de relacionamentos: o que entra na relação de vocês? | Roster',
    description:
      'O menu de relacionamentos da anarquia relacional: marque 41 itens, de chamego a morar juntos, compare a dois e salve em PDF. Grátis e sem conta.',
    breadcrumb: 'Menu de relacionamentos',
    h1: 'Menu de relacionamentos',
    lede:
      'Em vez do pacote fechado “relacionamento = sexo + morar juntos + casamento”, vocês escolhem o que realmente querem, item por item. Cada pessoa preenche sozinha e depois a comparação mostra onde vocês concordam e sobre o que vale conversar.',
    tool: {
      docTitle: 'Menu de relacionamentos',
      personA: 'Pessoa A',
      personB: 'Pessoa B',
      nameLabel: 'Nome (opcional)',
      namePlaceholder: 'ex.: Sam',
      tabCompare: 'Comparar',
      yes: 'Sim',
      maybe: 'Talvez',
      no: 'Não',
      progress: '{n} de {total} itens respondidos – nenhum é obrigatório.',
      nextPerson: 'Próximo: vez de {name}',
      toCompare: 'Ver a comparação',
      customTitle: 'Seus próprios itens',
      customPlaceholder: 'ex.: Treinar juntos',
      customAdd: 'Adicionar',
      customRemove: 'Remover item',
      compareIntro:
        'Aqui está, lado a lado, o que vocês dois marcaram. Diferenças não são um mau sinal – são o ponto de partida de uma boa conversa.',
      compareMatch: 'Aqui vocês concordam',
      compareTalk: 'Vale a pena conversar',
      compareOpen: 'Só uma pessoa respondeu',
      compareEmpty: 'Para comparar, as duas pessoas precisam ter marcado algo.',
      print: 'Imprimir / PDF',
      copy: 'Copiar como texto',
      copied: 'Copiado ✓',
      reset: 'Recomeçar',
      resetConfirm: 'Apagar todas as respostas e recomeçar?',
      unsavedWarning: 'Suas respostas não são salvas. Sair da página mesmo assim?',
      noscript:
        'A comparação e a exportação precisam de JavaScript. Mesmo assim, você pode imprimir a lista abaixo e preencher no papel.',
      privacyNote:
        'Sem conta, sem cookies, sem servidor: suas respostas ficam nesta aba do navegador e não são salvas em lugar nenhum. Ao fechar, tudo some – salve o resultado em PDF ou como texto antes.',
    },
    stepsTitle: 'Como funciona o menu de relacionamentos',
    steps: [
      { title: 'Preencher sozinho', text: 'A pessoa A percorre a lista: sim, talvez ou não. O que não se aplica fica em branco.' },
      { title: 'Passar adiante', text: 'Depois é a vez da pessoa B – de preferência sem olhar antes as respostas da outra.' },
      { title: 'Comparar', text: 'A comparação organiza tudo: onde vocês concordam e onde as respostas são diferentes.' },
      { title: 'Conversar e salvar', text: 'Conversem sobre as diferenças. O resultado pode ser impresso, salvo em PDF ou copiado como texto.' },
    ],
    whyTitle: 'Por que um menu e não uma escada rolante?',
    whyIntro:
      'Muitos relacionamentos seguem, sem dizer, um roteiro fixo: ficar, namorar, morar juntos, casar. O menu coloca cada peça na mesa separadamente.',
    why: [
      { name: 'Vem da anarquia relacional', text: 'A ideia vem da anarquia relacional: nenhum relacionamento recebe automaticamente um pacote de direitos e deveres – tudo é combinado separadamente.' },
      { name: 'Para qualquer tipo de relação', text: 'Casais monogâmicos, amizades coloridas e polycules também usam o menu para deixar as expectativas claras antes que virem decepções.' },
      { name: 'Não é um contrato', text: 'Um menu é um retrato do momento. As respostas podem mudar – muita gente revisa a lista a cada poucos meses.' },
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        q: 'O que é um menu de relacionamentos?',
        a: 'Um menu de relacionamentos é uma lista de peças que um relacionamento pode ter – chamego, sexo, viajar juntos, morar juntos ou conhecer a família. Cada pessoa decide item por item se quer aquilo. Em inglês, a ferramenta costuma se chamar “relationship anarchy smorgasbord”.',
      },
      {
        q: 'Preciso ser anarquista relacional para usar o menu?',
        a: 'Não. O menu vem da anarquia relacional, mas funciona para qualquer tipo de relação – tanto para casais que querem alinhar expectativas quanto para amizades ou novos encontros.',
      },
      {
        q: 'Minhas respostas são salvas ou enviadas?',
        a: 'Não. Tudo roda apenas no seu navegador. Não existe servidor recebendo as respostas, nem cookies, nem nada salvo no seu aparelho. Fechou a aba, as respostas somem.',
      },
      {
        q: 'O que significam sim, talvez e não?',
        a: '“Sim” significa: quero isso neste relacionamento. “Talvez” significa: em aberto, depende ou mais para frente. “Não” significa: para mim, isso não faz parte. O que você preferir não responder, deixe em branco.',
      },
      {
        q: 'O que fazemos com as diferenças?',
        a: 'Conversam sobre elas. Diferenças são normais e não significam que algo está errado. Comecem pelos itens em que uma pessoa marcou sim e a outra não – é aí que uma conversa mais ajuda.',
      },
      {
        q: 'Dá para usar com mais de duas pessoas?',
        a: 'O menu sempre compara duas pessoas – ou seja, uma relação. Em um polycule, vocês preenchem separadamente para cada vínculo. Isso combina com a ideia por trás: cada relação pode ser diferente.',
      },
    ],
    ctaEyebrow: 'App Roster',
    ctaTitle: 'Acompanhe seus acordos',
    ctaText:
      'No Roster você registra, para cada relacionamento, o que vocês combinaram – com check-ins, lembretes e uma visão de todo o seu polycule.',
    ctaButton: 'Roster na App Store',
    relatedTitle: 'Continue lendo',
  },
};
