import type { Lang } from './ui';

/**
 * Punkte des Beziehungs-Menues – Struktur und alle 7 Sprachen an einem Ort.
 *
 * Jeder Punkt traegt seine Uebersetzungen als Record<Lang, string>: fehlt eine
 * Sprache, schlaegt der Typecheck fehl. So koennen die Sprachversionen nicht
 * auseinanderlaufen (gleiche Reihenfolge, gleiche IDs, gleiche Anzahl).
 *
 * Eigene Formulierungen – bewusst keine Kopie bekannter Vorlagen.
 */
type L = Record<Lang, string>;

export interface MenuItemDef {
  id: string;
  label: L;
}

export interface MenuCategoryDef {
  id: string;
  label: L;
  items: MenuItemDef[];
}

export const MENU_CATEGORIES: MenuCategoryDef[] = [
  {
    id: 'feelings',
    label: {
      de: 'Gefühle & Nähe',
      en: 'Feelings & closeness',
      nl: 'Gevoelens & nabijheid',
      es: 'Sentimientos y cercanía',
      da: 'Følelser og nærhed',
      sv: 'Känslor och närhet',
      pt: 'Sentimentos e proximidade',
    },
    items: [
      {
        id: 'romance',
        label: {
          de: 'Romantische Gefühle',
          en: 'Romantic feelings',
          nl: 'Romantische gevoelens',
          es: 'Sentimientos románticos',
          da: 'Romantiske følelser',
          sv: 'Romantiska känslor',
          pt: 'Sentimentos românticos',
        },
      },
      {
        id: 'iloveyou',
        label: {
          de: '„Ich liebe dich“ sagen',
          en: 'Saying “I love you”',
          nl: '“Ik hou van je” zeggen',
          es: 'Decir «te quiero»',
          da: 'At sige “jeg elsker dig”',
          sv: 'Att säga ”jag älskar dig”',
          pt: 'Dizer “eu te amo”',
        },
      },
      {
        id: 'petnames',
        label: {
          de: 'Kosenamen',
          en: 'Pet names',
          nl: 'Koosnaampjes',
          es: 'Apodos cariñosos',
          da: 'Kælenavne',
          sv: 'Smeknamn',
          pt: 'Apelidos carinhosos',
        },
      },
      {
        id: 'support',
        label: {
          de: 'Emotionale Unterstützung in schweren Zeiten',
          en: 'Emotional support in hard times',
          nl: 'Emotionele steun in moeilijke tijden',
          es: 'Apoyo emocional en momentos difíciles',
          da: 'Følelsesmæssig støtte i svære tider',
          sv: 'Känslomässigt stöd i svåra tider',
          pt: 'Apoio emocional em momentos difíceis',
        },
      },
      {
        id: 'vulnerable',
        label: {
          de: 'Über Ängste und Unsicherheiten sprechen',
          en: 'Talking about fears and insecurities',
          nl: 'Praten over angsten en onzekerheden',
          es: 'Hablar de miedos e inseguridades',
          da: 'At tale om frygt og usikkerhed',
          sv: 'Prata om rädslor och osäkerhet',
          pt: 'Falar sobre medos e inseguranças',
        },
      },
    ],
  },
  {
    id: 'body',
    label: {
      de: 'Körperliche Nähe',
      en: 'Physical intimacy',
      nl: 'Lichamelijke nabijheid',
      es: 'Intimidad física',
      da: 'Fysisk nærhed',
      sv: 'Fysisk närhet',
      pt: 'Intimidade física',
    },
    items: [
      {
        id: 'hugs',
        label: { de: 'Umarmungen', en: 'Hugs', nl: 'Knuffels', es: 'Abrazos', da: 'Kram', sv: 'Kramar', pt: 'Abraços' },
      },
      {
        id: 'cuddling',
        label: { de: 'Kuscheln', en: 'Cuddling', nl: 'Kroelen', es: 'Acurrucarse', da: 'Putte og kæle', sv: 'Gosa', pt: 'Chamego' },
      },
      {
        id: 'kissing',
        label: { de: 'Küssen', en: 'Kissing', nl: 'Zoenen', es: 'Besos', da: 'Kys', sv: 'Kyssar', pt: 'Beijos' },
      },
      {
        id: 'sex',
        label: { de: 'Sex', en: 'Sex', nl: 'Seks', es: 'Sexo', da: 'Sex', sv: 'Sex', pt: 'Sexo' },
      },
      {
        id: 'sleepover',
        label: {
          de: 'Beieinander übernachten',
          en: 'Sleeping over',
          nl: 'Bij elkaar blijven slapen',
          es: 'Quedarse a dormir',
          da: 'Overnatte hos hinanden',
          sv: 'Sova över hos varandra',
          pt: 'Dormir juntos',
        },
      },
      {
        id: 'pda',
        label: {
          de: 'Zärtlichkeit in der Öffentlichkeit',
          en: 'Affection in public',
          nl: 'Genegenheid in het openbaar',
          es: 'Muestras de cariño en público',
          da: 'Ømhed offentligt',
          sv: 'Ömhet offentligt',
          pt: 'Carinho em público',
        },
      },
    ],
  },
  {
    id: 'time',
    label: {
      de: 'Zeit & Alltag',
      en: 'Time & everyday life',
      nl: 'Tijd & dagelijks leven',
      es: 'Tiempo y día a día',
      da: 'Tid og hverdag',
      sv: 'Tid och vardag',
      pt: 'Tempo e rotina',
    },
    items: [
      {
        id: 'dates',
        label: {
          de: 'Feste Date-Abende',
          en: 'Regular date nights',
          nl: 'Vaste date-avonden',
          es: 'Citas fijas',
          da: 'Faste dateaftener',
          sv: 'Fasta dejtkvällar',
          pt: 'Encontros fixos',
        },
      },
      {
        id: 'texting',
        label: {
          de: 'Täglicher Kontakt per Nachricht',
          en: 'Texting every day',
          nl: 'Dagelijks contact via berichtjes',
          es: 'Mensajes a diario',
          da: 'Daglig kontakt på beskeder',
          sv: 'Daglig kontakt via meddelanden',
          pt: 'Mensagens todos os dias',
        },
      },
      {
        id: 'vacation',
        label: {
          de: 'Gemeinsamer Urlaub',
          en: 'Vacations together',
          nl: 'Samen op vakantie',
          es: 'Vacaciones juntos',
          da: 'Ferie sammen',
          sv: 'Semester tillsammans',
          pt: 'Viajar juntos',
        },
      },
      {
        id: 'holidays',
        label: {
          de: 'Feiertage zusammen verbringen',
          en: 'Spending holidays together',
          nl: 'Feestdagen samen doorbrengen',
          es: 'Pasar las fiestas juntos',
          da: 'Holde højtider sammen',
          sv: 'Fira högtider tillsammans',
          pt: 'Passar as festas juntos',
        },
      },
      {
        id: 'dropby',
        label: {
          de: 'Spontan vorbeikommen dürfen',
          en: 'Dropping by unannounced',
          nl: 'Onaangekondigd langskomen',
          es: 'Pasarse sin avisar',
          da: 'Kigge forbi uanmeldt',
          sv: 'Komma förbi oanmält',
          pt: 'Aparecer sem avisar',
        },
      },
    ],
  },
  {
    id: 'home',
    label: {
      de: 'Wohnen & Haushalt',
      en: 'Home & household',
      nl: 'Wonen & huishouden',
      es: 'Vivienda y hogar',
      da: 'Bolig og husholdning',
      sv: 'Boende och hushåll',
      pt: 'Casa e vida doméstica',
    },
    items: [
      {
        id: 'livetogether',
        label: {
          de: 'Zusammenwohnen',
          en: 'Living together',
          nl: 'Samenwonen',
          es: 'Vivir juntos',
          da: 'At bo sammen',
          sv: 'Bo tillsammans',
          pt: 'Morar juntos',
        },
      },
      {
        id: 'key',
        label: {
          de: 'Ein Schlüssel zur Wohnung des anderen',
          en: 'Having a key to each other’s place',
          nl: 'Een sleutel van elkaars huis',
          es: 'Tener llave de la casa del otro',
          da: 'Nøgle til hinandens hjem',
          sv: 'Nyckel till varandras hem',
          pt: 'Ter a chave da casa do outro',
        },
      },
      {
        id: 'chores',
        label: {
          de: 'Haushaltsaufgaben teilen',
          en: 'Sharing chores',
          nl: 'Huishoudelijke taken delen',
          es: 'Repartir las tareas de casa',
          da: 'Dele husarbejdet',
          sv: 'Dela på hushållssysslor',
          pt: 'Dividir as tarefas de casa',
        },
      },
      {
        id: 'pets',
        label: {
          de: 'Gemeinsame Haustiere',
          en: 'Pets together',
          nl: 'Samen huisdieren',
          es: 'Mascotas en común',
          da: 'Fælles kæledyr',
          sv: 'Gemensamma husdjur',
          pt: 'Ter animais de estimação juntos',
        },
      },
      {
        id: 'care',
        label: {
          de: 'Sich bei Krankheit umeinander kümmern',
          en: 'Looking after each other when sick',
          nl: 'Voor elkaar zorgen bij ziekte',
          es: 'Cuidarse cuando uno está enfermo',
          da: 'Passe på hinanden ved sygdom',
          sv: 'Ta hand om varandra vid sjukdom',
          pt: 'Cuidar um do outro na doença',
        },
      },
    ],
  },
  {
    id: 'future',
    label: {
      de: 'Geld & Zukunft',
      en: 'Money & future',
      nl: 'Geld & toekomst',
      es: 'Dinero y futuro',
      da: 'Penge og fremtid',
      sv: 'Pengar och framtid',
      pt: 'Dinheiro e futuro',
    },
    items: [
      {
        id: 'sharedcosts',
        label: {
          de: 'Gemeinsame Ausgaben oder ein gemeinsames Konto',
          en: 'Shared expenses or a joint account',
          nl: 'Gedeelde uitgaven of een gezamenlijke rekening',
          es: 'Gastos compartidos o cuenta en común',
          da: 'Fælles udgifter eller fælles konto',
          sv: 'Gemensamma utgifter eller gemensamt konto',
          pt: 'Despesas divididas ou conta conjunta',
        },
      },
      {
        id: 'lending',
        label: {
          de: 'Sich finanziell aushelfen',
          en: 'Helping each other out financially',
          nl: 'Elkaar financieel helpen',
          es: 'Ayudarse económicamente',
          da: 'Hjælpe hinanden økonomisk',
          sv: 'Hjälpa varandra ekonomiskt',
          pt: 'Ajudar um ao outro financeiramente',
        },
      },
      {
        id: 'longterm',
        label: {
          de: 'Langfristige Pläne schmieden',
          en: 'Making long-term plans',
          nl: 'Plannen maken voor de lange termijn',
          es: 'Hacer planes a largo plazo',
          da: 'Lægge langsigtede planer',
          sv: 'Göra långsiktiga planer',
          pt: 'Fazer planos de longo prazo',
        },
      },
      {
        id: 'kids',
        label: {
          de: 'Kinder zusammen großziehen',
          en: 'Raising children together',
          nl: 'Samen kinderen opvoeden',
          es: 'Criar hijos juntos',
          da: 'Opdrage børn sammen',
          sv: 'Uppfostra barn tillsammans',
          pt: 'Criar filhos juntos',
        },
      },
      {
        id: 'legal',
        label: {
          de: 'Rechtliche Absicherung (Vollmacht, Ehe, Testament)',
          en: 'Legal ties (power of attorney, marriage, will)',
          nl: 'Juridische zekerheid (volmacht, huwelijk, testament)',
          es: 'Vínculos legales (poderes, matrimonio, testamento)',
          da: 'Juridisk sikring (fuldmagt, ægteskab, testamente)',
          sv: 'Juridisk trygghet (fullmakt, äktenskap, testamente)',
          pt: 'Proteção legal (procuração, casamento, testamento)',
        },
      },
    ],
  },
  {
    id: 'social',
    label: {
      de: 'Familie & Öffentlichkeit',
      en: 'Family & public life',
      nl: 'Familie & buitenwereld',
      es: 'Familia y vida pública',
      da: 'Familie og omverden',
      sv: 'Familj och omvärld',
      pt: 'Família e vida pública',
    },
    items: [
      {
        id: 'label',
        label: {
          de: 'Ein Label wie „Partner:in“',
          en: 'A label like “partner”',
          nl: 'Een label zoals “partner”',
          es: 'Una etiqueta como «pareja»',
          da: 'En betegnelse som “kæreste”',
          sv: 'En etikett som ”partner”',
          pt: 'Um rótulo como “namorado(a)”',
        },
      },
      {
        id: 'family',
        label: {
          de: 'Die Familie kennenlernen',
          en: 'Meeting the family',
          nl: 'De familie ontmoeten',
          es: 'Conocer a la familia',
          da: 'Møde familien',
          sv: 'Träffa familjen',
          pt: 'Conhecer a família',
        },
      },
      {
        id: 'friends',
        label: {
          de: 'Freundeskreise teilen',
          en: 'Sharing friend groups',
          nl: 'Vriendengroepen delen',
          es: 'Compartir amistades',
          da: 'Dele vennekreds',
          sv: 'Dela umgängeskrets',
          pt: 'Compartilhar o círculo de amigos',
        },
      },
      {
        id: 'socialmedia',
        label: {
          de: 'Zusammen in Social Media auftauchen',
          en: 'Appearing together on social media',
          nl: 'Samen op social media verschijnen',
          es: 'Aparecer juntos en redes sociales',
          da: 'Optræde sammen på sociale medier',
          sv: 'Synas tillsammans i sociala medier',
          pt: 'Aparecer juntos nas redes sociais',
        },
      },
      {
        id: 'events',
        label: {
          de: 'Gemeinsam auf Feiern und Events gehen',
          en: 'Going to parties and events together',
          nl: 'Samen naar feestjes en evenementen',
          es: 'Ir juntos a fiestas y eventos',
          da: 'Tage til fester og arrangementer sammen',
          sv: 'Gå på fester och evenemang tillsammans',
          pt: 'Ir juntos a festas e eventos',
        },
      },
    ],
  },
  {
    id: 'others',
    label: {
      de: 'Andere Beziehungen',
      en: 'Other relationships',
      nl: 'Andere relaties',
      es: 'Otras relaciones',
      da: 'Andre forhold',
      sv: 'Andra relationer',
      pt: 'Outros relacionamentos',
    },
    items: [
      {
        id: 'metamours',
        label: {
          de: 'Metamours kennenlernen',
          en: 'Meeting metamours',
          nl: 'Metamours ontmoeten',
          es: 'Conocer a los metamours',
          da: 'Møde metamours',
          sv: 'Träffa metamours',
          pt: 'Conhecer os metamours',
        },
      },
      {
        id: 'otherdates',
        label: {
          de: 'Von anderen Dates erzählen',
          en: 'Talking about other dates',
          nl: 'Vertellen over andere dates',
          es: 'Contar cómo van otras citas',
          da: 'Fortælle om andre dates',
          sv: 'Berätta om andra dejter',
          pt: 'Contar sobre outros encontros',
        },
      },
      {
        id: 'headsup',
        label: {
          de: 'Vorher Bescheid sagen, wenn jemand Neues dazukommt',
          en: 'A heads-up before someone new comes along',
          nl: 'Vooraf laten weten als er iemand nieuw bijkomt',
          es: 'Avisar antes cuando llega alguien nuevo',
          da: 'Give besked, før en ny person kommer til',
          sv: 'Säga till innan någon ny tillkommer',
          pt: 'Avisar antes quando chega alguém novo',
        },
      },
      {
        id: 'polycule',
        label: {
          de: 'Zeit mit dem ganzen Polycule',
          en: 'Time with the whole polycule',
          nl: 'Tijd met de hele polycule',
          es: 'Tiempo con todo el polycule',
          da: 'Tid med hele polyculen',
          sv: 'Tid med hela polyculen',
          pt: 'Tempo com todo o polycule',
        },
      },
      {
        id: 'exclusive',
        label: {
          de: 'Bestimmte Dinge nur miteinander',
          en: 'Some things only with each other',
          nl: 'Bepaalde dingen alleen met elkaar',
          es: 'Algunas cosas solo entre nosotros',
          da: 'Visse ting kun med hinanden',
          sv: 'Vissa saker bara med varandra',
          pt: 'Algumas coisas só entre nós',
        },
      },
    ],
  },
  {
    id: 'talk',
    label: {
      de: 'Kommunikation & Pflege',
      en: 'Communication & care',
      nl: 'Communicatie & onderhoud',
      es: 'Comunicación y cuidado',
      da: 'Kommunikation og pleje',
      sv: 'Kommunikation och omsorg',
      pt: 'Comunicação e cuidado',
    },
    items: [
      {
        id: 'checkins',
        label: {
          de: 'Regelmäßige Check-ins',
          en: 'Regular check-ins',
          nl: 'Regelmatige check-ins',
          es: 'Check-ins periódicos',
          da: 'Faste check-ins',
          sv: 'Regelbundna avstämningar',
          pt: 'Check-ins regulares',
        },
      },
      {
        id: 'conflicts',
        label: {
          de: 'Konflikte zeitnah ansprechen',
          en: 'Raising conflicts early',
          nl: 'Conflicten snel bespreken',
          es: 'Hablar pronto de los conflictos',
          da: 'Tage konflikter op med det samme',
          sv: 'Ta upp konflikter direkt',
          pt: 'Falar logo sobre conflitos',
        },
      },
      {
        id: 'safersex',
        label: {
          de: 'Safer-Sex-Absprachen und Testergebnisse teilen',
          en: 'Safer-sex agreements and sharing test results',
          nl: 'Safer-seksafspraken en testuitslagen delen',
          es: 'Acuerdos de sexo seguro y compartir resultados',
          da: 'Aftaler om sikker sex og deling af testsvar',
          sv: 'Överenskommelser om säkrare sex och dela testresultat',
          pt: 'Acordos de sexo seguro e compartilhar resultados de exames',
        },
      },
      {
        id: 'emergency',
        label: {
          de: 'Notfallkontakt füreinander sein',
          en: 'Being each other’s emergency contact',
          nl: 'Elkaars noodcontact zijn',
          es: 'Ser el contacto de emergencia del otro',
          da: 'At være hinandens nødkontakt',
          sv: 'Vara varandras nödkontakt',
          pt: 'Ser o contato de emergência um do outro',
        },
      },
      {
        id: 'breaks',
        label: {
          de: 'Auszeiten nehmen dürfen',
          en: 'Being able to take a break',
          nl: 'Even pauze mogen nemen',
          es: 'Poder tomarse un tiempo',
          da: 'At måtte tage en pause',
          sv: 'Få ta en paus',
          pt: 'Poder dar um tempo',
        },
      },
    ],
  },
];

/** Kategorien mit Texten in einer Sprache – das, was die Komponente rendert. */
export function menuCategories(lang: Lang) {
  return MENU_CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label[lang],
    items: c.items.map((i) => ({ id: i.id, label: i.label[lang] })),
  }));
}
