export interface VerifiedReview {
  id: string
  initials: string
  name: string
  source: string
  highlight: string
  quote: string
  screenshot?: string
  screenshotAlt?: string
  blurredHandle?: string
  dateLabel?: string
  videoUrl?: string
}

export interface AntiReview {
  id: string
  tag: string
  title: string
  subject: string
  blurredSender: string
  quote: string
  context: string
}

/**
 * Real verified reviews from Facebook screenshots, Google 5-star and client emails.
 * Personal emails use first name + initial for privacy.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'josto-maslej',
    initials: 'JM',
    name: 'Jošto Mašlej',
    source: 'Overené na Facebooku',
    highlight: 'Veľa jeho rád mi ušetrilo čas hľadania na internete.',
    quote:
      '"S Dominikom som mal už pár sedení a určite ho môžem doporučiť. Skvelý kouč aj pre začiatočníkov aj pre pokročilých. U mňa to nebola určite posledná hodina s ním, keďže veľa jeho rád mi ušetrilo čas hľadania informácií na internete."',
    screenshot: '/images/reviews/fb-josto-maslej.webp',
    screenshotAlt: 'Facebook recenzia od Jošta Mašleja pre Bitcoinovú školu',
  },
  {
    id: 'radovan-misik',
    initials: 'RM',
    name: 'Radovan Mišík',
    source: 'Overené na Facebooku',
    highlight: 'Vysvetlí všetko tak, aby tomu chápal aj úplný laik.',
    quote:
      '"Naozaj perfektný projekt, ktorý je veľmi nápomocný pre začínajúcich bitcoinerov. Dominik vie všetko vysvetliť tak, aby tomu chápal aj úplný laik. Odporúčam na začiatok vyskúšať úvodnú konzultáciu a sami uvidíte, že má zmysel pokračovať vo vzdelávaní."',
    screenshot: '/images/reviews/fb-radovan-misik.webp',
    screenshotAlt: 'Facebook recenzia od Radovana Mišíka pre Bitcoinovú školu',
  },
  {
    id: 'martin-kristak',
    initials: 'MK',
    name: 'Martin Krišťak',
    source: 'Overené na Facebooku',
    highlight: 'Jasné základy, odpovede na otázky a skvelý prístup.',
    quote:
      '"Super projekt, ktorý jasne vysvetlí čo je a ako funguje Bitcoin. Dominik mi vysvetlil základy Bitcoinu a odpovedal na moje otázky. Skvelý prístup, odporúčam pre začiatočníkov a určite aj pokročilí by si z toho niečo vzali."',
    screenshot: '/images/reviews/fb-martin-kristak.webp',
    screenshotAlt: 'Facebook recenzia od Martina Krišťaka pre Bitcoinovú školu',
  },
  {
    id: 'roberto-totti',
    initials: 'RT',
    name: 'Roberto Totti',
    source: 'Overené na Facebooku',
    highlight: 'Komunikácia na úrovni, odborný a osobný prístup.',
    quote:
      '"Výborný nápad založiť niečo tohto charakteru. Pre mnohých, ktorí nemajú žiadne znalosti, ale aj pre pokročilých. Príjemná Dominikova komunikácia na úrovni. Odborný a osobný prístup a poradenstvo. Odporúčam."',
    screenshot: '/images/reviews/fb-roberto-totti.webp',
    screenshotAlt: 'Facebook recenzia od Roberta Tottiho pre Bitcoinovú školu',
  },
  {
    id: 'lenka-cackova',
    initials: 'LČ',
    name: 'Lenka M. Čačková',
    source: 'Overené na Facebooku',
    highlight: 'Jednoducho vysvetlené, podstatné info zahrnuté.',
    quote: '"Jednoducho vysvetlené, podstatné info zahrnuté, povzbudenie na konci splnené :)"',
    screenshot: '/images/reviews/fb-lenka-cackova.webp',
    screenshotAlt: 'Facebook recenzia od Lenky M. Čačkovej pre Bitcoinovú školu',
  },
  {
    id: 'marek-m',
    initials: 'MM',
    name: 'Marek M.',
    source: 'E-mail po konzultácii',
    highlight: 'Po konzultácii rovno odporučil školu ďalej známej.',
    blurredHandle: 'marek.m***@proton.me',
    dateLabel: 'Marec 2024',
    quote:
      '"Veľmi pekne ďakujem za super pokec. Ozvem sa ti čoskoro a môžeme prejsť na ďalšie konzultácie. Posuniem tvoju školu aj známej."',
  },
  {
    id: 'adriana-z',
    initials: 'AZ',
    name: 'Adriana Z.',
    source: '5★ na Google a e-mail',
    highlight: '5 hviezdičiek na Google a návrat po ďalšiu radu.',
    blurredHandle: 'adriana.z***@yahoo.co.uk',
    dateLabel: 'November 2024',
    quote:
      '"Ďakujem veľmi pekne za mail aj za videá. Ďakujem za vašu ochotu a pomoc."',
  },
  {
    id: 'radim-ch',
    initials: 'RCh',
    name: 'Radim Ch.',
    source: 'E-mail po konzultácii',
    highlight: 'Jasná, stručná a zrozumiteľná kniha aj konzultácia.',
    blurredHandle: 'radim.ch***@braillnet.cz',
    dateLabel: 'Jún 2024',
    quote:
      '"Ešte raz vďaka moc za tvoj čas. Tvoja kniha mi pripadá jasná, stručná a zrozumiteľná."',
  },
  {
    id: 'matus-rychlik',
    initials: 'MR',
    name: 'Matúš Rýchlik',
    source: 'Overené na Facebooku',
    highlight: 'Jednoducho a príjemne vysvetlený Bitcoin.',
    dateLabel: 'Facebook',
    quote: '"Jednoducho a príjemne vysvetlený Bitcoin :) vďaka za konzultáciu."',
  },
]

/**
 * Real first-person anonymized messages from Dominik's inbox showing the real cost of trial-and-error.
 */
