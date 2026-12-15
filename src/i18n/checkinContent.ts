import type { Lang } from './ui';
import type { ToolPageContent } from './toolPage';

/**
 * Texte und Fragen des Check-in-Generators, alle 7 Sprachen. Ablauf und
 * Haltung wie im Artikel "check-ins-polyamory": erst das Gute, dann
 * Beduerfnisse statt Vorwuerfe, am Ende genau eine Absprache.
 */
export interface CheckinStrings {
  frameTitle: string;
  namesLabel: string;
  namesPlaceholder: string;
  lengthLabel: string;
  /** "{n}" wird ersetzt */
  minutes: string;
  nextLabel: string;
  /** ohne Termin, 1, 2, 4 Wochen */
  nextOptions: [string, string, string, string];
  topicsTitle: string;
  topicsHelp: string;
  showQuestions: string;
  ownLabel: string;
  ownPlaceholder: string;
  resultTitle: string;
  shuffle: string;
  swap: string;
  docTitle: string;
  stepNames: [string, string, string, string];
  agreed: string;
  /** "{date}" wird ersetzt */
  nextOn: string;
  arrive: string[];
  look: string[];
  close: string[];
}

export interface CheckinTopic {
  label: string;
  questions: string[];
}

export interface CheckinContent extends ToolPageContent {
  tool: CheckinStrings;
  /** Reihenfolge: Zeit, Gefuehle, Naehe, Vereinbarungen, Netzwerk, Zukunft */
  topics: CheckinTopic[];
}

