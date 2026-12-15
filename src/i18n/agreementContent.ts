import type { Lang } from './ui';
import type { AgreementStrings } from '../components/AgreementBuilder.astro';

/**
 * Seitentexte des Vereinbarungs-Generators – alle 7 Sprachen an einem Ort
 * (gleiches Muster wie menuContent.ts). Die Bausteine liegen in
 * agreementItems.ts.
 */
export interface AgreementContent {
  title: string;
  description: string;
  breadcrumb: string;
  h1: string;
  lede: string;
  tool: AgreementStrings;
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

/** Artikel fuer "Weiterlesen", per translationKey. */
export const AGREEMENT_RELATED_KEYS = [
  'polyamory-rules-agreements',
  'safer-sex-polyamory',
  'veto-power-polyamory',
];

export const AGREEMENT_CONTENT: Record<Lang, AgreementContent> = {
  de: {
    title: 'Polyamorie-Vereinbarung: Vorlage zum Ausfüllen | Roster',
    description:
      'Beziehungsvereinbarung für Polyamorie und offene Beziehungen: Bausteine ankreuzen, eigene ergänzen, als PDF sichern. Kostenlos und ohne Konto.',
    breadcrumb: 'Vereinbarungs-Generator',
    h1: 'Polyamorie-Vereinbarung erstellen',
    lede:
      'Von Safer Sex bis Übernachtungen: Kreuzt an, was für euch passt, ergänzt eigene Punkte und sichert eure Vereinbarung als PDF. Für Polyamorie, offene Beziehungen und alles dazwischen.',
    tool: {
      docTitle: 'Unsere Vereinbarung',
      namesLabel: 'Für wen? (optional)',
      namesPlaceholder: 'z. B. Alex & Sam',
      reviewLabel: 'Wann schaut ihr wieder drauf?',
      reviewOptions: ['Ohne Termin', 'In 1 Monat', 'In 3 Monaten', 'In 6 Monaten', 'In 1 Jahr'],
      ownLabel: 'Eigene Formulierung',
      ownPlaceholder: 'Ein Punkt pro Zeile',
      previewTitle: 'Eure Vereinbarung',
      previewEmpty: 'Kreuzt einen Baustein an oder schreibt einen eigenen – hier entsteht dann eure Vereinbarung.',
      asOf: 'Stand: {date}',
      reviewOn: 'Wir sprechen wieder darüber: {date}',
      print: 'Drucken / PDF',
      copy: 'Als Text kopieren',
      copied: 'Kopiert ✓',
      reset: 'Neu anfangen',
      resetConfirm: 'Alle Angaben löschen und neu anfangen?',
      noscript: 'Vorschau und Export brauchen JavaScript. Die Bausteine könnt ihr trotzdem lesen und als Anregung nutzen.',
      privacyNote:
        'Kein Konto, keine Cookies, kein Server: Eure Angaben bleiben in diesem Browser-Tab und werden nirgendwo gespeichert. Sichert das Ergebnis, bevor ihr den Tab schließt.',
    },
    stepsTitle: 'So entsteht eure Vereinbarung',
    steps: [
      { title: 'Gemeinsam durchgehen', text: 'Geht die Themen zusammen durch. Was für euch keine Rolle spielt, lasst ihr einfach weg.' },
      { title: 'Ankreuzen und ergänzen', text: 'Wählt passende Bausteine oder schreibt in eigenen Worten, was euch wichtig ist.' },
      { title: 'Termin setzen', text: 'Legt fest, wann ihr wieder darüber sprecht. Das Datum steht dann mit im Dokument.' },
      { title: 'Sichern', text: 'Druckt die Vereinbarung, speichert sie als PDF oder kopiert sie als Text.' },
    ],
    whyTitle: 'Was eine gute Vereinbarung ausmacht',
    whyIntro: 'Was nur im Kopf existiert, erinnert jede Person ein bisschen anders. Aufschreiben hilft – wenn drei Dinge stimmen.',
    why: [
      { name: 'Gemeinsam statt einseitig', text: 'Eine Vereinbarung handeln alle aus, die sie betrifft. Regeln, die eine Person der anderen vorgibt, halten selten lange.' },
      { name: 'Handeln statt Gefühle', text: '„Wir geben vorher Bescheid“ lässt sich einhalten. „Du darfst dich nicht verlieben“ nicht – Gefühle lassen sich nicht verabreden.' },
      { name: 'Änderbar statt endgültig', text: 'Beziehungen verändern sich. Ein fester Termin zum Draufschauen nimmt den Druck, alles sofort perfekt zu regeln.' },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      { q: 'Was gehört in eine Polyamorie-Vereinbarung?', a: 'Typische Themen sind Safer Sex und STI-Tests, der Umgang mit neuen Dates, Zeitplanung, Übernachtungen, Privatsphäre, Kontakt zu Metamours und der Umgang mit Eifersucht. Wichtig ist nur, was bei euch tatsächlich vorkommt – eine kurze Vereinbarung ist oft die bessere.' },
      { q: 'Ist die Vereinbarung rechtlich bindend?', a: 'Nein, dafür ist sie nicht gedacht. Sie ist eine Gesprächshilfe und Gedächtnisstütze. Für Fragen zu Wohnung, Geld, Erbe oder Kindern solltet ihr euch rechtlich beraten lassen.' },
      { q: 'Was ist der Unterschied zwischen Regeln und Vereinbarungen?', a: 'Eine Regel gibt meist eine Person oder ein Paar vor. Eine Vereinbarung handeln alle gemeinsam aus, die sie betrifft, und sie lässt sich jederzeit neu besprechen.' },
      { q: 'Funktioniert die Vorlage auch für offene Beziehungen?', a: 'Ja. Die Bausteine passen für Polyamorie, offene Beziehungen und andere Formen einvernehmlicher Nicht-Monogamie. Themen, die euch nicht betreffen, lasst ihr leer – sie tauchen dann nicht im Dokument auf.' },
      { q: 'Werden unsere Angaben gespeichert?', a: 'Nein. Alles läuft nur in eurem Browser, ohne Server, Cookies oder Speicherung auf dem Gerät. Schließt ihr den Tab, ist alles weg – sichert die Vereinbarung also vorher.' },
    ],
    ctaEyebrow: 'Roster App',
    ctaTitle: 'Damit die Vereinbarung nicht in der Schublade landet',
    ctaText: 'In Roster hältst du Notizen zu jeder Verbindung fest und findest Gesprächsvorlagen für Grenzen, Vereinbarungen und STI-Status. Alles lokal auf deinem iPhone.',
    ctaButton: 'Roster im App Store',
    relatedTitle: 'Weitermachen',
  },

  en: {
    title: 'Polyamory Agreement Template: Free & Fillable | Roster',
    description:
      'Free polyamory agreement template for open and poly relationships: tick ready-made clauses, add your own, save as PDF. No account, nothing stored.',
    breadcrumb: 'Polyamory agreement template',
    h1: 'Polyamory Agreement Template',
    lede:
      'From safer sex to overnights: tick what fits, add your own points and save your agreement as a PDF. For polyamory, open relationships and everything in between.',
    tool: {
      docTitle: 'Our agreement',
      namesLabel: 'Who is it for? (optional)',
      namesPlaceholder: 'e.g. Alex & Sam',
      reviewLabel: 'When will you revisit it?',
      reviewOptions: ['No date', 'In 1 month', 'In 3 months', 'In 6 months', 'In 1 year'],
      ownLabel: 'In your own words',
      ownPlaceholder: 'One point per line',
      previewTitle: 'Your agreement',
      previewEmpty: 'Tick a point or write your own – your agreement will appear here.',
      asOf: 'As of {date}',
      reviewOn: 'We’ll talk about this again on {date}',
      print: 'Print / PDF',
      copy: 'Copy as text',
      copied: 'Copied ✓',
      reset: 'Start over',
      resetConfirm: 'Delete everything and start over?',
      noscript: 'The preview and export need JavaScript. You can still read the points below and use them as inspiration.',
      privacyNote:
        'No account, no cookies, no server: what you enter stays in this browser tab and is never stored. Save the result before you close the tab.',
    },
    stepsTitle: 'How to write your agreement',
    steps: [
      { title: 'Go through it together', text: 'Work through the topics side by side. Skip whatever doesn’t apply to you.' },
      { title: 'Tick and add', text: 'Pick the points that fit, or write what matters to you in your own words.' },
      { title: 'Set a date', text: 'Decide when you’ll talk about it again. The date goes into the document.' },
      { title: 'Save it', text: 'Print your agreement, save it as a PDF or copy it as text.' },
    ],
    whyTitle: 'What makes a good agreement',
    whyIntro: 'If it only lives in your heads, everyone remembers it slightly differently. Writing it down helps – as long as three things are true.',
    why: [
      { name: 'Mutual, not one-sided', text: 'An agreement is negotiated by everyone it affects. Rules that one person sets for another rarely last.' },
      { name: 'About actions, not feelings', text: '“We let each other know beforehand” is something you can keep. “You can’t fall in love” isn’t – feelings can’t be agreed on.' },
      { name: 'Open to change', text: 'Relationships evolve. A fixed date to look at it again takes away the pressure to get everything right the first time.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'What should a polyamory agreement include?', a: 'Common topics are safer sex and STI testing, how you handle new dates, scheduling, overnights, privacy, contact with metamours and dealing with jealousy. Only include what actually comes up for you – a short agreement is often the better one.' },
      { q: 'Is a polyamory agreement legally binding?', a: 'This one isn’t meant to be. It’s a conversation aid and a memory aid. For questions about housing, money, inheritance or children, get legal advice.' },
      { q: 'What is the difference between rules and agreements?', a: 'A rule is usually set by one person or a couple. An agreement is negotiated by everyone it affects, and it can be revisited at any time.' },
      { q: 'Does the template work for open relationships too?', a: 'Yes. The points work for polyamory, open relationships and other forms of ethical non-monogamy. Leave out topics that don’t apply – they won’t show up in your document.' },
      { q: 'Is what we enter stored anywhere?', a: 'No. Everything runs in your browser only, with no server, no cookies and nothing saved on your device. Once you close the tab it’s gone, so save your agreement first.' },
    ],
    ctaEyebrow: 'Roster app',
    ctaTitle: 'Don’t let it end up in a drawer',
    ctaText: 'Roster lets you keep notes on every connection and gives you conversation templates for boundaries, agreements and STI status. All stored locally on your iPhone.',
    ctaButton: 'Get Roster on the App Store',
    relatedTitle: 'Where to go next',
  },

  nl: {
    title: 'Polyamorie-afspraken: gratis invultemplate | Roster',
    description:
      'Relatieafspraken voor polyamorie en open relaties: vink punten aan, voeg eigen afspraken toe en bewaar alles als pdf. Gratis en zonder account.',
    breadcrumb: 'Afspraken-template',
    h1: 'Polyamorie-afspraken vastleggen',
    lede:
      'Van veilige seks tot overnachten: vink aan wat bij jullie past, voeg eigen punten toe en bewaar jullie afspraken als pdf. Voor polyamorie, open relaties en alles ertussenin.',
    tool: {
      docTitle: 'Onze afspraken',
      namesLabel: 'Voor wie? (optioneel)',
      namesPlaceholder: 'bijv. Alex & Sam',
      reviewLabel: 'Wanneer kijken jullie er weer naar?',
      reviewOptions: ['Geen datum', 'Over 1 maand', 'Over 3 maanden', 'Over 6 maanden', 'Over 1 jaar'],
      ownLabel: 'In eigen woorden',
      ownPlaceholder: 'Eén punt per regel',
      previewTitle: 'Jullie afspraken',
      previewEmpty: 'Vink een punt aan of schrijf er zelf een – hier verschijnen dan jullie afspraken.',
      asOf: 'Opgesteld op {date}',
      reviewOn: 'We praten hier weer over op {date}',
      print: 'Afdrukken / pdf',
      copy: 'Als tekst kopiëren',
      copied: 'Gekopieerd ✓',
      reset: 'Opnieuw beginnen',
      resetConfirm: 'Alles wissen en opnieuw beginnen?',
      noscript: 'Voor het voorbeeld en de export is JavaScript nodig. De punten hieronder kun je wel lezen en als inspiratie gebruiken.',
      privacyNote:
        'Geen account, geen cookies, geen server: wat jullie invullen blijft in dit browsertabblad en wordt nergens opgeslagen. Bewaar het resultaat voordat je het tabblad sluit.',
    },
    stepsTitle: 'Zo maken jullie je afspraken',
    steps: [
      { title: 'Samen doorlopen', text: 'Loop de onderwerpen samen door. Wat voor jullie niet speelt, sla je gewoon over.' },
      { title: 'Aanvinken en aanvullen', text: 'Kies de punten die passen of schrijf in eigen woorden wat jullie belangrijk vinden.' },
      { title: 'Datum kiezen', text: 'Spreek af wanneer jullie er weer over praten. De datum komt in het document.' },
      { title: 'Bewaren', text: 'Druk de afspraken af, bewaar ze als pdf of kopieer ze als tekst.' },
    ],
    whyTitle: 'Wat maakt een goede afspraak?',
    whyIntro: 'Wat alleen in je hoofd zit, onthoudt iedereen net iets anders. Opschrijven helpt – als drie dingen kloppen.',
    why: [
      { name: 'Samen, niet eenzijdig', text: 'Een afspraak maak je met iedereen die erdoor geraakt wordt. Regels die de een aan de ander oplegt, houden zelden lang stand.' },
      { name: 'Over gedrag, niet over gevoel', text: '“We laten het vooraf weten” kun je nakomen. “Je mag niet verliefd worden” niet – over gevoelens kun je geen afspraken maken.' },
      { name: 'Aanpasbaar, niet definitief', text: 'Relaties veranderen. Een vast moment om er weer naar te kijken haalt de druk weg om alles meteen perfect te regelen.' },
    ],
    faqTitle: 'Veelgestelde vragen',
    faq: [
      { q: 'Wat hoort er in polyamorie-afspraken?', a: 'Veelvoorkomende onderwerpen zijn veilige seks en soa-testen, omgaan met nieuwe dates, planning, overnachten, privacy, contact met metamours en omgaan met jaloezie. Neem alleen op wat bij jullie echt speelt – kort is vaak beter.' },
      { q: 'Zijn de afspraken juridisch bindend?', a: 'Nee, daar zijn ze niet voor bedoeld. Ze zijn een gespreks- en geheugensteun. Vraag juridisch advies bij vragen over wonen, geld, erfenis of kinderen.' },
      { q: 'Wat is het verschil tussen regels en afspraken?', a: 'Een regel wordt meestal door één persoon of een koppel opgelegd. Een afspraak maak je met iedereen die erdoor geraakt wordt, en je kunt er altijd op terugkomen.' },
      { q: 'Werkt het template ook voor open relaties?', a: 'Ja. De punten passen bij polyamorie, open relaties en andere vormen van ethische non-monogamie. Onderwerpen die niet van toepassing zijn laat je leeg; die komen niet in het document.' },
      { q: 'Wordt opgeslagen wat we invullen?', a: 'Nee. Alles draait alleen in je browser, zonder server, cookies of opslag op je apparaat. Sluit je het tabblad, dan is alles weg – bewaar de afspraken dus eerst.' },
    ],
    ctaEyebrow: 'Roster-app',
    ctaTitle: 'Laat je afspraken niet in een la verdwijnen',
    ctaText: 'In Roster bewaar je notities bij elke connectie en vind je gesprekssjablonen voor grenzen, afspraken en soa-status. Alles lokaal op je iPhone.',
    ctaButton: 'Roster in de App Store',
    relatedTitle: 'Verder',
  },

  es: {
    title: 'Plantilla de acuerdo de poliamor gratis | Roster',
    description:
      'Plantilla de acuerdos para poliamor y relaciones abiertas: marca puntos ya redactados, añade los tuyos y guárdalo en PDF. Gratis y sin cuenta.',
    breadcrumb: 'Plantilla de acuerdo',
    h1: 'Plantilla de acuerdo de poliamor',
    lede:
      'Del sexo seguro a las noches fuera: marcad lo que os encaje, añadid vuestros propios puntos y guardad el acuerdo en PDF. Para poliamor, relaciones abiertas y todo lo que hay en medio.',
    tool: {
      docTitle: 'Nuestro acuerdo',
      namesLabel: '¿Para quién? (opcional)',
      namesPlaceholder: 'p. ej. Alex y Sam',
      reviewLabel: '¿Cuándo lo revisaréis?',
      reviewOptions: ['Sin fecha', 'En 1 mes', 'En 3 meses', 'En 6 meses', 'En 1 año'],
      ownLabel: 'Con vuestras palabras',
      ownPlaceholder: 'Un punto por línea',
      previewTitle: 'Vuestro acuerdo',
      previewEmpty: 'Marcad un punto o escribid uno propio: vuestro acuerdo aparecerá aquí.',
      asOf: 'Fecha: {date}',
      reviewOn: 'Volveremos a hablarlo el {date}',
      print: 'Imprimir / PDF',
      copy: 'Copiar como texto',
      copied: 'Copiado ✓',
      reset: 'Empezar de nuevo',
      resetConfirm: '¿Borrar todo y empezar de nuevo?',
      noscript: 'La vista previa y la exportación necesitan JavaScript. Aun así, podéis leer los puntos y usarlos como inspiración.',
      privacyNote:
        'Sin cuenta, sin cookies, sin servidor: lo que escribís se queda en esta pestaña del navegador y no se guarda en ningún sitio. Guardad el resultado antes de cerrarla.',
    },
    stepsTitle: 'Cómo crear vuestro acuerdo',
    steps: [
      { title: 'Repasadlo en común', text: 'Id tema por tema. Lo que no os afecte, lo dejáis fuera.' },
      { title: 'Marcad y añadid', text: 'Elegid los puntos que encajen o escribid con vuestras palabras lo que os importa.' },
      { title: 'Poned una fecha', text: 'Decidid cuándo volveréis a hablarlo. La fecha aparece en el documento.' },
      { title: 'Guardadlo', text: 'Imprimid el acuerdo, guardadlo en PDF o copiadlo como texto.' },
    ],
    whyTitle: 'Qué hace bueno a un acuerdo',
    whyIntro: 'Lo que solo está en la cabeza, cada persona lo recuerda un poco distinto. Escribirlo ayuda, si se cumplen tres cosas.',
    why: [
      { name: 'Mutuo, no unilateral', text: 'Un acuerdo lo negocian todas las personas a las que afecta. Las reglas que una persona impone a otra rara vez duran.' },
      { name: 'Sobre actos, no sentimientos', text: '«Avisamos antes» se puede cumplir. «No puedes enamorarte», no: los sentimientos no se pactan.' },
      { name: 'Abierto a cambios', text: 'Las relaciones evolucionan. Una fecha fija para revisarlo quita la presión de acertar en todo a la primera.' },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Qué debe incluir un acuerdo de poliamor?', a: 'Los temas habituales son el sexo seguro y las pruebas de ITS, las nuevas citas, la organización del tiempo, las noches fuera, la privacidad, el contacto con metamores y los celos. Incluid solo lo que de verdad se da en vuestro caso: a menudo, cuanto más corto, mejor.' },
      { q: '¿Tiene validez legal?', a: 'No es su propósito. Es una ayuda para conversar y recordar. Para cuestiones de vivienda, dinero, herencia o hijos, buscad asesoramiento legal.' },
      { q: '¿Qué diferencia hay entre reglas y acuerdos?', a: 'Una regla suele imponerla una persona o una pareja. Un acuerdo lo negocian todas las personas afectadas y se puede revisar en cualquier momento.' },
      { q: '¿Sirve también para relaciones abiertas?', a: 'Sí. Los puntos valen para el poliamor, las relaciones abiertas y otras formas de no monogamia ética. Dejad en blanco los temas que no os afecten: no aparecerán en el documento.' },
      { q: '¿Se guarda lo que escribimos?', a: 'No. Todo funciona solo en vuestro navegador, sin servidor, sin cookies y sin guardar nada en el dispositivo. Al cerrar la pestaña desaparece, así que guardad antes el acuerdo.' },
    ],
    ctaEyebrow: 'App Roster',
    ctaTitle: 'Que el acuerdo no acabe en un cajón',
    ctaText: 'En Roster guardas notas de cada vínculo y tienes plantillas de conversación sobre límites, acuerdos y estado de ITS. Todo en local en tu iPhone.',
    ctaButton: 'Roster en el App Store',
    relatedTitle: 'Para seguir',
  },

  da: {
    title: 'Polyamori-aftale: gratis skabelon til udfyldning | Roster',
    description:
      'Skabelon til aftaler i polyamori og åbne forhold: sæt kryds ved færdige punkter, tilføj jeres egne, og gem som PDF. Gratis og uden konto.',
    breadcrumb: 'Aftaleskabelon',
    h1: 'Skabelon til polyamori-aftale',
    lede:
      'Fra sikker sex til overnatninger: sæt kryds ved det, der passer til jer, tilføj egne punkter, og gem aftalen som PDF. Til polyamori, åbne forhold og alt derimellem.',
    tool: {
      docTitle: 'Vores aftale',
      namesLabel: 'Hvem gælder den for? (valgfrit)',
      namesPlaceholder: 'f.eks. Alex & Sam',
      reviewLabel: 'Hvornår ser I på den igen?',
      reviewOptions: ['Ingen dato', 'Om 1 måned', 'Om 3 måneder', 'Om 6 måneder', 'Om 1 år'],
      ownLabel: 'Med jeres egne ord',
      ownPlaceholder: 'Ét punkt pr. linje',
      previewTitle: 'Jeres aftale',
      previewEmpty: 'Sæt kryds ved et punkt, eller skriv jeres eget – så vises aftalen her.',
      asOf: 'Dato: {date}',
      reviewOn: 'Vi taler om det igen den {date}',
      print: 'Udskriv / PDF',
      copy: 'Kopiér som tekst',
      copied: 'Kopieret ✓',
      reset: 'Start forfra',
      resetConfirm: 'Slet alt og start forfra?',
      noscript: 'Forhåndsvisning og eksport kræver JavaScript. I kan stadig læse punkterne og bruge dem som inspiration.',
      privacyNote:
        'Ingen konto, ingen cookies, ingen server: det, I skriver, bliver i denne browserfane og gemmes ingen steder. Gem resultatet, før I lukker fanen.',
    },
    stepsTitle: 'Sådan laver I jeres aftale',
    steps: [
      { title: 'Gå den igennem sammen', text: 'Tag emnerne ét ad gangen. Spring det over, der ikke er relevant for jer.' },
      { title: 'Sæt kryds og tilføj', text: 'Vælg de punkter, der passer, eller skriv med egne ord, hvad der er vigtigt for jer.' },
      { title: 'Sæt en dato', text: 'Aftal, hvornår I taler om det igen. Datoen kommer med i dokumentet.' },
      { title: 'Gem', text: 'Udskriv aftalen, gem den som PDF, eller kopiér den som tekst.' },
    ],
    whyTitle: 'Hvad kendetegner en god aftale?',
    whyIntro: 'Det, der kun findes i hovedet, husker alle lidt forskelligt. Det hjælper at skrive det ned – hvis tre ting er på plads.',
    why: [
      { name: 'Fælles, ikke ensidig', text: 'En aftale laves af alle, den berører. Regler, som én person sætter for en anden, holder sjældent længe.' },
      { name: 'Om handlinger, ikke følelser', text: '“Vi siger til på forhånd” kan man overholde. “Du må ikke blive forelsket” kan man ikke – følelser kan ikke aftales.' },
      { name: 'Kan ændres', text: 'Forhold udvikler sig. En fast dato til at se på aftalen igen fjerner presset for at ramme rigtigt første gang.' },
    ],
    faqTitle: 'Ofte stillede spørgsmål',
    faq: [
      { q: 'Hvad bør en polyamori-aftale indeholde?', a: 'Typiske emner er sikker sex og test for kønssygdomme, nye dates, planlægning, overnatninger, privatliv, kontakt med metamours og jalousi. Tag kun det med, der faktisk er relevant for jer – en kort aftale er ofte den bedste.' },
      { q: 'Er aftalen juridisk bindende?', a: 'Nej, det er ikke formålet. Den er en hjælp til samtalen og hukommelsen. Søg juridisk rådgivning ved spørgsmål om bolig, penge, arv eller børn.' },
      { q: 'Hvad er forskellen på regler og aftaler?', a: 'En regel bliver som regel bestemt af én person eller et par. En aftale laves af alle, den berører, og kan altid tages op igen.' },
      { q: 'Kan skabelonen også bruges til åbne forhold?', a: 'Ja. Punkterne passer til polyamori, åbne forhold og andre former for etisk ikke-monogami. Lad emner stå tomme, hvis de ikke er relevante – så kommer de ikke med i dokumentet.' },
      { q: 'Bliver det, vi skriver, gemt?', a: 'Nej. Alt kører kun i jeres browser, uden server, cookies eller lagring på enheden. Når I lukker fanen, er det væk – så gem aftalen først.' },
    ],
    ctaEyebrow: 'Roster-appen',
    ctaTitle: 'Så aftalen ikke ender i en skuffe',
    ctaText: 'I Roster gemmer du noter om hver forbindelse og finder samtaleskabeloner til grænser, aftaler og STI-status. Alt lokalt på din iPhone.',
    ctaButton: 'Roster i App Store',
    relatedTitle: 'Gå videre',
  },

  sv: {
    title: 'Polyamori-överenskommelse: gratis mall | Roster',
    description:
      'Mall för överenskommelser i polyamori och öppna relationer: kryssa i färdiga punkter, lägg till egna och spara som PDF. Gratis och utan konto.',
    breadcrumb: 'Mall för överenskommelse',
    h1: 'Mall för polyamori-överenskommelse',
    lede:
      'Från säkrare sex till övernattningar: kryssa i det som passar er, lägg till egna punkter och spara överenskommelsen som PDF. För polyamori, öppna relationer och allt däremellan.',
    tool: {
      docTitle: 'Vår överenskommelse',
      namesLabel: 'Vilka gäller den? (valfritt)',
      namesPlaceholder: 't.ex. Alex & Sam',
      reviewLabel: 'När tittar ni på den igen?',
      reviewOptions: ['Inget datum', 'Om 1 månad', 'Om 3 månader', 'Om 6 månader', 'Om 1 år'],
      ownLabel: 'Med egna ord',
      ownPlaceholder: 'En punkt per rad',
      previewTitle: 'Er överenskommelse',
      previewEmpty: 'Kryssa i en punkt eller skriv en egen – så växer er överenskommelse fram här.',
      asOf: 'Datum: {date}',
      reviewOn: 'Vi pratar om det igen den {date}',
      print: 'Skriv ut / PDF',
      copy: 'Kopiera som text',
      copied: 'Kopierat ✓',
      reset: 'Börja om',
      resetConfirm: 'Radera allt och börja om?',
      noscript: 'Förhandsvisning och export kräver JavaScript. Ni kan ändå läsa punkterna och använda dem som inspiration.',
      privacyNote:
        'Inget konto, inga cookies, ingen server: det ni skriver stannar i den här webbläsarfliken och sparas ingenstans. Spara resultatet innan ni stänger fliken.',
    },
    stepsTitle: 'Så gör ni er överenskommelse',
    steps: [
      { title: 'Gå igenom den tillsammans', text: 'Ta ett ämne i taget. Det som inte är aktuellt för er hoppar ni över.' },
      { title: 'Kryssa i och lägg till', text: 'Välj punkter som passar eller skriv med egna ord vad som är viktigt för er.' },
      { title: 'Sätt ett datum', text: 'Bestäm när ni pratar om det igen. Datumet kommer med i dokumentet.' },
      { title: 'Spara', text: 'Skriv ut överenskommelsen, spara den som PDF eller kopiera den som text.' },
    ],
    whyTitle: 'Vad kännetecknar en bra överenskommelse?',
    whyIntro: 'Det som bara finns i huvudet minns alla lite olika. Det hjälper att skriva ner det – om tre saker stämmer.',
    why: [
      { name: 'Gemensam, inte ensidig', text: 'En överenskommelse görs av alla som berörs. Regler som en person sätter för en annan håller sällan länge.' },
      { name: 'Om handlingar, inte känslor', text: '”Vi säger till i förväg” går att hålla. ”Du får inte bli kär” går inte – känslor kan man inte avtala om.' },
      { name: 'Går att ändra', text: 'Relationer förändras. Ett bestämt datum för att titta på den igen tar bort pressen att få allt rätt från början.' },
    ],
    faqTitle: 'Vanliga frågor',
    faq: [
      { q: 'Vad ska en polyamori-överenskommelse innehålla?', a: 'Vanliga ämnen är säkrare sex och STI-tester, nya dejter, planering, övernattningar, integritet, kontakt med metamours och svartsjuka. Ta bara med det som faktiskt är aktuellt för er – en kort överenskommelse är ofta den bästa.' },
      { q: 'Är överenskommelsen juridiskt bindande?', a: 'Nej, det är inte tanken. Den är ett stöd för samtalet och minnet. Sök juridisk rådgivning vid frågor om boende, pengar, arv eller barn.' },
      { q: 'Vad är skillnaden mellan regler och överenskommelser?', a: 'En regel bestäms oftast av en person eller ett par. En överenskommelse görs av alla som berörs och kan alltid tas upp på nytt.' },
      { q: 'Fungerar mallen även för öppna relationer?', a: 'Ja. Punkterna passar för polyamori, öppna relationer och andra former av etisk icke-monogami. Lämna ämnen tomma om de inte är aktuella – då kommer de inte med i dokumentet.' },
      { q: 'Sparas det vi skriver?', a: 'Nej. Allt körs bara i er webbläsare, utan server, cookies eller lagring på enheten. När ni stänger fliken är det borta – så spara överenskommelsen först.' },
    ],
    ctaEyebrow: 'Roster-appen',
    ctaTitle: 'Så att den inte hamnar i en låda',
    ctaText: 'I Roster sparar du anteckningar om varje kontakt och får samtalsmallar för gränser, överenskommelser och STI-status. Allt lokalt på din iPhone.',
    ctaButton: 'Roster i App Store',
    relatedTitle: 'Gå vidare',
  },

  pt: {
    title: 'Modelo de acordo de poliamor grátis | Roster',
    description:
      'Modelo de acordo para poliamor e relacionamentos abertos: marque pontos prontos, adicione os seus e salve em PDF. Grátis e sem conta.',
    breadcrumb: 'Modelo de acordo',
    h1: 'Modelo de acordo de poliamor',
    lede:
      'Do sexo seguro às noites fora: marquem o que combina com vocês, adicionem seus próprios pontos e salvem o acordo em PDF. Para poliamor, relacionamentos abertos e tudo o que existe entre eles.',
    tool: {
      docTitle: 'Nosso acordo',
      namesLabel: 'Para quem? (opcional)',
      namesPlaceholder: 'ex.: Alex e Sam',
      reviewLabel: 'Quando vocês vão rever?',
      reviewOptions: ['Sem data', 'Em 1 mês', 'Em 3 meses', 'Em 6 meses', 'Em 1 ano'],
      ownLabel: 'Com as suas palavras',
      ownPlaceholder: 'Um ponto por linha',
      previewTitle: 'O acordo de vocês',
      previewEmpty: 'Marquem um ponto ou escrevam um próprio – o acordo aparece aqui.',
      asOf: 'Data: {date}',
      reviewOn: 'Vamos conversar de novo em {date}',
      print: 'Imprimir / PDF',
      copy: 'Copiar como texto',
      copied: 'Copiado ✓',
      reset: 'Recomeçar',
      resetConfirm: 'Apagar tudo e recomeçar?',
      noscript: 'A prévia e a exportação precisam de JavaScript. Mesmo assim, vocês podem ler os pontos e usá-los como inspiração.',
      privacyNote:
        'Sem conta, sem cookies, sem servidor: o que vocês escrevem fica nesta aba do navegador e não é salvo em lugar nenhum. Salvem o resultado antes de fechar a aba.',
    },
    stepsTitle: 'Como criar o acordo de vocês',
    steps: [
      { title: 'Passem juntos pelos temas', text: 'Vejam um tema de cada vez. O que não se aplica a vocês, é só pular.' },
      { title: 'Marquem e completem', text: 'Escolham os pontos que combinam ou escrevam com suas palavras o que importa para vocês.' },
      { title: 'Definam uma data', text: 'Decidam quando vão conversar de novo. A data entra no documento.' },
      { title: 'Salvem', text: 'Imprimam o acordo, salvem em PDF ou copiem como texto.' },
    ],
    whyTitle: 'O que faz um bom acordo',
    whyIntro: 'O que fica só na cabeça, cada pessoa lembra de um jeito. Escrever ajuda – se três coisas estiverem certas.',
    why: [
      { name: 'Mútuo, não unilateral', text: 'Um acordo é negociado por todas as pessoas afetadas. Regras que uma pessoa impõe à outra raramente duram.' },
      { name: 'Sobre ações, não sentimentos', text: '“A gente avisa antes” dá para cumprir. “Você não pode se apaixonar”, não – sentimentos não se combinam.' },
      { name: 'Aberto a mudanças', text: 'Relacionamentos mudam. Uma data fixa para rever tira a pressão de acertar tudo de primeira.' },
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      { q: 'O que colocar em um acordo de poliamor?', a: 'Os temas mais comuns são sexo seguro e testes de ISTs, novos encontros, organização do tempo, noites fora, privacidade, contato com metamores e ciúme. Incluam só o que realmente acontece com vocês – muitas vezes, o acordo curto é o melhor.' },
      { q: 'O acordo tem validade jurídica?', a: 'Não é esse o objetivo. Ele é um apoio para a conversa e para a memória. Para questões de moradia, dinheiro, herança ou filhos, procurem orientação jurídica.' },
      { q: 'Qual é a diferença entre regras e acordos?', a: 'Uma regra costuma ser definida por uma pessoa ou por um casal. Um acordo é negociado por todas as pessoas afetadas e pode ser revisto a qualquer momento.' },
      { q: 'O modelo serve para relacionamentos abertos?', a: 'Sim. Os pontos servem para poliamor, relacionamentos abertos e outras formas de não monogamia ética. Deixem em branco os temas que não se aplicam – eles não aparecem no documento.' },
      { q: 'O que escrevemos fica salvo em algum lugar?', a: 'Não. Tudo roda só no navegador de vocês, sem servidor, sem cookies e sem salvar nada no aparelho. Ao fechar a aba, tudo some – então salvem o acordo antes.' },
    ],
    ctaEyebrow: 'App Roster',
    ctaTitle: 'Para o acordo não parar na gaveta',
    ctaText: 'No Roster você guarda notas de cada conexão e encontra modelos de conversa sobre limites, acordos e status de ISTs. Tudo local no seu iPhone.',
    ctaButton: 'Roster na App Store',
    relatedTitle: 'Para continuar',
  },
};