export const ANTI_REVIEWS: AntiReview[] = [
  {
    id: 'scam-3-years',
    tag: 'Podvod na Telegrame',
    title: '3 roky úspor preč',
    subject: 'Re: Bitcoinová škola',
    blurredSender: 'k******.s******@gmail.com',
    quote:
      '"Žiaľ, prišiel som o € a BTC, ktoré som 3 roky sporil. Podvodník mal falošný profil, presmeroval ma na Telegram a naviedol ma na podvodnú stránku."',
    context: 'Február 2024',
  },
  {
    id: 'stuck-btc',
    tag: 'Pochybná peňaženka',
    title: 'Vyše 0,4 BTC bez prístupu',
    subject: 'Re: Pomoc s peňaženkou',
    blurredSender: 'i****.s******@gmail.com',
    quote:
      '"Mám tam vyše 0,4 BTC a stále mi to vypisuje chybu. Neviem, či sa k peniazom vôbec dá dostať, alebo som naletela na podvod."',
    context: 'November 2024',
  },
  {
    id: 'kyc-regret',
    tag: 'Chyba na štarte',
    title: 'Nákup cez burzu, ktorý prišiel ľúto',
    subject: 'Re: Darček z Bitcoinovej Školy',
    blurredSender: 'p****.m****@yahoo.com',
    quote:
      '"Kúpil som si Bitcoin s overením totožnosti a potom som to oľutoval, keď som sa do toho ponoril hlbšie."',
    context: 'Marec 2025',
  },
  {
    id: 'youtube-chaos',
    tag: 'Chaos z návodov',
    title: 'Hodiny videí a na konci 0 eur',
    subject: 'Re: Pomoc s výberom',
    blurredSender: 'n****0***@gmail.com',
    quote:
      '"Neviem si dať peniaze do peňaženky, mám tam stále 0 eur. Pozerám videá aj čítam, ale nerozumiem tomu. Preto potrebujem pomôcť."',
    context: 'Február 2024',
  },
]
