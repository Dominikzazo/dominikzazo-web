export type GoalAnswer = 'inflation' | 'sovereignty' | 'saving' | 'curious'
export type HorizonAnswer = 'short' | 'medium' | 'long'
export type ExperienceAnswer = 'zero' | 'custodial' | 'basics'
export type BudgetAnswer = 'monthly_small' | 'monthly_large' | 'lump_sum' | 'not_yet'
export type PrivacyAnswer = 'kyc_ok' | 'no_kyc' | 'unsure'
export type CustodyAnswer = 'self' | 'app' | 'compare'
export type PriorityAnswer = 'comfort' | 'automation' | 'privacy'

export interface QuizAnswers {
  goal: GoalAnswer
  horizon: HorizonAnswer
  experience: ExperienceAnswer
  budget: BudgetAnswer
  privacy: PrivacyAnswer
  custody: CustodyAnswer
  priority: PriorityAnswer
}

export type QuizQuestionKey = keyof QuizAnswers

export interface QuizOption<V extends string = string> {
  value: V
  label: string
}

export interface QuizQuestion<K extends QuizQuestionKey = QuizQuestionKey> {
  key: K
  question: string
  hint?: string
  options: QuizOption<QuizAnswers[K]>[]
}

export type ProfileId = 'learn_first' | 'sovereign_privacy' | 'dca_system' | 'simple_start'

export interface VerifiedResource {
  id: string
  name: string
  description: string
  url: string
  enabled: boolean
}

export interface QuizChartScores {
  pohodlie: number
  cena: number
  sukromie: number
}

export interface QuizResult {
  profileId: ProfileId
  badge: string
  title: string
  intro: string
  pros: string[]
  risks: string[]
  alternativesSummary: string
  steps: string[]
  chart: QuizChartScores
  recommendCallFirst: boolean
  youtubeCourseUrl: string
  resources: VerifiedResource[]
}

export const YOUTUBE_COURSE_URL =
  'https://youtube.com/playlist?list=PLcIRFaJVDEmBTN1iIC3Uy8pLAu6AAVfsN'

export const SUBSTACK_SUBSCRIBE_URL = 'https://dominikzazo.substack.com/subscribe'

/**
 * Toggle `enabled` to show or hide any external tool in the muted footer block of quiz results.
 */