export const CHECKIN_CONTENT: Record<Lang, CheckinContent> = {
  de: {
    title: 'Beziehungs-Check-in: Leitfaden mit Fragen erstellen | Roster',
    description: 'Stellt euch euren Beziehungs-Check-in zusammen: Zeit und Themen wählen, passende Fragen ziehen, als PDF sichern. Kostenlos und ohne Konto.',
    breadcrumb: 'Check-in-Generator',
    h1: 'Beziehungs-Check-in-Generator',
    lede: 'Ein gutes Gespräch braucht keinen Anlass, nur einen Rahmen. Wählt Zeit und Themen, und ihr bekommt einen Leitfaden mit passenden Fragen. Für eine Beziehung oder mehrere.',
    tool: {
      frameTitle: 'Der Rahmen',
      namesLabel: 'Für wen? (optional)',
      namesPlaceholder: 'z. B. Alex & Sam',
      lengthLabel: 'Wie viel Zeit habt ihr?',
      minutes: '{n} Minuten',
      nextLabel: 'Wann ist der nächste Check-in?',
      nextOptions: ['Ohne Termin', 'In 1 Woche', 'In 2 Wochen', 'In 4 Wochen'],
      topicsTitle: 'Eure Themen',
      topicsHelp: 'Zwei oder drei reichen. Der Rest hat beim nächsten Mal Platz.',
      showQuestions: 'Fragen ansehen',
      ownLabel: 'Eigene Frage',
      ownPlaceholder: 'Was willst du ansprechen?',
      resultTitle: 'Euer Leitfaden',
      shuffle: 'Neue Fragen',
      swap: 'Frage tauschen',
      docTitle: 'Unser Check-in',
      stepNames: ['Ankommen', 'Rückblick', 'Eure Themen', 'Absprache'],
      agreed: 'Eine Sache, die wir bis zum nächsten Mal ausprobieren:',
      nextOn: 'Nächster Check-in: {date}',
      arrive: [
        'Wie geht es dir gerade, ganz unabhängig von uns?',
        'Was hat dich diese Woche am meisten beschäftigt?',
        'Wie viel Energie bringst du heute mit, und was brauchst du für dieses Gespräch?',
      ],
      look: [
        'Welcher Moment mit mir hat sich zuletzt richtig gut angefühlt?',
        'Wofür möchtest du mir Danke sagen?',
        'Was ist uns seit dem letzten Mal gut gelungen?',
        'Wo haben wir aneinander vorbeigeredet?',
      ],
      close: [
        'Was nehmen wir uns bis zum nächsten Mal vor?',
        'Was wäre ein kleiner Schritt, der dir guttun würde?',
        'Gibt es etwas, das ein eigenes Gespräch braucht?',
      ],
    },
    topics: [
      { label: 'Zeit und Alltag', questions: ['Passt die Menge an gemeinsamer Zeit gerade für dich?', 'Fehlt dir etwas an der Art, wie wir Zeit verbringen?', 'Was steht bei dir in den nächsten Wochen an, das ich wissen sollte?', 'Haben wir genug Zeit, in der wir nichts organisieren müssen?', 'Was im Alltag könnte ich dir leichter machen?'] },
      { label: 'Gefühle und Eifersucht', questions: ['Gab es zuletzt einen Moment, in dem du unsicher warst?', 'Was hätte dir in diesem Moment geholfen?', 'Gibt es etwas, das du schon länger ansprechen willst?', 'Woran merkst du, dass du mir wichtig bist?', 'Welches Gefühl kam bei dir in letzter Zeit zu kurz?'] },
      { label: 'Nähe und Sex', questions: ['Wann hast du dich mir zuletzt besonders nah gefühlt?', 'Welche Art von Nähe wünschst du dir gerade mehr?', 'Gibt es etwas, das du gern ausprobieren oder lieber lassen möchtest?', 'Fühlst du dich mit unseren Safer-Sex-Absprachen wohl?', 'Wie können wir leichter über Lust und Unlust sprechen?'] },
      { label: 'Vereinbarungen', questions: ['Passen unsere Absprachen noch, oder hat sich etwas verändert?', 'Welche Absprache fällt dir gerade schwer?', 'Gibt es etwas, das wir bisher nur annehmen, statt es zu klären?', 'Was möchtest du vorher wissen und was lieber nicht?', 'Welche Absprache brauchen wir nicht mehr?'] },
      { label: 'Andere Beziehungen', questions: ['Wie geht es dir gerade mit meinen anderen Beziehungen?', 'Wie viel möchtest du von meinen Dates mitbekommen?', 'Passt der Kontakt zu Metamours so für dich?', 'Fühlst du dich fair behandelt, wenn Termine kollidieren?', 'Was hilft dir an Abenden, an denen ich mit jemand anderem bin?'] },
      { label: 'Zukunft', questions: ['Was wünschst du dir für uns in den nächsten Monaten?', 'Worauf freust du dich mit mir?', 'Gibt es eine Entscheidung, die wir vor uns herschieben?', 'Wie soll sich unsere Beziehung weiterentwickeln?', 'Wobei möchtest du meine Unterstützung?'] },
    ],
    stepsTitle: 'So läuft euer Check-in ab',
    steps: [
      { title: 'Ankommen', text: 'Erzählt kurz, wie es euch geht. Das zeigt, mit welcher Stimmung ihr startet.' },
      { title: 'Rückblick', text: 'Beginnt mit dem, was gut war. Danach fällt das Schwierige leichter.' },
      { title: 'Themen', text: 'Sprecht abwechselnd und hört zu Ende zu. Es geht um Bedürfnisse, nicht um Schuld.' },
      { title: 'Absprache', text: 'Einigt euch auf eine konkrete Sache und den nächsten Termin.' },
    ],
    whyTitle: 'Was einen guten Check-in ausmacht',
    whyIntro: 'Kurz, regelmäßig und ohne Anklage: So bleibt ein Check-in etwas, auf das ihr euch einlassen könnt.',
    why: [
      { name: 'Auch wenn nichts brennt', text: 'Wer nur bei Problemen spricht, verbindet das Gespräch mit Streit. Ein fester Rhythmus nimmt den Druck raus.' },
      { name: 'Ich statt du', text: '„Ich vermisse Zeit zu zweit“ öffnet ein Gespräch. „Du hast nie Zeit“ beendet es meistens.' },
      { name: 'Vertagen ist erlaubt', text: 'Wenn ein Thema zu groß wird, bekommt es einen eigenen Termin. Ein Check-in muss nicht alles lösen.' },
    ],
    faq: [
      { q: 'Wie oft sollte man einen Beziehungs-Check-in machen?', a: 'Bei engen Alltagsbeziehungen passt oft einmal pro Woche, sonst alle zwei bis vier Wochen. Ein verlässlicher Rhythmus ist wichtiger als die Häufigkeit.' },
      { q: 'Wie lange dauert ein Check-in?', a: '15 bis 30 Minuten reichen meistens. Wenn viel liegen geblieben ist, plant 45 Minuten ein oder verschiebt ein Thema auf ein eigenes Gespräch.' },
      { q: 'Eignet sich der Leitfaden auch für monogame Beziehungen?', a: 'Ja. Lasst das Thema „Andere Beziehungen“ einfach weg. Alle übrigen Fragen passen für jede Beziehungsform.' },
      { q: 'Wie mache ich das mit mehreren Partnern?', a: 'Am besten führst du mit jeder Person ein eigenes Gespräch und erstellst dafür einen eigenen Leitfaden. Was dir jemand anvertraut, gibst du nicht ungefragt weiter.' },
      { q: 'Werden unsere Angaben gespeichert?', a: 'Nein. Der Leitfaden entsteht nur in eurem Browser, ohne Server, Cookies oder Auswertung eurer Eingaben. Sichert ihn, bevor ihr den Tab schließt.' },
    ],
    ctaTitle: 'Damit der nächste Check-in nicht untergeht',
    ctaText: 'In Roster hältst du Check-ins pro Beziehung fest und siehst im Vibe-Radar, welche Verbindung gerade Aufmerksamkeit braucht. Alles lokal auf deinem iPhone.',
    hint: { title: 'Euer Leitfaden ist fertig.', text: 'In Roster hältst du fest, was ihr besprochen habt, und behältst Check-ins mit allen im Blick, lokal auf deinem iPhone.' },
  },

  en: {
    title: 'Relationship Check-In Template: Free Generator | Roster',
    description: 'Build your own relationship check-in: choose your time and topics, get matching questions and save the template as a PDF. Free, no account.',
    breadcrumb: 'Relationship check-in template',
    h1: 'Relationship Check-In Template',
    lede: 'A good talk doesn’t need a reason, just a little structure. Pick your time and topics and get a guide with questions that fit. For one relationship or several.',
    tool: {
      frameTitle: 'The basics',
      namesLabel: 'Who is it for? (optional)',
      namesPlaceholder: 'e.g. Alex & Sam',
      lengthLabel: 'How much time do you have?',
      minutes: '{n} minutes',
      nextLabel: 'When is your next check-in?',
      nextOptions: ['No date', 'In 1 week', 'In 2 weeks', 'In 4 weeks'],
      topicsTitle: 'Your topics',
      topicsHelp: 'Two or three are enough. The rest can wait until next time.',
      showQuestions: 'See the questions',
      ownLabel: 'Your own question',
      ownPlaceholder: 'What do you want to bring up?',
      resultTitle: 'Your guide',
      shuffle: 'New questions',
      swap: 'Swap question',
      docTitle: 'Our check-in',
      stepNames: ['Arrive', 'Look back', 'Your topics', 'Agree on one thing'],
      agreed: 'One thing we’ll try before next time:',
      nextOn: 'Next check-in: {date}',
      arrive: [
        'How are you right now, apart from us?',
        'What’s been on your mind most this week?',
        'How much energy do you have today, and what do you need for this talk?',
      ],
      look: [
        'Which recent moment with me felt really good?',
        'What would you like to thank me for?',
        'What have we done well since last time?',
        'Where did we talk past each other?',
      ],
      close: [
        'What do we want to do before next time?',
        'What’s one small step that would feel good to you?',
        'Is there anything that needs a conversation of its own?',
      ],
    },
    topics: [
      { label: 'Time and everyday life', questions: ['Does the amount of time we spend together work for you right now?', 'Is anything missing in how we spend our time?', 'What’s coming up for you in the next few weeks that I should know about?', 'Do we get enough time when we don’t have to organize anything?', 'What could I make easier for you day to day?'] },
      { label: 'Feelings and jealousy', questions: ['Was there a moment recently when you felt insecure?', 'What would have helped you in that moment?', 'Is there something you’ve been meaning to bring up?', 'What makes you feel that you matter to me?', 'Which feeling hasn’t had enough room lately?'] },
      { label: 'Intimacy and sex', questions: ['When did you last feel especially close to me?', 'What kind of closeness would you like more of right now?', 'Is there anything you’d like to try, or would rather stop doing?', 'Do you feel good about our safer sex agreements?', 'How can we make it easier to talk about wanting and not wanting?'] },
      { label: 'Agreements', questions: ['Do our agreements still fit, or has something changed?', 'Which agreement is hard for you at the moment?', 'Is there something we’re assuming instead of discussing?', 'What do you want to know beforehand, and what would you rather not hear?', 'Which agreement don’t we need anymore?'] },
      { label: 'Other relationships', questions: ['How are you feeling about my other relationships at the moment?', 'How much do you want to hear about my dates?', 'Does the contact with metamours work for you the way it is?', 'Do you feel treated fairly when plans clash?', 'What helps you on evenings when I’m with someone else?'] },
      { label: 'The future', questions: ['What do you want for us in the next few months?', 'What are you looking forward to doing with me?', 'Is there a decision we keep putting off?', 'How would you like our relationship to grow?', 'Where would you like my support?'] },
    ],
    stepsTitle: 'How your check-in works',
    steps: [
      { title: 'Arrive', text: 'Briefly share how you’re doing, so you both know what mood you’re starting from.' },
      { title: 'Look back', text: 'Start with what went well. It makes the harder parts easier.' },
      { title: 'Talk', text: 'Take turns and let each other finish. It’s about needs, not blame.' },
      { title: 'Agree', text: 'Settle on one concrete thing and the date of your next check-in.' },
    ],
    whyTitle: 'What makes a good check-in',
    whyIntro: 'Short, regular and free of blame: that’s how a check-in stays something you’re both willing to do.',
    why: [
      { name: 'Even when all is well', text: 'If you only talk when there’s a problem, talking starts to mean trouble. A steady rhythm takes the pressure off.' },
      { name: '“I” instead of “you”', text: '“I miss having time with you” opens a conversation. “You never have time” usually ends one.' },
      { name: 'It’s fine to postpone', text: 'If a topic gets too big, give it its own date. A check-in doesn’t have to solve everything.' },
    ],
    faq: [
      { q: 'How often should you have a relationship check-in?', a: 'Once a week often works for partners who share daily life, and every two to four weeks for others. A reliable rhythm matters more than how often you do it.' },
      { q: 'How long should a check-in take?', a: '15 to 30 minutes is usually enough. If a lot has piled up, plan 45 minutes or move one topic to its own conversation.' },
      { q: 'Does the template work for monogamous couples?', a: 'Yes. Just leave out the topic “Other relationships”. All the other questions work for any kind of relationship.' },
      { q: 'What if I have more than one partner?', a: 'It’s best to have a separate conversation with each person and create a guide for each. Don’t pass on what someone told you in confidence without asking.' },
      { q: 'Do you store what we enter?', a: 'No. The guide is created in your browser, with no server, no cookies and no analytics on what you enter. Save it before you close the tab.' },
    ],
    ctaTitle: 'Don’t let the next check-in slip',
    ctaText: 'In Roster you can log check-ins for each relationship and see in the vibe radar which connection needs attention. All stored locally on your iPhone.',
    hint: { title: 'Your guide is ready.', text: 'Use Roster to note what you talked about and keep track of check-ins with everyone, stored locally on your iPhone.' },
  },

  nl: {
    title: 'Relatie check-in: gratis template met vragen | Roster',
    description: 'Stel je eigen relatie-check-in samen: kies tijd en thema’s, krijg passende vragen en bewaar het template als pdf. Gratis en zonder account.',
    breadcrumb: 'Relatie-check-in template',
    h1: 'Relatie-check-in: maak je eigen template',
    lede: 'Een goed gesprek heeft geen aanleiding nodig, alleen een beetje structuur. Kies tijd en thema’s en krijg een leidraad met passende vragen. Voor één relatie of meerdere.',
    tool: {
      frameTitle: 'De basis',
      namesLabel: 'Voor wie? (optioneel)',
      namesPlaceholder: 'bijv. Alex & Sam',
      lengthLabel: 'Hoeveel tijd hebben jullie?',
      minutes: '{n} minuten',
      nextLabel: 'Wanneer is de volgende check-in?',
      nextOptions: ['Geen datum', 'Over 1 week', 'Over 2 weken', 'Over 4 weken'],
      topicsTitle: 'Jullie thema’s',
      topicsHelp: 'Twee of drie zijn genoeg. De rest komt de volgende keer.',
      showQuestions: 'Bekijk de vragen',
      ownLabel: 'Eigen vraag',
      ownPlaceholder: 'Wat wil je bespreken?',
      resultTitle: 'Jullie leidraad',
      shuffle: 'Nieuwe vragen',
      swap: 'Vraag wisselen',
      docTitle: 'Onze check-in',
      stepNames: ['Aankomen', 'Terugblik', 'Jullie thema’s', 'Afspraak'],
      agreed: 'Eén ding dat we tot de volgende keer proberen:',
      nextOn: 'Volgende check-in: {date}',
      arrive: [
        'Hoe gaat het nu met je, los van ons?',
        'Wat hield je deze week het meest bezig?',
        'Hoeveel energie heb je vandaag, en wat heb je nodig voor dit gesprek?',
      ],
      look: [
        'Welk moment met mij voelde laatst echt goed?',
        'Waarvoor wil je me bedanken?',
        'Wat hebben we sinds de vorige keer goed gedaan?',
        'Waar praatten we langs elkaar heen?',
      ],
      close: [
        'Wat nemen we ons voor tot de volgende keer?',
        'Welke kleine stap zou jou goeddoen?',
        'Is er iets dat een eigen gesprek nodig heeft?',
      ],
    },
    topics: [
      { label: 'Tijd en dagelijks leven', questions: ['Is de hoeveelheid tijd samen nu goed voor jou?', 'Mis je iets in hoe we onze tijd doorbrengen?', 'Wat komt er de komende weken bij jou op je af dat ik moet weten?', 'Hebben we genoeg tijd waarin we niets hoeven te regelen?', 'Wat kan ik in het dagelijks leven makkelijker voor je maken?'] },
      { label: 'Gevoelens en jaloezie', questions: ['Was er laatst een moment waarop je onzeker was?', 'Wat had je op dat moment geholpen?', 'Is er iets dat je al langer wilt bespreken?', 'Waaraan merk je dat je belangrijk voor me bent?', 'Welk gevoel kreeg de laatste tijd te weinig ruimte?'] },
      { label: 'Intimiteit en seks', questions: ['Wanneer voelde je je voor het laatst heel dicht bij mij?', 'Van welke vorm van nabijheid wil je nu graag meer?', 'Is er iets dat je wilt proberen of juist liever niet meer doet?', 'Voel je je goed bij onze afspraken over veilige seks?', 'Hoe kunnen we makkelijker praten over wel of geen zin hebben?'] },
      { label: 'Afspraken', questions: ['Kloppen onze afspraken nog, of is er iets veranderd?', 'Welke afspraak vind je nu moeilijk?', 'Is er iets waar we van uitgaan zonder het te hebben besproken?', 'Wat wil je vooraf weten, en wat liever niet?', 'Welke afspraak hebben we niet meer nodig?'] },
      { label: 'Andere relaties', questions: ['Hoe voel je je op dit moment bij mijn andere relaties?', 'Hoeveel wil je over mijn dates horen?', 'Is het contact met metamours zo goed voor jou?', 'Voel je je eerlijk behandeld als plannen botsen?', 'Wat helpt je op avonden dat ik bij iemand anders ben?'] },
      { label: 'Toekomst', questions: ['Wat wens je voor ons in de komende maanden?', 'Waar kijk je samen met mij naar uit?', 'Is er een beslissing die we voor ons uit schuiven?', 'Hoe wil je dat onze relatie zich ontwikkelt?', 'Waarbij wil je graag mijn steun?'] },
    ],
    stepsTitle: 'Zo verloopt jullie check-in',
    steps: [
      { title: 'Aankomen', text: 'Vertel kort hoe het met je gaat, zodat jullie weten met welke stemming je begint.' },
      { title: 'Terugblik', text: 'Begin met wat goed ging. Dan wordt het lastige makkelijker.' },
      { title: 'Thema’s', text: 'Praat om de beurt en laat elkaar uitpraten. Het gaat om behoeften, niet om schuld.' },
      { title: 'Afspraak', text: 'Kies samen één concreet ding en de datum van de volgende check-in.' },
    ],
    whyTitle: 'Wat een goede check-in is',
    whyIntro: 'Kort, regelmatig en zonder verwijten: zo blijft een check-in iets waar jullie allebei zin in houden.',
    why: [
      { name: 'Ook als er niets speelt', text: 'Wie alleen bij problemen praat, gaat praten met ruzie verbinden. Een vast ritme haalt de druk eraf.' },
      { name: 'Ik in plaats van jij', text: '‘Ik mis tijd samen’ opent een gesprek. ‘Jij hebt nooit tijd’ maakt er meestal een eind aan.' },
      { name: 'Uitstellen mag', text: 'Wordt een thema te groot, geef het dan een eigen moment. Een check-in hoeft niet alles op te lossen.' },
    ],
    faq: [
      { q: 'Hoe vaak doe je een relatie-check-in?', a: 'Voor partners die het dagelijks leven delen werkt één keer per week vaak goed, anders elke twee tot vier weken. Een vast ritme is belangrijker dan hoe vaak.' },
      { q: 'Hoelang duurt een check-in?', a: '15 tot 30 minuten is meestal genoeg. Is er veel blijven liggen, plan dan 45 minuten of geef één thema een eigen gesprek.' },
      { q: 'Werkt het template ook voor monogame relaties?', a: 'Ja. Laat het thema ‘Andere relaties’ gewoon weg. Alle andere vragen passen bij elke relatievorm.' },
      { q: 'Hoe doe ik dat met meerdere partners?', a: 'Voer het liefst met iedere persoon een eigen gesprek en maak daar een eigen leidraad voor. Wat iemand je toevertrouwt, vertel je niet zonder te vragen door.' },
      { q: 'Worden onze gegevens opgeslagen?', a: 'Nee. De leidraad ontstaat in jullie browser, zonder server, cookies of analyse van wat jullie invullen. Bewaar hem voordat je het tabblad sluit.' },
    ],
    ctaTitle: 'Vergeet de volgende check-in niet',
    ctaText: 'In Roster leg je check-ins per relatie vast en zie je in de vibe-radar welke connectie aandacht nodig heeft. Alles lokaal op je iPhone.',
    hint: { title: 'Jullie leidraad is klaar.', text: 'In Roster leg je vast wat jullie bespraken en houd je check-ins met iedereen bij, lokaal op je iPhone.' },
  },

  es: {
    title: 'Check-in de pareja: plantilla gratis con preguntas | Roster',
    description: 'Cread vuestro check-in de pareja: elegid tiempo y temas, recibid preguntas que encajen y guardad la plantilla en PDF. Gratis y sin cuenta.',
    breadcrumb: 'Plantilla de check-in de pareja',
    h1: 'Plantilla de check-in de pareja',
    lede: 'Una buena conversación no necesita un motivo, solo un poco de estructura. Elegid tiempo y temas y tendréis una guía con preguntas. Para una relación o varias.',
    tool: {
      frameTitle: 'Lo básico',
      namesLabel: '¿Para quién? (opcional)',
      namesPlaceholder: 'p. ej. Alex y Sam',
      lengthLabel: '¿Cuánto tiempo tenéis?',
      minutes: '{n} minutos',
      nextLabel: '¿Cuándo es el próximo check-in?',
      nextOptions: ['Sin fecha', 'En 1 semana', 'En 2 semanas', 'En 4 semanas'],
      topicsTitle: 'Vuestros temas',
      topicsHelp: 'Con dos o tres basta. El resto puede esperar a la próxima vez.',
      showQuestions: 'Ver las preguntas',
      ownLabel: 'Tu propia pregunta',
      ownPlaceholder: '¿De qué quieres hablar?',
      resultTitle: 'Vuestra guía',
      shuffle: 'Otras preguntas',
      swap: 'Cambiar pregunta',
      docTitle: 'Nuestro check-in',
      stepNames: ['Llegar', 'Mirar atrás', 'Vuestros temas', 'Acuerdo'],
      agreed: 'Una cosa que probaremos hasta la próxima vez:',
      nextOn: 'Próximo check-in: {date}',
      arrive: [
        '¿Cómo estás ahora mismo, más allá de nuestra relación?',
        '¿Qué es lo que más te ha ocupado la cabeza esta semana?',
        '¿Con cuánta energía llegas hoy y qué necesitas para esta conversación?',
      ],
      look: [
        '¿Qué momento reciente conmigo te sentó realmente bien?',
        '¿Por qué te gustaría darme las gracias?',
        '¿Qué hemos hecho bien desde la última vez?',
        '¿En qué no nos hemos entendido?',
      ],
      close: [
        '¿Qué nos proponemos hasta la próxima vez?',
        '¿Qué pequeño paso te sentaría bien?',
        '¿Hay algo que necesite una conversación aparte?',
      ],
    },
    topics: [
      { label: 'Tiempo y día a día', questions: ['¿Te va bien ahora la cantidad de tiempo que compartimos?', '¿Echas algo en falta en nuestra forma de pasar el tiempo?', '¿Qué tienes en las próximas semanas que yo debería saber?', '¿Tenemos suficiente tiempo en el que no haya que organizar nada?', '¿Qué podría hacerte más fácil en el día a día?'] },
      { label: 'Emociones y celos', questions: ['¿Ha habido hace poco algún momento de inseguridad?', '¿Qué te habría ayudado en ese momento?', '¿Hay algo que llevas tiempo queriendo comentar?', '¿En qué notas que me importas?', '¿Qué emoción ha tenido poco espacio últimamente?'] },
      { label: 'Intimidad y sexo', questions: ['¿Cuándo sentiste por última vez mucha cercanía conmigo?', '¿De qué tipo de cercanía te gustaría tener más ahora?', '¿Hay algo que te gustaría probar o que prefieres dejar de hacer?', '¿Te sientes bien con nuestros acuerdos de sexo seguro?', '¿Cómo podemos hablar con más facilidad de cuándo hay ganas y cuándo no?'] },
      { label: 'Acuerdos', questions: ['¿Siguen encajando nuestros acuerdos o ha cambiado algo?', '¿Qué acuerdo te cuesta en este momento?', '¿Hay algo que damos por hecho en lugar de hablarlo?', '¿Qué quieres saber antes y qué prefieres no saber?', '¿Qué acuerdo ya no necesitamos?'] },
      { label: 'Otras relaciones', questions: ['¿Cómo llevas ahora mis otras relaciones?', '¿Cuánto quieres saber de mis citas?', '¿Te va bien el contacto con metamores tal como es?', '¿Sientes un trato justo cuando los planes chocan?', '¿Qué te ayuda las noches en que estoy con otra persona?'] },
      { label: 'Futuro', questions: ['¿Qué deseas para nuestra relación en los próximos meses?', '¿Qué te hace ilusión hacer conmigo?', '¿Hay alguna decisión que vamos aplazando?', '¿Cómo te gustaría que evolucionara nuestra relación?', '¿En qué te gustaría tener mi apoyo?'] },
    ],
    stepsTitle: 'Cómo va vuestro check-in',
    steps: [
      { title: 'Llegar', text: 'Contad brevemente cómo estáis, para saber con qué ánimo empezáis.' },
      { title: 'Mirar atrás', text: 'Empezad por lo que fue bien. Así cuesta menos lo difícil.' },
      { title: 'Hablar', text: 'Por turnos y dejando terminar. Se trata de necesidades, no de culpas.' },
      { title: 'Acordar', text: 'Elegid una sola cosa concreta y la fecha del próximo check-in.' },
    ],
    whyTitle: 'Qué hace bueno un check-in',
    whyIntro: 'Breve, regular y sin reproches: así un check-in sigue siendo algo que apetece hacer.',
    why: [
      { name: 'También cuando todo va bien', text: 'Si solo habláis cuando hay problemas, hablar acaba sonando a pelea. Un ritmo fijo quita presión.' },
      { name: 'Yo en lugar de tú', text: '«Echo de menos tiempo contigo» abre una conversación. «Nunca tienes tiempo» suele cerrarla.' },
      { name: 'Se puede aplazar', text: 'Si un tema se hace demasiado grande, dadle su propio momento. Un check-in no tiene que resolverlo todo.' },
    ],
    faq: [
      { q: '¿Cada cuánto conviene hacer un check-in de pareja?', a: 'Si compartís el día a día, una vez por semana suele ir bien; si no, cada dos a cuatro semanas. Que el ritmo sea fiable importa más que la frecuencia.' },
      { q: '¿Cuánto dura un check-in?', a: 'Suelen bastar de 15 a 30 minutos. Si se ha acumulado mucho, reservad 45 minutos o dejad un tema para otra conversación.' },
      { q: '¿Sirve la plantilla para parejas monógamas?', a: 'Sí. Basta con dejar fuera el tema «Otras relaciones». Las demás preguntas valen para cualquier tipo de relación.' },
      { q: '¿Y si tengo varias parejas?', a: 'Lo mejor es tener una conversación con cada persona y crear una guía para cada una. No cuentes a otras personas lo que alguien te ha confiado sin preguntar antes.' },
      { q: '¿Se guardan nuestros datos?', a: 'No. La guía se crea en vuestro navegador, sin servidor, sin cookies y sin analizar lo que escribís. Guardadla antes de cerrar la pestaña.' },
    ],
    ctaTitle: 'Que no se os pase el próximo check-in',
    ctaText: 'En Roster registras los check-ins de cada relación y ves en el Radar de Vibra qué vínculo necesita atención. Todo en local en tu iPhone.',
    hint: { title: 'Vuestra guía está lista.', text: 'En Roster apuntas lo que habéis hablado y llevas al día los check-ins con cada persona, en local en tu iPhone.' },
  },

  da: {
    title: 'Parforholds-check-in: gratis skabelon med spørgsmål | Roster',
    description: 'Sammensæt jeres eget check-in: vælg tid og emner, få spørgsmål, der passer, og gem skabelonen som PDF. Gratis og uden konto.',
    breadcrumb: 'Skabelon til check-in',
    h1: 'Skabelon til check-in i forholdet',
    lede: 'En god samtale kræver ikke en anledning, bare lidt struktur. Vælg tid og emner, og få en guide med spørgsmål, der passer. Til ét forhold eller flere.',
    tool: {
      frameTitle: 'Rammen',
      namesLabel: 'Til hvem? (valgfrit)',
      namesPlaceholder: 'f.eks. Alex & Sam',
      lengthLabel: 'Hvor meget tid har I?',
      minutes: '{n} minutter',
      nextLabel: 'Hvornår er næste check-in?',
      nextOptions: ['Uden dato', 'Om 1 uge', 'Om 2 uger', 'Om 4 uger'],
      topicsTitle: 'Jeres emner',
      topicsHelp: 'To eller tre er nok. Resten kan vente til næste gang.',
      showQuestions: 'Se spørgsmålene',
      ownLabel: 'Dit eget spørgsmål',
      ownPlaceholder: 'Hvad vil du tage op?',
      resultTitle: 'Jeres guide',
      shuffle: 'Nye spørgsmål',
      swap: 'Skift spørgsmål',
      docTitle: 'Vores check-in',
      stepNames: ['Ankomst', 'Se tilbage', 'Jeres emner', 'Aftale'],
      agreed: 'Én ting, vi prøver indtil næste gang:',
      nextOn: 'Næste check-in: {date}',
      arrive: [
        'Hvordan har du det lige nu, uafhængigt af os?',
        'Hvad har fyldt mest for dig i denne uge?',
        'Hvor meget energi har du i dag, og hvad har du brug for i denne samtale?',
      ],
      look: [
        'Hvilket øjeblik med mig føltes rigtig godt for nylig?',
        'Hvad vil du gerne sige tak til mig for?',
        'Hvad har vi gjort godt siden sidst?',
        'Hvor talte vi forbi hinanden?',
      ],
      close: [
        'Hvad vil vi gøre inden næste gang?',
        'Hvilket lille skridt ville gøre dig godt?',
        'Er der noget, der kræver sin egen samtale?',
      ],
    },
    topics: [
      { label: 'Tid og hverdag', questions: ['Passer mængden af tid sammen dig lige nu?', 'Mangler du noget i den måde, vi bruger tiden på?', 'Hvad sker der hos dig de næste uger, som jeg bør vide?', 'Har vi nok tid, hvor vi ikke skal organisere noget?', 'Hvad kunne jeg gøre lettere for dig i hverdagen?'] },
      { label: 'Følelser og jalousi', questions: ['Var der for nylig et øjeblik, hvor du følte dig usikker?', 'Hvad ville have hjulpet dig i det øjeblik?', 'Er der noget, du længe har villet tage op?', 'Hvordan mærker du, at du er vigtig for mig?', 'Hvilken følelse har fået for lidt plads på det seneste?'] },
      { label: 'Nærhed og sex', questions: ['Hvornår følte du dig sidst særligt tæt på mig?', 'Hvilken slags nærhed vil du gerne have mere af lige nu?', 'Er der noget, du gerne vil prøve eller hellere vil lade være med?', 'Har du det godt med vores aftaler om sikker sex?', 'Hvordan kan vi lettere tale om lyst og manglende lyst?'] },
      { label: 'Aftaler', questions: ['Passer vores aftaler stadig, eller har noget ændret sig?', 'Hvilken aftale er svær for dig lige nu?', 'Er der noget, vi går ud fra i stedet for at tale om det?', 'Hvad vil du gerne vide på forhånd, og hvad vil du helst være fri for?', 'Hvilken aftale har vi ikke længere brug for?'] },
      { label: 'Andre forhold', questions: ['Hvordan har du det lige nu med mine andre forhold?', 'Hvor meget vil du gerne høre om mine dates?', 'Passer kontakten til metamours dig, som den er?', 'Føler du dig fair behandlet, når planer kolliderer?', 'Hvad hjælper dig de aftener, hvor jeg er sammen med en anden?'] },
      { label: 'Fremtiden', questions: ['Hvad ønsker du for os de næste måneder?', 'Hvad glæder du dig til sammen med mig?', 'Er der en beslutning, vi bliver ved med at udskyde?', 'Hvordan vil du gerne have, at vores forhold udvikler sig?', 'Hvad vil du gerne have min støtte til?'] },
    ],
    stepsTitle: 'Sådan foregår jeres check-in',
    steps: [
      { title: 'Ankomst', text: 'Fortæl kort, hvordan I har det, så I ved, hvilken stemning I starter med.' },
      { title: 'Se tilbage', text: 'Begynd med det, der gik godt. Så bliver det svære lettere.' },
      { title: 'Tal sammen', text: 'Skiftes til at tale, og lad hinanden tale ud. Det handler om behov, ikke om skyld.' },
      { title: 'Aftal', text: 'Bliv enige om én konkret ting og datoen for næste check-in.' },
    ],
    whyTitle: 'Hvad der gør et check-in godt',
    whyIntro: 'Kort, regelmæssigt og uden bebrejdelser: sådan bliver et check-in ved med at være noget, I har lyst til.',
    why: [
      { name: 'Også når alt er godt', text: 'Hvis I kun taler sammen ved problemer, kommer samtalen til at betyde konflikt. En fast rytme tager presset af.' },
      { name: 'Jeg i stedet for du', text: '“Jeg savner tid med dig” åbner en samtale. “Du har aldrig tid” lukker den som regel.' },
      { name: 'Det er okay at udskyde', text: 'Bliver et emne for stort, så giv det sin egen dato. Et check-in behøver ikke løse alt.' },
    ],
    faq: [
      { q: 'Hvor ofte bør man holde check-in i et forhold?', a: 'Deler I hverdag, passer én gang om ugen ofte godt, ellers hver anden til fjerde uge. En pålidelig rytme betyder mere end hyppigheden.' },
      { q: 'Hvor lang tid tager et check-in?', a: '15 til 30 minutter er som regel nok. Har der hobet sig meget op, så sæt 45 minutter af, eller flyt et emne til en samtale for sig.' },
      { q: 'Kan skabelonen bruges i monogame forhold?', a: 'Ja. Lad bare emnet “Andre forhold” være. Alle de andre spørgsmål passer til enhver form for forhold.' },
      { q: 'Hvad hvis jeg har flere partnere?', a: 'Tag helst en samtale med hver person, og lav en guide til hver. Det, nogen fortæller dig i fortrolighed, giver du ikke videre uden at spørge.' },
      { q: 'Gemmes vores oplysninger?', a: 'Nej. Guiden laves i jeres browser, uden server, cookies eller analyse af det, I skriver. Gem den, før I lukker fanen.' },
    ],
    ctaTitle: 'Så næste check-in ikke bliver glemt',
    ctaText: 'I Roster noterer du check-ins for hvert forhold og ser i vibe-radaren, hvilken forbindelse der har brug for opmærksomhed. Alt lokalt på din iPhone.',
    hint: { title: 'Jeres guide er klar.', text: 'I Roster noterer du, hvad I talte om, og holder styr på check-ins med alle, lokalt på din iPhone.' },
  },

  sv: {
    title: 'Relations-check-in: gratis mall med frågor | Roster',
    description: 'Sätt ihop er egen check-in: välj tid och ämnen, få frågor som passar och spara mallen som PDF. Gratis och utan konto.',
    breadcrumb: 'Mall för check-in',
    h1: 'Mall för check-in i relationen',
    lede: 'Ett bra samtal behöver ingen anledning, bara lite struktur. Välj tid och ämnen och få en guide med frågor som passar. För en relation eller flera.',
    tool: {
      frameTitle: 'Ramen',
      namesLabel: 'För vem? (valfritt)',
      namesPlaceholder: 't.ex. Alex & Sam',
      lengthLabel: 'Hur mycket tid har ni?',
      minutes: '{n} minuter',
      nextLabel: 'När är nästa check-in?',
      nextOptions: ['Inget datum', 'Om 1 vecka', 'Om 2 veckor', 'Om 4 veckor'],
      topicsTitle: 'Era ämnen',
      topicsHelp: 'Två eller tre räcker. Resten kan vänta till nästa gång.',
      showQuestions: 'Visa frågorna',
      ownLabel: 'Egen fråga',
      ownPlaceholder: 'Vad vill du ta upp?',
      resultTitle: 'Er guide',
      shuffle: 'Nya frågor',
      swap: 'Byt fråga',
      docTitle: 'Vår check-in',
      stepNames: ['Landa', 'Se tillbaka', 'Era ämnen', 'Överenskommelse'],
      agreed: 'En sak vi provar till nästa gång:',
      nextOn: 'Nästa check-in: {date}',
      arrive: [
        'Hur mår du just nu, bortsett från oss?',
        'Vad har upptagit dig mest den här veckan?',
        'Hur mycket energi har du i dag, och vad behöver du för det här samtalet?',
      ],
      look: [
        'Vilket ögonblick med mig kändes riktigt bra nyligen?',
        'Vad vill du tacka mig för?',
        'Vad har vi gjort bra sedan sist?',
        'Var pratade vi förbi varandra?',
      ],
      close: [
        'Vad vill vi göra till nästa gång?',
        'Vilket litet steg skulle kännas bra för dig?',
        'Finns det något som behöver ett eget samtal?',
      ],
    },
    topics: [
      { label: 'Tid och vardag', questions: ['Passar mängden tid tillsammans dig just nu?', 'Saknar du något i hur vi tillbringar tiden?', 'Vad händer hos dig de närmaste veckorna som jag bör veta?', 'Har vi tillräckligt med tid då vi inte behöver organisera något?', 'Vad kan jag göra lättare för dig i vardagen?'] },
      { label: 'Känslor och svartsjuka', questions: ['Fanns det nyligen något ögonblick då du kände dig osäker?', 'Vad hade hjälpt dig då?', 'Finns det något du länge har velat ta upp?', 'Hur märker du att du är viktig för mig?', 'Vilken känsla har fått för lite plats på sistone?'] },
      { label: 'Närhet och sex', questions: ['När kände du dig senast extra nära mig?', 'Vilken sorts närhet vill du ha mer av just nu?', 'Finns det något du vill prova eller hellre vill sluta med?', 'Känns våra överenskommelser om säkrare sex bra för dig?', 'Hur kan vi lättare prata om lust och olust?'] },
      { label: 'Överenskommelser', questions: ['Fungerar våra överenskommelser fortfarande, eller har något ändrats?', 'Vilken överenskommelse är svår för dig just nu?', 'Finns det något vi tar för givet i stället för att prata om det?', 'Vad vill du veta i förväg, och vad vill du helst slippa höra?', 'Vilken överenskommelse behöver vi inte längre?'] },
      { label: 'Andra relationer', questions: ['Hur känner du just nu inför mina andra relationer?', 'Hur mycket vill du höra om mina dejter?', 'Fungerar kontakten med metamours som den är för dig?', 'Känner du dig rättvist behandlad när planer krockar?', 'Vad hjälper dig de kvällar då jag är med någon annan?'] },
      { label: 'Framtiden', questions: ['Vad önskar du för oss de närmaste månaderna?', 'Vad ser du fram emot att göra med mig?', 'Finns det ett beslut vi skjuter framför oss?', 'Hur vill du att vår relation ska utvecklas?', 'Vad vill du ha mitt stöd med?'] },
    ],
    stepsTitle: 'Så går er check-in till',
    steps: [
      { title: 'Landa', text: 'Berätta kort hur ni mår, så vet ni vilken stämning ni börjar med.' },
      { title: 'Se tillbaka', text: 'Börja med det som gick bra. Då blir det svåra lättare.' },
      { title: 'Prata', text: 'Turas om och låt varandra prata till punkt. Det handlar om behov, inte om skuld.' },
      { title: 'Kom överens', text: 'Bestäm en enda konkret sak och datum för nästa check-in.' },
    ],
    whyTitle: 'Vad som gör en check-in bra',
    whyIntro: 'Kort, regelbunden och utan anklagelser: så förblir en check-in något ni båda vill göra.',
    why: [
      { name: 'Även när allt är bra', text: 'Om ni bara pratar när det finns problem börjar samtalet betyda bråk. En fast rytm tar bort pressen.' },
      { name: 'Jag i stället för du', text: '”Jag saknar tid med dig” öppnar ett samtal. ”Du har aldrig tid” avslutar det oftast.' },
      { name: 'Det är okej att skjuta upp', text: 'Blir ett ämne för stort får det en egen tid. En check-in behöver inte lösa allt.' },
    ],
    faq: [
      { q: 'Hur ofta bör man ha en check-in i relationen?', a: 'Om ni delar vardag passar en gång i veckan ofta bra, annars varannan till var fjärde vecka. En pålitlig rytm är viktigare än hur ofta.' },
      { q: 'Hur lång tid tar en check-in?', a: '15 till 30 minuter räcker oftast. Har mycket samlats på hög kan ni planera 45 minuter eller flytta ett ämne till ett eget samtal.' },
      { q: 'Fungerar mallen för monogama relationer?', a: 'Ja. Hoppa bara över ämnet ”Andra relationer”. Alla andra frågor passar för alla sorters relationer.' },
      { q: 'Hur gör jag med flera partners?', a: 'Ha helst ett eget samtal med varje person och gör en guide för varje. Det någon berättar i förtroende för du inte vidare utan att fråga.' },
      { q: 'Sparas våra uppgifter?', a: 'Nej. Guiden skapas i er webbläsare, utan server, cookies eller analys av det ni skriver. Spara den innan ni stänger fliken.' },
    ],
    ctaTitle: 'Så att nästa check-in inte glöms bort',
    ctaText: 'I Roster noterar du check-ins för varje relation och ser i vibe-radarn vilken kontakt som behöver uppmärksamhet. Allt lokalt på din iPhone.',
    hint: { title: 'Er guide är klar.', text: 'I Roster noterar du vad ni pratade om och håller koll på check-ins med alla, lokalt på din iPhone.' },
  },

  pt: {
    title: 'Check-in de relacionamento: modelo com perguntas | Roster',
    description: 'Montem o check-in de vocês: escolham tempo e temas, recebam perguntas que combinam e salvem o modelo em PDF. Grátis e sem conta.',
    breadcrumb: 'Modelo de check-in',
    h1: 'Modelo de check-in de relacionamento',
    lede: 'Uma boa conversa não precisa de motivo, só de um pouco de estrutura. Escolham tempo e temas e recebam um roteiro com perguntas. Para um relacionamento ou vários.',
    tool: {
      frameTitle: 'O básico',
      namesLabel: 'Para quem? (opcional)',
      namesPlaceholder: 'ex.: Alex e Sam',
      lengthLabel: 'Quanto tempo vocês têm?',
      minutes: '{n} minutos',
      nextLabel: 'Quando é o próximo check-in?',
      nextOptions: ['Sem data', 'Em 1 semana', 'Em 2 semanas', 'Em 4 semanas'],
      topicsTitle: 'Temas de vocês',
      topicsHelp: 'Dois ou três bastam. O resto fica para a próxima vez.',
      showQuestions: 'Ver as perguntas',
      ownLabel: 'Sua própria pergunta',
      ownPlaceholder: 'Sobre o que você quer falar?',
      resultTitle: 'Roteiro de vocês',
      shuffle: 'Novas perguntas',
      swap: 'Trocar pergunta',
      docTitle: 'Nosso check-in',
      stepNames: ['Chegar', 'Olhar para trás', 'Temas de vocês', 'Combinado'],
      agreed: 'Uma coisa que vamos tentar até a próxima vez:',
      nextOn: 'Próximo check-in: {date}',
      arrive: [
        'Como você está agora, para além da nossa relação?',
        'O que mais ocupou sua cabeça esta semana?',
        'Com quanta energia você chega hoje e do que precisa para esta conversa?',
      ],
      look: [
        'Que momento recente comigo foi realmente bom para você?',
        'Pelo que você gostaria de me agradecer?',
        'O que fizemos bem desde a última vez?',
        'Em que ponto não nos entendemos?',
      ],
      close: [
        'O que queremos fazer até a próxima vez?',
        'Que pequeno passo faria bem a você?',
        'Existe algo que precisa de uma conversa só para isso?',
      ],
    },
    topics: [
      { label: 'Tempo e dia a dia', questions: ['A quantidade de tempo que passamos juntos está boa para você?', 'Falta alguma coisa na forma como passamos o tempo?', 'O que vem por aí nas suas próximas semanas que eu deveria saber?', 'Temos tempo suficiente sem precisar organizar nada?', 'O que eu poderia facilitar no seu dia a dia?'] },
      { label: 'Sentimentos e ciúme', questions: ['Houve algum momento recente de insegurança?', 'O que teria ajudado você naquele momento?', 'Existe algo que você quer falar há algum tempo?', 'Como você percebe que é importante para mim?', 'Que sentimento teve pouco espaço ultimamente?'] },
      { label: 'Intimidade e sexo', questions: ['Quando você se sentiu bem perto de mim pela última vez?', 'De que tipo de proximidade você gostaria de ter mais agora?', 'Existe algo que você gostaria de experimentar ou prefere deixar de fazer?', 'Você se sente bem com nossos acordos de sexo seguro?', 'Como podemos falar com mais facilidade sobre ter ou não ter vontade?'] },
      { label: 'Acordos', questions: ['Nossos acordos ainda fazem sentido ou algo mudou?', 'Que acordo está difícil para você agora?', 'Existe algo que estamos supondo em vez de conversar?', 'O que você quer saber antes e o que prefere não saber?', 'De que acordo não precisamos mais?'] },
      { label: 'Outros relacionamentos', questions: ['Como você está se sentindo com meus outros relacionamentos?', 'Quanto você quer saber sobre meus encontros?', 'O contato com metamores está bom para você do jeito que é?', 'Você acha justo o que combinamos quando os planos se chocam?', 'O que ajuda você nas noites em que estou com outra pessoa?'] },
      { label: 'Futuro', questions: ['O que você deseja para nós nos próximos meses?', 'O que você tem vontade de fazer comigo em breve?', 'Existe alguma decisão que estamos adiando?', 'Como você gostaria que nossa relação evoluísse?', 'Em que você gostaria de ter meu apoio?'] },
    ],
    stepsTitle: 'Como funciona o check-in de vocês',
    steps: [
      { title: 'Chegar', text: 'Contem rapidamente como estão, para saber com que clima começam.' },
      { title: 'Olhar para trás', text: 'Comecem pelo que foi bom. Assim o difícil fica mais leve.' },
      { title: 'Conversar', text: 'Falem um de cada vez e deixem a outra pessoa terminar. O foco são necessidades, não culpa.' },
      { title: 'Combinar', text: 'Escolham uma única coisa concreta e a data do próximo check-in.' },
    ],
    whyTitle: 'O que faz um bom check-in',
    whyIntro: 'Curto, regular e sem acusações: assim o check-in continua sendo algo que vocês topam fazer.',
    why: [
      { name: 'Mesmo quando está tudo bem', text: 'Se vocês só conversam quando há problema, conversar vira sinônimo de briga. Um ritmo fixo tira a pressão.' },
      { name: 'Eu em vez de você', text: '“Sinto falta de tempo com você” abre a conversa. “Você nunca tem tempo” costuma encerrá-la.' },
      { name: 'Pode adiar', text: 'Se um tema ficar grande demais, marquem um momento só para ele. Um check-in não precisa resolver tudo.' },
    ],
    faq: [
      { q: 'Com que frequência fazer um check-in de relacionamento?', a: 'Para quem divide o dia a dia, uma vez por semana costuma funcionar; nos outros casos, a cada duas a quatro semanas. Um ritmo confiável importa mais do que a frequência.' },
      { q: 'Quanto tempo dura um check-in?', a: 'De 15 a 30 minutos costumam bastar. Se muita coisa se acumulou, reservem 45 minutos ou deixem um tema para outra conversa.' },
      { q: 'O modelo serve para relacionamentos monogâmicos?', a: 'Sim. É só deixar de fora o tema “Outros relacionamentos”. Todas as outras perguntas servem para qualquer tipo de relação.' },
      { q: 'E se eu tiver mais de um relacionamento?', a: 'O melhor é ter uma conversa com cada pessoa e criar um roteiro para cada uma. Não conte a outras pessoas, sem perguntar, o que alguém confiou a você.' },
      { q: 'Nossos dados ficam salvos?', a: 'Não. O roteiro é criado no navegador de vocês, sem servidor, sem cookies e sem análise do que vocês escrevem. Salvem antes de fechar a aba.' },
    ],
    ctaTitle: 'Para o próximo check-in não passar batido',
    ctaText: 'No Roster você registra os check-ins de cada relacionamento e vê no Vibe Radar qual conexão precisa de atenção. Tudo local no seu iPhone.',
    hint: { title: 'O roteiro está pronto.', text: 'No Roster você anota o que conversaram e acompanha os check-ins com cada pessoa, tudo local no seu iPhone.' },
  },
};
