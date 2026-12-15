import type { Lang } from './ui';

/**
 * Bausteine des Vereinbarungs-Generators – Struktur und alle 7 Sprachen an
 * einem Ort (gleiches Muster wie menuItems.ts: fehlt eine Sprache, schlaegt der
 * Typecheck fehl).
 *
 * Inhaltliche Leitlinie, passend zum Artikel polyamory-rules-agreements:
 * gemeinsame Absprachen in Wir-Form, keine Verbote von Gefuehlen, kein Veto.
 */
type L = Record<Lang, string>;

export interface AgreementTopicDef {
  id: string;
  label: L;
  options: { id: string; text: L }[];
}

export const AGREEMENT_TOPICS: AgreementTopicDef[] = [
  {
    id: 'safersex',
    label: { de: 'Safer Sex', en: 'Safer sex', nl: 'Veilige seks', es: 'Sexo seguro', da: 'Sikker sex', sv: 'Säkrare sex', pt: 'Sexo seguro' },
    options: [
      {
        id: 'barrier',
        text: {
          de: 'Mit neuen Kontakten nutzen wir Kondome oder Lecktücher.',
          en: 'We use condoms or dental dams with new partners.',
          nl: 'Met nieuwe contacten gebruiken we condooms of beflapjes.',
          es: 'Con personas nuevas usamos condones o barreras de látex.',
          da: 'Med nye partnere bruger vi kondom eller slikkelap.',
          sv: 'Med nya partners använder vi kondom eller slicklapp.',
          pt: 'Com pessoas novas, usamos camisinha ou barreira de látex.',
        },
      },
      {
        id: 'talkfirst',
        text: {
          de: 'Bevor wir mit jemandem auf Schutz verzichten, sprechen wir mit allen, die es betrifft.',
          en: 'Before we stop using protection with someone, we talk to everyone it affects.',
          nl: 'Voordat we met iemand bescherming weglaten, praten we met iedereen die het aangaat.',
          es: 'Antes de dejar de usar protección con alguien, hablamos con todas las personas afectadas.',
          da: 'Før vi dropper beskyttelse med nogen, taler vi med alle, det berører.',
          sv: 'Innan vi slutar använda skydd med någon pratar vi med alla som berörs.',
          pt: 'Antes de deixar de usar proteção com alguém, conversamos com todas as pessoas afetadas.',
        },
      },
      {
        id: 'tellrisk',
        text: {
          de: 'Wenn es ein Risiko gab, sagen wir uns das, bevor wir wieder Sex haben.',
          en: 'If there has been a risk, we tell each other before we have sex again.',
          nl: 'Als er een risico was, vertellen we dat aan elkaar voordat we weer seks hebben.',
          es: 'Si ha habido un riesgo, nos lo contamos antes de volver a tener sexo.',
          da: 'Hvis der har været en risiko, fortæller vi det, før vi har sex igen.',
          sv: 'Om det har funnits en risk berättar vi det innan vi har sex igen.',
          pt: 'Se houve algum risco, contamos antes de transar de novo.',
        },
      },
    ],
  },
  {
    id: 'sti',
    label: { de: 'STI-Tests', en: 'STI testing', nl: 'Soa-testen', es: 'Pruebas de ITS', da: 'Test for kønssygdomme', sv: 'STI-tester', pt: 'Testes de ISTs' },
    options: [
      {
        id: 'regular',
        text: {
          de: 'Wir lassen uns regelmäßig testen und legen den Abstand gemeinsam fest.',
          en: 'We get tested regularly and decide together how often.',
          nl: 'We laten ons regelmatig testen en spreken samen af hoe vaak.',
          es: 'Nos hacemos pruebas con regularidad y decidimos juntos cada cuánto.',
          da: 'Vi bliver testet regelmæssigt og aftaler sammen, hvor ofte.',
          sv: 'Vi testar oss regelbundet och bestämmer tillsammans hur ofta.',
          pt: 'Fazemos testes com regularidade e decidimos juntos a frequência.',
        },
      },
      {
        id: 'beforenew',
        text: {
          de: 'Wir lassen uns testen, bevor wir mit einer neuen Person auf Schutz verzichten.',
          en: 'We get tested before we stop using protection with a new partner.',
          nl: 'We laten ons testen voordat we met een nieuw iemand bescherming weglaten.',
          es: 'Nos hacemos pruebas antes de dejar de usar protección con una persona nueva.',
          da: 'Vi bliver testet, før vi dropper beskyttelse med en ny partner.',
          sv: 'Vi testar oss innan vi slutar använda skydd med en ny partner.',
          pt: 'Fazemos testes antes de deixar de usar proteção com uma pessoa nova.',
        },
      },
      {
        id: 'share',
        text: {
          de: 'Wir teilen unsere Testergebnisse offen miteinander.',
          en: 'We share our test results openly with each other.',
          nl: 'We delen onze testuitslagen open met elkaar.',
          es: 'Compartimos abiertamente nuestros resultados.',
          da: 'Vi deler vores testresultater åbent med hinanden.',
          sv: 'Vi delar våra testresultat öppet med varandra.',
          pt: 'Compartilhamos abertamente os nossos resultados.',
        },
      },
    ],
  },
  {
    id: 'newpeople',
    label: { de: 'Neue Verbindungen', en: 'New connections', nl: 'Nieuwe connecties', es: 'Nuevos vínculos', da: 'Nye forbindelser', sv: 'Nya kontakter', pt: 'Novas conexões' },
    options: [
      {
        id: 'before',
        text: {
          de: 'Wir erzählen uns von neuen Dates, bevor sie stattfinden.',
          en: 'We tell each other about new dates before they happen.',
          nl: 'We vertellen elkaar over nieuwe dates voordat ze plaatsvinden.',
          es: 'Nos contamos las nuevas citas antes de que ocurran.',
          da: 'Vi fortæller hinanden om nye dates, før de finder sted.',
          sv: 'Vi berättar för varandra om nya dejter innan de äger rum.',
          pt: 'Contamos sobre novos encontros antes que aconteçam.',
        },
      },
      {
        id: 'serious',
        text: {
          de: 'Wir erzählen uns von neuen Kontakten, sobald es körperlich oder ernster wird.',
          en: 'We tell each other about new people once things get physical or more serious.',
          nl: 'We vertellen elkaar over nieuwe contacten zodra het lichamelijk of serieuzer wordt.',
          es: 'Nos contamos los nuevos vínculos cuando se vuelven físicos o más serios.',
          da: 'Vi fortæller hinanden om nye kontakter, når det bliver fysisk eller mere seriøst.',
          sv: 'Vi berättar om nya kontakter när det blir fysiskt eller mer seriöst.',
          pt: 'Contamos sobre novas pessoas quando a coisa fica física ou mais séria.',
        },
      },
      {
        id: 'essentials',
        text: {
          de: 'Wir erzählen uns nur, was Gesundheit oder gemeinsame Pläne betrifft.',
          en: 'We only share what affects our health or shared plans.',
          nl: 'We vertellen elkaar alleen wat onze gezondheid of gezamenlijke plannen raakt.',
          es: 'Solo nos contamos lo que afecta a nuestra salud o a los planes en común.',
          da: 'Vi fortæller kun det, der påvirker vores helbred eller fælles planer.',
          sv: 'Vi berättar bara det som påverkar vår hälsa eller gemensamma planer.',
          pt: 'Contamos apenas o que afeta nossa saúde ou os planos em comum.',
        },
      },
    ],
  },
  {
    id: 'privacy',
    label: { de: 'Privatsphäre', en: 'Privacy', nl: 'Privacy', es: 'Privacidad', da: 'Privatliv', sv: 'Integritet', pt: 'Privacidade' },
    options: [
      {
        id: 'details',
        text: {
          de: 'Intime Details über andere teilen wir nur mit deren Einverständnis.',
          en: 'We only share intimate details about others with their consent.',
          nl: 'Intieme details over anderen delen we alleen met hun toestemming.',
          es: 'Solo compartimos detalles íntimos de otras personas con su consentimiento.',
          da: 'Vi deler kun intime detaljer om andre med deres samtykke.',
          sv: 'Vi delar bara intima detaljer om andra med deras samtycke.',
          pt: 'Só compartilhamos detalhes íntimos de outras pessoas com o consentimento delas.',
        },
      },
      {
        id: 'chats',
        text: {
          de: 'Chats und Fotos von anderen zeigen wir niemandem ungefragt.',
          en: 'We don’t show other people’s chats or photos without asking them.',
          nl: 'Chats en foto’s van anderen laten we aan niemand zien zonder het te vragen.',
          es: 'No enseñamos chats ni fotos de otras personas sin preguntarles.',
          da: 'Vi viser ikke andres chats eller billeder uden at spørge dem.',
          sv: 'Vi visar inte andras chattar eller bilder utan att fråga dem.',
          pt: 'Não mostramos conversas nem fotos de outras pessoas sem perguntar a elas.',
        },
      },
      {
        id: 'ask',
        text: {
          de: 'Wir fragen nach, wie viel die andere Person hören möchte, bevor wir von Dates erzählen.',
          en: 'Before talking about dates, we ask how much the other person wants to hear.',
          nl: 'Voordat we over dates vertellen, vragen we hoeveel de ander wil horen.',
          es: 'Antes de hablar de nuestras citas, preguntamos cuánto quiere saber la otra persona.',
          da: 'Før vi fortæller om dates, spørger vi, hvor meget den anden vil høre.',
          sv: 'Innan vi berättar om dejter frågar vi hur mycket den andra vill höra.',
          pt: 'Antes de falar sobre encontros, perguntamos quanto a outra pessoa quer saber.',
        },
      },
    ],
  },
  {
    id: 'time',
    label: { de: 'Zeit & Planung', en: 'Time & planning', nl: 'Tijd & planning', es: 'Tiempo y planes', da: 'Tid og planlægning', sv: 'Tid och planering', pt: 'Tempo e planejamento' },
    options: [
      {
        id: 'calendar',
        text: {
          de: 'Dates und Übernachtungen tragen wir in einen gemeinsamen Kalender ein.',
          en: 'We put dates and overnights in a shared calendar.',
          nl: 'Dates en overnachtingen zetten we in een gedeelde agenda.',
          es: 'Apuntamos citas y noches fuera en un calendario compartido.',
          da: 'Vi skriver dates og overnatninger i en fælles kalender.',
          sv: 'Vi lägger in dejter och övernattningar i en gemensam kalender.',
          pt: 'Colocamos encontros e noites fora em um calendário compartilhado.',
        },
      },
      {
        id: 'ustime',
        text: {
          de: 'Wir halten uns feste Zeit frei, die nur uns gehört.',
          en: 'We set aside regular time that belongs just to us.',
          nl: 'We houden vaste tijd vrij die alleen van ons is.',
          es: 'Reservamos un tiempo fijo que es solo nuestro.',
          da: 'Vi sætter fast tid af, som kun er vores.',
          sv: 'Vi avsätter regelbunden tid som bara är vår.',
          pt: 'Reservamos um tempo fixo que é só nosso.',
        },
      },
      {
        id: 'nocancel',
        text: {
          de: 'Verabredungen sagen wir nicht kurzfristig für ein anderes Date ab.',
          en: 'We don’t cancel plans at short notice for another date.',
          nl: 'We zeggen afspraken niet op het laatste moment af voor een andere date.',
          es: 'No cancelamos planes a última hora por otra cita.',
          da: 'Vi aflyser ikke planer i sidste øjeblik for en anden date.',
          sv: 'Vi ställer inte in planer med kort varsel för en annan dejt.',
          pt: 'Não cancelamos planos em cima da hora por causa de outro encontro.',
        },
      },
    ],
  },
  {
    id: 'home',
    label: { de: 'Zuhause & Übernachten', en: 'Home & overnights', nl: 'Thuis & overnachten', es: 'Casa y noches fuera', da: 'Hjem og overnatning', sv: 'Hem och övernattning', pt: 'Casa e noites fora' },
    options: [
      {
        id: 'visits',
        text: {
          de: 'Über Besuch in unserem Zuhause sprechen wir vorher.',
          en: 'We talk beforehand about having someone over at our home.',
          nl: 'Over bezoek bij ons thuis overleggen we vooraf.',
          es: 'Hablamos antes de invitar a alguien a nuestra casa.',
          da: 'Vi taler om det på forhånd, før vi får besøg derhjemme.',
          sv: 'Vi pratar i förväg om besök i vårt hem.',
          pt: 'Conversamos antes de receber alguém na nossa casa.',
        },
      },
      {
        id: 'bed',
        text: {
          de: 'Unser gemeinsames Bett bleibt uns vorbehalten.',
          en: 'Our shared bed is just for us.',
          nl: 'Ons gedeelde bed is alleen voor ons.',
          es: 'Nuestra cama compartida es solo para nosotros.',
          da: 'Vores fælles seng er kun til os.',
          sv: 'Vår gemensamma säng är bara för oss.',
          pt: 'A cama que dividimos é só nossa.',
        },
      },
      {
        id: 'overnight',
        text: {
          de: 'Übernachtungen woanders sind in Ordnung – wir geben vorher Bescheid.',
          en: 'Staying over elsewhere is fine – we let each other know beforehand.',
          nl: 'Ergens anders overnachten is prima – we laten het vooraf weten.',
          es: 'Dormir en otro sitio está bien; avisamos antes.',
          da: 'Det er fint at overnatte andre steder – vi siger til på forhånd.',
          sv: 'Det är okej att sova över någon annanstans – vi säger till i förväg.',
          pt: 'Dormir em outro lugar tudo bem – a gente avisa antes.',
        },
      },
    ],
  },
  {
    id: 'metamours',
    label: { de: 'Metamours', en: 'Metamours', nl: 'Metamours', es: 'Metamores', da: 'Metamours', sv: 'Metamours', pt: 'Metamores' },
    options: [
      {
        id: 'meet',
        text: {
          de: 'Wir lernen neue Partner:innen kennen, wenn alle das möchten.',
          en: 'We meet new partners when everyone wants to.',
          nl: 'We leren nieuwe partners kennen als iedereen dat wil.',
          es: 'Conocemos a las nuevas parejas cuando todas las personas quieren.',
          da: 'Vi møder nye partnere, når alle har lyst.',
          sv: 'Vi träffar nya partners när alla vill det.',
          pt: 'Conhecemos novos parceiros e parceiras quando todo mundo quiser.',
        },
      },
      {
        id: 'optional',
        text: {
          de: 'Kontakt zu Metamours ist willkommen, aber nie Pflicht.',
          en: 'Contact with metamours is welcome, but never required.',
          nl: 'Contact met metamours is welkom, maar nooit verplicht.',
          es: 'El contacto con metamores es bienvenido, pero nunca obligatorio.',
          da: 'Kontakt med metamours er velkommen, men aldrig et krav.',
          sv: 'Kontakt med metamours är välkommet, men aldrig ett krav.',
          pt: 'O contato com metamores é bem-vindo, mas nunca obrigatório.',
        },
      },
      {
        id: 'direct',
        text: {
          de: 'Konflikte klären wir direkt miteinander, nicht über Dritte.',
          en: 'We sort out conflicts directly, not through a third person.',
          nl: 'Conflicten lossen we rechtstreeks op, niet via een derde.',
          es: 'Resolvemos los conflictos directamente, no a través de terceras personas.',
          da: 'Vi løser konflikter direkte, ikke gennem en tredje person.',
          sv: 'Vi löser konflikter direkt, inte via en tredje person.',
          pt: 'Resolvemos conflitos diretamente, não por meio de terceiros.',
        },
      },
    ],
  },
  {
    id: 'outness',
    label: { de: 'Outing & Social Media', en: 'Being out & social media', nl: 'Outing & social media', es: 'Visibilidad y redes sociales', da: 'Åbenhed og sociale medier', sv: 'Öppenhet och sociala medier', pt: 'Visibilidade e redes sociais' },
    options: [
      {
        id: 'who',
        text: {
          de: 'Wir sprechen ab, wer von unserer Beziehungsform weiß.',
          en: 'We agree on who knows about our relationship style.',
          nl: 'We spreken af wie van onze relatievorm weet.',
          es: 'Acordamos quién sabe de nuestra forma de relación.',
          da: 'Vi aftaler, hvem der kender til vores relationsform.',
          sv: 'Vi kommer överens om vilka som känner till vår relationsform.',
          pt: 'Combinamos quem sabe sobre o nosso formato de relacionamento.',
        },
      },
      {
        id: 'noouting',
        text: {
          de: 'Wir outen niemanden ohne Einverständnis.',
          en: 'We never out anyone without their consent.',
          nl: 'We outen niemand zonder toestemming.',
          es: 'No sacamos a nadie del armario sin su consentimiento.',
          da: 'Vi outer aldrig nogen uden samtykke.',
          sv: 'Vi outar aldrig någon utan samtycke.',
          pt: 'Nunca expomos ninguém sem consentimento.',
        },
      },
      {
        id: 'posts',
        text: {
          de: 'In sozialen Medien posten wir nur, was für alle Abgebildeten und Erwähnten okay ist.',
          en: 'On social media we only post what’s okay with everyone shown or mentioned.',
          nl: 'Op social media plaatsen we alleen wat oké is voor iedereen die te zien is of genoemd wordt.',
          es: 'En redes solo publicamos lo que le parece bien a quien aparece o se menciona.',
          da: 'På sociale medier poster vi kun det, som er okay for alle, der vises eller nævnes.',
          sv: 'På sociala medier lägger vi bara upp det som är okej för alla som syns eller nämns.',
          pt: 'Nas redes sociais, só postamos o que está ok para quem aparece ou é citado.',
        },
      },
    ],
  },
  {
    id: 'conflict',
    label: { de: 'Eifersucht & Streit', en: 'Jealousy & conflict', nl: 'Jaloezie & ruzie', es: 'Celos y conflictos', da: 'Jalousi og konflikter', sv: 'Svartsjuka och konflikter', pt: 'Ciúme e conflitos' },
    options: [
      {
        id: 'jealousy',
        text: {
          de: 'Wir sprechen Eifersucht an, ohne uns Vorwürfe zu machen.',
          en: 'We bring up jealousy without blaming each other.',
          nl: 'We maken jaloezie bespreekbaar zonder elkaar verwijten te maken.',
          es: 'Hablamos de los celos sin reproches.',
          da: 'Vi taler om jalousi uden at bebrejde hinanden.',
          sv: 'Vi tar upp svartsjuka utan att skuldbelägga varandra.',
          pt: 'Falamos sobre ciúme sem culpar um ao outro.',
        },
      },
      {
        id: 'pause',
        text: {
          de: 'Im Streit darf jede Person eine Pause nehmen und sagt dazu, wann es weitergeht.',
          en: 'In an argument, anyone can take a break – and says when we’ll continue.',
          nl: 'Bij ruzie mag iedereen een pauze nemen en zegt erbij wanneer we verder praten.',
          es: 'En una discusión, cualquiera puede pedir una pausa y decir cuándo seguimos.',
          da: 'I en konflikt må alle tage en pause – og siger, hvornår vi fortsætter.',
          sv: 'I ett bråk får alla ta en paus – och säger när vi fortsätter.',
          pt: 'Em uma briga, qualquer pessoa pode pedir uma pausa e diz quando retomamos.',
        },
      },
      {
        id: 'extra',
        text: {
          de: 'Wem es nicht gut geht, darf um extra Zeit und Nähe bitten.',
          en: 'Anyone who’s struggling can ask for extra time and closeness.',
          nl: 'Wie het moeilijk heeft, mag om extra tijd en nabijheid vragen.',
          es: 'Quien lo esté pasando mal puede pedir más tiempo y cercanía.',
          da: 'Den, der har det svært, må bede om ekstra tid og nærhed.',
          sv: 'Den som har det svårt får be om extra tid och närhet.',
          pt: 'Quem não está bem pode pedir mais tempo e carinho.',
        },
      },
    ],
  },
  {
    id: 'money',
    label: { de: 'Geld', en: 'Money', nl: 'Geld', es: 'Dinero', da: 'Penge', sv: 'Pengar', pt: 'Dinheiro' },
    options: [
      {
        id: 'own',
        text: {
          de: 'Dates bezahlen wir aus eigenem Geld, nicht aus der gemeinsamen Kasse.',
          en: 'We pay for dates with our own money, not from shared funds.',
          nl: 'Dates betalen we van ons eigen geld, niet uit de gezamenlijke pot.',
          es: 'Pagamos las citas con nuestro propio dinero, no con el fondo común.',
          da: 'Vi betaler dates af egne penge, ikke af fælleskassen.',
          sv: 'Vi betalar dejter med egna pengar, inte ur den gemensamma kassan.',
          pt: 'Pagamos os encontros com o próprio dinheiro, não com o dinheiro em comum.',
        },
      },
      {
        id: 'big',
        text: {
          de: 'Größere Ausgaben aus der gemeinsamen Kasse sprechen wir vorher ab.',
          en: 'We discuss larger expenses from shared funds in advance.',
          nl: 'Grotere uitgaven uit de gezamenlijke pot bespreken we vooraf.',
          es: 'Los gastos grandes del fondo común los hablamos antes.',
          da: 'Større udgifter fra fælleskassen taler vi om på forhånd.',
          sv: 'Större utgifter ur den gemensamma kassan pratar vi om i förväg.',
          pt: 'Gastos maiores com o dinheiro em comum são conversados antes.',
        },
      },
    ],
  },
  {
    id: 'change',
    label: { de: 'Wenn sich etwas ändert', en: 'When things change', nl: 'Als er iets verandert', es: 'Cuando algo cambia', da: 'Når noget ændrer sig', sv: 'När något förändras', pt: 'Quando algo muda' },
    options: [
      {
        id: 'anytime',
        text: {
          de: 'Jede Person darf jederzeit darum bitten, eine Vereinbarung neu zu besprechen.',
          en: 'Anyone can ask to revisit an agreement at any time.',
          nl: 'Iedereen mag op elk moment vragen om een afspraak opnieuw te bespreken.',
          es: 'Cualquiera puede pedir en cualquier momento revisar un acuerdo.',
          da: 'Alle må til enhver tid bede om at tale en aftale igennem igen.',
          sv: 'Alla får när som helst be om att ta upp en överenskommelse på nytt.',
          pt: 'Qualquer pessoa pode pedir, a qualquer momento, para rever um acordo.',
        },
      },
      {
        id: 'broken',
        text: {
          de: 'Wer eine Vereinbarung nicht eingehalten hat, sagt es zeitnah von sich aus.',
          en: 'Whoever didn’t keep an agreement says so soon, without being asked.',
          nl: 'Wie zich niet aan een afspraak heeft gehouden, zegt dat snel en uit zichzelf.',
          es: 'Quien no haya cumplido un acuerdo lo dice pronto y por iniciativa propia.',
          da: 'Den, der ikke har holdt en aftale, siger det hurtigt og af sig selv.',
          sv: 'Den som inte har hållit en överenskommelse berättar det snart och självmant.',
          pt: 'Quem não cumpriu um acordo conta logo, por iniciativa própria.',
        },
      },
      {
        id: 'affected',
        text: {
          de: 'Wen eine Vereinbarung direkt betrifft, der darf mitreden.',
          en: 'Anyone directly affected by an agreement gets a say in it.',
          nl: 'Wie direct door een afspraak geraakt wordt, mag meepraten.',
          es: 'Las personas a las que un acuerdo afecta directamente pueden opinar sobre él.',
          da: 'Alle, der bliver direkte berørt af en aftale, har noget at skulle have sagt.',
          sv: 'Den som direkt berörs av en överenskommelse får vara med och påverka den.',
          pt: 'Quem é afetado diretamente por um acordo participa da conversa.',
        },
      },
    ],
  },
];

/** Themen mit Texten in einer Sprache – das, was die Komponente rendert. */
export function agreementTopics(lang: Lang) {
  return AGREEMENT_TOPICS.map((t) => ({
    id: t.id,
    label: t.label[lang],
    options: t.options.map((o) => ({ id: o.id, text: o.text[lang] })),
  }));
}