export const VERIFIED_RESOURCES: VerifiedResource[] = [
  {
    id: 'trezor',
    name: 'Trezor Safe 3',
    description: 'Hardvérová peňaženka na bezpečnú vlastnú úschovu mimo internetu.',
    url: 'https://trezor.io/trezor-safe-3',
    enabled: true,
  },
  {
    id: 'vexl',
    name: 'Vexl',
    description: 'Mobilná appka na osobný nákup Bitcoinu medzi ľuďmi bez overovania dokladov.',
    url: 'https://vexl.it',
    enabled: true,
  },
  {
    id: 'dvadsatjeden',
    name: 'Dvadsaťjeden',
    description: 'Slovenská Bitcoin komunita, kde sa vieš poradiť s reálnymi ľuďmi.',
    url: 'https://www.dvadsatjeden.org/onboard/',
    enabled: true,
  },
  {
    id: 'stosuj',
    name: 'Stosuj.cz',
    description: 'Česká služba na pravidelné automatické sporenie do Bitcoinu.',
    url: 'https://stosuj.cz',
    enabled: true,
  },
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    key: 'goal',
    question: 'Prečo sa vlastne pozeráš po Bitcoine?',
    options: [
      { value: 'inflation', label: 'Nechcem, aby mi inflácia potichu zožrala úspory' },
      { value: 'sovereignty', label: 'Chcem mať časť peňazí mimo bánk a štátu' },
      { value: 'saving', label: 'Chcem si pravidelne odkladať menšiu sumu na neskôr' },
      { value: 'curious', label: 'Zatiaľ som len zvedavý a chcem pochopiť, ako funguje' },
    ],
  },
  {
    key: 'horizon',
    question: 'Ako dlho vieš tieto peniaze nechať bokom?',
    options: [
      { value: 'short', label: 'Menej ako 2 roky, možno ich budem potrebovať' },
      { value: 'medium', label: 'Zhruba 2 až 4 roky' },
      { value: 'long', label: 'Aspoň 5 rokov a viac' },
    ],
  },
  {
    key: 'experience',
    question: 'Kde si s Bitcoinom dnes?',
    options: [
      { value: 'zero', label: 'Úplne na začiatku, ešte som žiadny nekúpil' },
      { value: 'custodial', label: 'Niečo už mám na burze alebo v Revolute, no neviem čo ďalej' },
      { value: 'basics', label: 'Základy mám, chcem si v nákupe a peňaženke spraviť poriadok' },
    ],
  },
  {
    key: 'budget',
    question: 'Ako by si chcel nakupovať?',
    options: [
      { value: 'monthly_small', label: 'Pravidelne každý mesiac menšiu sumu (do 100 €)' },
      { value: 'monthly_large', label: 'Pravidelne každý mesiac viac (nad 100 €)' },
      { value: 'lump_sum', label: 'Jednorazovo väčšiu sumu z úspor' },
      { value: 'not_yet', label: 'Teraz ešte nechcem kupovať, chcem mať najprv jasno' },
    ],
  },
  {
    key: 'privacy',
    question: 'Vadí ti pri nákupe fotiť občiansky preukaz?',
    hint: 'Burzy si pri registrácii pýtajú doklady, hovorí sa tomu KYC.',
    options: [
      { value: 'kyc_ok', label: 'Nevadí, hlavne nech je nákup rýchly a jednoduchý' },
      { value: 'no_kyc', label: 'Vadí, svoje doklady radšej nikam neposielam' },
      { value: 'unsure', label: 'Úprimne neviem, aký je v tom rozdiel' },
    ],
  },
  {
    key: 'custody',
    question: 'Kde chceš mať Bitcoin uložený?',
    options: [
      { value: 'self', label: 'Vo vlastnej peňaženke, ku ktorej mám kľúče iba ja' },
      { value: 'app', label: 'Zatiaľ v appke alebo na burze, bojím sa, že niečo pokazím' },
      { value: 'compare', label: 'Neviem, chcem vidieť férové porovnanie oboch možností' },
    ],
  },
  {
    key: 'priority',
    question: 'Čo je pre teba na začiatok najdôležitejšie?',
    options: [
      { value: 'comfort', label: 'Jednoduchosť a pokoj' },
      { value: 'automation', label: 'Nízke poplatky a automat bez sledovania grafov' },
      { value: 'privacy', label: 'Súkromie a vlastná kontrola' },
    ],
  },
]

function clampScore(value: number): number {
  return Math.max(1, Math.min(5, Math.round(value)))
}

export function validateQuizAnswers(raw: unknown): raw is QuizAnswers {
  if (!raw || typeof raw !== 'object') return false
  const record = raw as Record<string, unknown>
  return QUIZ_QUESTIONS.every((q) => {
    const val = record[q.key]
    return typeof val === 'string' && q.options.some((opt) => opt.value === val)
  })
}

export function determineProfile(answers: QuizAnswers): ProfileId {
  if (answers.horizon === 'short' || answers.budget === 'not_yet') {
    return 'learn_first'
  }
  if (
    answers.privacy === 'no_kyc' ||
    answers.priority === 'privacy' ||
    (answers.goal === 'sovereignty' && answers.custody === 'self')
  ) {
    return 'sovereign_privacy'
  }
  if (
    answers.priority === 'automation' ||
    ((answers.budget === 'monthly_small' || answers.budget === 'monthly_large') &&
      answers.custody !== 'app')
  ) {
    return 'dca_system'
  }
  return 'simple_start'
}

