export interface VerifiedReview {
  id: string
  initials: string
  name: string
  source: string
  quote: string
  videoUrl?: string
}

export interface AntiReview {
  id: string
  tag: string
  title: string
  quote: string
  context: string
}

/**
 * Real verified reviews from Facebook, Google and client emails.
 * Personal emails use first name + initial for privacy.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'roberto-totti',
    initials: 'RT',
    name: 'Roberto Totti',
    source: 'Facebook',
    quote:
      '"Výborný nápad založiť niečo tohto charakteru. Pre mnohých, ktorí nemajú žiadne znalosti, ale aj pre pokročilých. Príjemná Dominikova komunikácia na úrovni. Odborný a osobný prístup a poradenstvo. Odporúčam."',
  },
  {
    id: 'radovan-misik',
    initials: 'RM',
    name: 'Radovan Mišík',
    source: 'Facebook',
    quote:
      '"Naozaj perfektný projekt, ktorý je veľmi nápomocný pre začínajúcich bitcoinerov. Dominik vie všetko vysvetliť tak, aby tomu chápal aj úplný laik. Odporúčam na začiatok vyskúšať úvodnú konzultáciu a sami uvidíte, že má zmysel pokračovať vo vzdelávaní."',
  },
  {
    id: 'martin-kristak',
    initials: 'MK',
    name: 'Martin Krišťak',
    source: 'Facebook',
    quote:
      '"Super projekt, ktorý jasne vysvetlí čo je a ako funguje Bitcoin. Dominik mi vysvetlil základy Bitcoinu a odpovedal na moje otázky. Skvelý prístup, odporúčam pre začiatočníkov a určite aj pokročilí by si z toho niečo vzali."',
  },
  {
    id: 'josto-maslej',
    initials: 'JM',
    name: 'Jošto Mašlej',
    source: 'Facebook',
    quote:
      '"S Dominikom som mal už pár sedení a určite ho môžem doporučiť. Skvelý kouč aj pre začiatočníkov aj pre pokročilých. U mňa to nebola určite posledná hodina s ním, keďže veľa jeho rád mi ušetrilo čas hľadania informácií na internete."',
  },
  {
    id: 'lenka-cackova',
    initials: 'LČ',
    name: 'Lenka M. Čačková',
    source: 'Facebook',
    quote: '"Jednoducho vysvetlené, podstatné info zahrnuté, povzbudenie na konci splnené :)"',
  },
  {
    id: 'matus-rychlik',
    initials: 'MR',
    name: 'Matúš Rýchlik',
    source: 'Facebook',
    quote: '"Jednoducho a príjemne vysvetlený Bitcoin :) vďaka za konzultáciu."',
  },
  {
    id: 'marek-m',
    initials: 'MM',
    name: 'Marek M.',
    source: 'E-mail po konzultácii',
    quote:
      '"Veľmi pekne ďakujem za super pokec. Ozvem sa ti čoskoro a môžeme prejsť na ďalšie konzultácie. Posuniem tvoju školu aj známej."',
  },
  {
    id: 'radim-ch',
    initials: 'RCh',
    name: 'Radim Ch.',
    source: 'E-mail po konzultácii',
    quote:
      '"Ešte raz vďaka moc za tvoj čas. Tvoja kniha mi pripadá jasná, stručná a zrozumiteľná."',
  },
  {
    id: 'adriana-z',
    initials: 'AZ',
    name: 'Adriana Z.',
    source: 'Google (5★) a e-mail',
    quote:
      '"Ďakujem veľmi pekne za mail aj za videá. Ďakujem za vašu ochotu a pomoc."',
  },
]

/**
 * Anonymized real cases from Dominik's inbox showing the real cost of trial-and-error.
 */
export const ANTI_REVIEWS: AntiReview[] = [
  {
    id: 'scam-3-years',
    tag: 'Podvod na Telegrame',
    title: '3 roky úspor preč za jeden večer',
    quote:
      '"Žiaľ, prišiel som o € a BTC, ktoré som 3 roky sporil." Podvodník si spravil falošný profil, presmeroval ho na Telegram a naviedol na podvodnú stránku.',
    context: 'Február 2024',
  },
  {
    id: 'stuck-btc',
    tag: 'Pochybná peňaženka',
    title: 'Vyše 0,4 BTC zaseknutých bez prístupu',
    quote:
      'Pani mala na pochybnej peňaženke vyše 0,4 BTC a nevedela sa k nim dostať. Až neskoro zisťovala, či sa dajú zachrániť, alebo naletela na podvod.',
    context: 'November 2024',
  },
  {
    id: 'kyc-regret',
    tag: 'Chyba na štarte',
    title: 'Nákup cez burzu, ktorý neskôr oľutoval',
    quote:
      'Človek si nakúpil Bitcoin s overením totožnosti a až neskôr, keď sa do témy ponoril hlbšie, ho mrzelo, že na začiatku nepoznal súkromnejšie cesty.',
    context: 'Marec 2025',
  },
  {
    id: 'youtube-chaos',
    tag: 'Chaos z návodov',
    title: 'Hodiny videí a na konci 0 eur',
    quote:
      '"Neviem si dať peniaze do peňaženky, mám tam stále 0 eur. Pozerám videá aj čítam, ale nerozumiem tomu."',
    context: 'Február 2024',
  },
]