export function computeChartScores(answers: QuizAnswers): QuizChartScores {
  let pohodlie = 3
  let cena = 3
  let sukromie = 3

  if (answers.priority === 'comfort') pohodlie += 2
  if (answers.priority === 'automation') cena += 2
  if (answers.priority === 'privacy') {
    sukromie += 2
    pohodlie -= 1
  }

  if (answers.privacy === 'no_kyc') {
    sukromie += 2
    pohodlie -= 1
  } else if (answers.privacy === 'kyc_ok') {
    pohodlie += 1
    sukromie -= 1
  }

  if (answers.custody === 'self') {
    sukromie += 1
  } else if (answers.custody === 'app') {
    pohodlie += 1
    sukromie -= 1
  }

  if (answers.budget === 'monthly_small' || answers.budget === 'monthly_large') {
    cena += 1
  }

  if (answers.goal === 'sovereignty') {
    sukromie += 1
  }

  return {
    pohodlie: clampScore(pohodlie),
    cena: clampScore(cena),
    sukromie: clampScore(sukromie),
  }
}

function experienceSentence(experience: ExperienceAnswer): string {
  if (experience === 'custodial') {
    return 'Už nejaký Bitcoin máš v appke alebo na burze, takže základ máš za sebou a teraz stačí dať veciam poriadok.'
  }
  if (experience === 'basics') {
    return 'Základy už máš v hlave upratané, takže sa nemusíš učiť od nuly a môžeme riešiť čistý systém.'
  }
  return 'Začínaš od nuly, čo je vlastne výhoda, lebo si hneď od začiatku vieš nastaviť čisté návyky bez chaosu.'
}

function buildSteps(profileId: ProfileId, answers: QuizAnswers): string[] {
  const firstStepForCustodial =
    'Skontroluj v appke alebo na burze, či ti vôbec dovolí poslať Bitcoin do vlastnej peňaženky. Niektoré služby držia len cenový záznam a reálny výber neumožňujú.'

  const feeTip =
    answers.budget === 'monthly_small'
      ? 'Pri menších mesačných sumách si Bitcoin najskôr nazbieraj na jedno miesto a do hardvérovej peňaženky ho posielaj až vo väčších balíkoch, nech neplatíš zbytočné poplatky siete.'
      : 'Pri väčších sumách nenechávaj zostatok dlhodobo u tretej strany a priebežne ho presúvaj pod vlastnú kontrolu.'

  if (profileId === 'learn_first') {
    return [
      'Nechaj peniaze, ktoré môžeš potrebovať do dvoch rokov, v bezpečnej rezerve v eurách. Bitcoin krátkodobo výrazne kolíše.',
      'Pozri si bezplatný YouTube kurz Úvod do Bitcoinu, aby si v hlave oddelil fakty od internetového šumu.',
      answers.experience === 'custodial'
        ? firstStepForCustodial
        : 'Pred prvým nákupom si ujasni rozdiel medzi nákupom s občianskym preukazom a nákupom bez neho.',
      'Stiahni si jednoduchú peňaženku do mobilu a pošli si do nej skúšobných pár eur, len nech si ohmatáš, ako funguje transakcia.',
      'K reálnemu sporeniu sa vráť až vtedy, keď budeš mať pokojnú finančnú rezervu a jasný horizont aspoň päť rokov.',
    ]
  }

  if (profileId === 'sovereign_privacy') {
    return [
      answers.experience === 'custodial'
        ? firstStepForCustodial
        : 'Rozdeľ si v hlave bežné výdavky od dlhodobej rezervy, ktorú vieš nechať bokom päť a viac rokov.',
      'Ak chceš nakupovať bez fotenia dokladov, pozri si appku Vexl alebo sa opýtaj na osobné stretnutie v komunite Dvadsaťjeden.',
      'Zaobstaraj si hardvérovú peňaženku (napríklad Trezor Safe 3), nech tvoje súkromné kľúče nikdy nevidia internet.',
      'Záložnú frázu (seed phrase) napíš rukou na papier a ulož ju doma offline. Nikdy ju nefoť do mobilu ani neukladaj do cloudu.',
      feeTip,
    ]
  }

  if (profileId === 'dca_system') {
    return [
      answers.experience === 'custodial'
        ? firstStepForCustodial
        : 'Urči si pevnú mesačnú sumu, ktorá ti v rozpočte nechýba, aj keby cena na rok klesla o polovicu.',
      'Nastav si pravidelný nákup formou trvalého príkazu, nech vôbec nemusíš sledovať denné grafy ani správy.',
      'Ujasni si, či ti vyhovuje jednoduché overenie identity na automatickej platforme, alebo chceš časť nákupov riešiť bez dokladov.',
      feeTip,
      'Keď sa ti nazbiera suma, o ktorú by si nechcel prísť, presuň ju na vlastnú hardvérovú peňaženku a seed phrase zapíš rukou na papier doma offline.',
    ]
  }

  // simple_start
  return [
    answers.experience === 'custodial'
      ? firstStepForCustodial
      : 'Vyber si overený spôsob nákupu, ktorému rozumieš, a začni menšou sumou, nech si celý proces prejdeš v pokoji.',
    'Pri registrácii cez burzu rátaj s tým, že odovzdávaš doklad totožnosti. Je to daň za rýchle a známe prostredie.',
    'Po nákupe sa zoznám s tým, ako funguje vlastná peňaženka, nech vieš, aký je rozdiel medzi účtom na burze a reálnym vlastníctvom.',
    'Ak budeš sumu postupne navyšovať, kúp si hardvérovú peňaženku a seed phrase napíš rukou na papier doma offline, nikdy do telefónu.',
    'Nastav si jednoduché pravidlo, ako často budeš sporiť, aby si nerozhodoval podľa emócií pri každom pohybe ceny.',
  ]
}

export function evaluateQuiz(answers: QuizAnswers, rawFirstName: string): QuizResult {
  const firstName = rawFirstName.trim() || 'Ahoj'
  const profileId = determineProfile(answers)
  const chart = computeChartScores(answers)
  const expText = experienceSentence(answers.experience)
  const steps = buildSteps(profileId, answers)
  const resources = VERIFIED_RESOURCES.filter((r) => r.enabled)

  if (profileId === 'learn_first') {
    return {
      profileId,
      badge: 'Krok 0 · Najprv rezerva a rozhľad',
      title: 'Najprv si v tom sprav jasno, nákup neutečie',
      intro: `${firstName}, z tvojich odpovedí vidím, že peniaze nechceš viazať na dlhé roky alebo zatiaľ nechceš kupovať. To je úplne zdravý postoj. ${expText}`,
      pros: [
        'Nepodliehaš tlaku rýchleho zisku a neriskuješ peniaze na bežný život.',
        'Máš čas pochopiť rozdiel medzi burzou a vlastnou peňaženkou ešte pred prvým eurom.',
        'Vyhneš sa zbytočným chybám začiatočníkov z nevedomosti.',
      ],
      risks: [
        'Bitcoin krátkodobo výrazne kolíše, preto do neho nepatria peniaze na najbližšie dva roky.',
        'Ak ostaneš len pri čítaní a nič si nevyskúšaš s pár eurami, téma ostane len v teórii.',
        'Pri unáhlenom nákupe bez rezervy ťa prvý pokles donúti predať v strate.',
      ],
      alternativesSummary:
        'Až budeš mať bokom peniaze na 5+ rokov, vyberieš si medzi pohodlnou burzou, pravidelným sporením alebo nákupom bez dokladov vo vlastnej réžii.',
      steps,
      chart,
      recommendCallFirst: false,
      youtubeCourseUrl: YOUTUBE_COURSE_URL,
      resources,
    }
  }

  if (profileId === 'sovereign_privacy') {
    return {
      profileId,
      badge: 'Cesta 3 · Súkromie a vlastná kontrola',
      title: 'Súkromný nákup a vlastná peňaženka',
      intro: `${firstName}, záleží ti na tom, aby tvoje úspory a osobné údaje neviseli v databázach tretích strán. ${expText}`,
      pros: [
        'Neposielaš občiansky preukaz na burzy a chrániš si finančné súkromie.',
        'Súkromné kľúče držíš výlučne ty doma, nie cudzia firma alebo banka.',
        'Dávaš si kontrolu nad tým, ako a kedy s peniazmi nakladáš.',
      ],
      risks: [
        'Plná zodpovednosť je na tebe: ak stratíš seed phrase, nikto ti heslo neobnoví.',
        'Prvý nákup bez dokladov a nastavenie hardvérovej peňaženky chce o hodinku viac pozornosti.',
        'P2P nákupy mávajú o niečo vyšší rozdiel v cene než veľká burza.',
      ],
      alternativesSummary:
        'Ak by si neskôr zistil, že chceš úplný automat s trvalým príkazom, vždy vieš skombinovať pravidelné sporenie s posielaním na tú istú hardvérovú peňaženku.',
      steps,
      chart,
      recommendCallFirst: true,
      youtubeCourseUrl: YOUTUBE_COURSE_URL,
      resources,
    }
  }

  if (profileId === 'dca_system') {
    return {
      profileId,
      badge: 'Cesta 2 · Pravidelné sporenie bez emócií',
      title: 'Pokojné pravidelné sporenie na automat',
      intro: `${firstName}, hľadáš rozumný systém, pri ktorom nemusíš denne riešiť cenu a chceš mať poriadok aj v nákladoch. ${expText}`,
      pros: [
        'Pravidelná mesačná suma vyrovnáva výkyvy ceny a šetrí ti čas aj nervy.',
        'Platíš spravidla nižšie poplatky než v bežných mobilných bankových appkách.',
        'Vieš si nastaviť presné pravidlo, kedy presúvaš Bitcoin do vlastnej peňaženky.',
      ],
      risks: [
        'Väčšina automatických služieb stále vyžaduje overenie identity (KYC).',
        'Pri veľmi malých sumách a častom vyberaní ti časť peňazí zbytočne ukroja poplatky siete.',
        'Stále si musíš postrážiť zálohu vlastnej peňaženky, keď na ňu úspory presunieš.',
      ],
      alternativesSummary:
        'Kto nechce dáta vôbec spájať so svojím menom, volí radšej osobné P2P nákupy. Kto zas chce kliknúť na tri ťuknutia, začína cez klasickú burzu.',
      steps,
      chart,
      recommendCallFirst: true,
      youtubeCourseUrl: YOUTUBE_COURSE_URL,
      resources,
    }
  }

  return {
    profileId,
    badge: 'Cesta 1 · Jednoduchý a pokojný štart',
    title: 'Začať jednoducho, bez strachu a postupne',
    intro: `${firstName}, najdôležitejšie je pre teba teraz začať čisto a nezaseknúť sa na technických detailoch. ${expText}`,
    pros: [
      'Rozbehneš sa rýchlo v prostredí, ktoré pripomína bežnú bankovú appku.',
      'Nemusíš hneď v prvý deň riešiť hardvérovú peňaženku ani P2P dohadovanie.',
      'Prehľadný štart ti pomôže urobiť prvý krok namiesto nekonečného odkladania.',
    ],
    risks: [
      'Burzy pýtajú občiansky preukaz (KYC), takže tvoje údaje aj história nákupov ostávajú v ich systéme.',
      'Kým Bitcoin držíš na burze, v skutočnosti držíš len sľub firmy, že ti ho vyplatí.',
      'Jednoduché appky bez možnosti výberu ti nedovolia presunúť reálny Bitcoin do vlastnej peňaženky.',
    ],
    alternativesSummary:
      'Burza je dobrý štartovací mostík, nie cieľová stanica. Keď suma narastie, oplatí sa prejsť k vlastnej peňaženke a zvážiť aj súkromnejší nákup bez KYC.',
    steps,
    chart,
    recommendCallFirst: true,
    youtubeCourseUrl: YOUTUBE_COURSE_URL,
    resources,
  }
}
