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
    source: 'Overená recenzia · Facebook',
    quote:
      '"Výborný nápad založiť niečo tohto charakteru. Pre mnohých, ktorí nemajú žiadne znalosti, ale aj pre pokročilých. Príjemná Dominikova komunikácia na úrovni. Odborný a osobný prístup a poradenstvo. Odporúčam."',
  },
  {
    id: 'radovan-misik',
    initials: 'RM',
    name: 'Radovan Mišík',
    source: 'Overená recenzia · Facebook',
    quote:
      '"Naozaj perfektný projekt, ktorý je veľmi nápomocný pre začínajúcich bitcoinerov. Dominik vie všetko vysvetliť tak, aby tomu chápal aj úplný laik. Odporúčam na začiatok vyskúšať úvodnú konzultáciu a sami uvidíte, že má zmysel pokračovať vo vzdelávaní."',
  },
  {
    id: 'martin-kristak',
    initials: 'MK',
    name: 'Martin Krišťak',
    source: 'Overená recenzia · Facebook',
    quote:
      '"Super projekt, ktorý jasne vysvetlí čo je a ako funguje Bitcoin. Dominik mi vysvetlil základy Bitcoinu a odpovedal na moje otázky. Skvelý prístup, odporúčam pre začiatočníkov a určite aj pokročilí by si z toho niečo vzali."',
  },
  {
    id: 'josto-maslej',
    initials: 'JM',
    name: 'Jošto Mašlej',
    source: 'Overená recenzia · Facebook',
    quote:
      '"S Dominikom som mal už pár sedení a určite ho môžem doporučiť. Skvelý kouč aj pre začiatočníkov aj pre pokročilých. U mňa to nebola určite posledná hodina s ním, keďže veľa jeho rád mi ušetrilo čas hľadania informácií na internete."',
  },
  {
    id: 'lenka-cackova',
    initials: 'LČ',
    name: 'Lenka M. Čačková',
    source: 'Overená recenzia · Facebook',
    quote: '"Jednoducho vysvetlené, podstatné info zahrnuté, povzbudenie na konci splnené :)"',
  },
  {
    id: 'matus-rychlik',
    initials: 'MR',
    name: 'Matúš Rýchlik',
    source: 'Overená recenzia · Facebook',
    quote: '"Jednoducho a príjemne vysvetlený Bitcoin :) vďaka za konzultáciu."',
  },
  {
    id: 'marek-m',
    initials: 'MM',
    name: 'Marek M.',
    source: 'Po 1:1 konzultácii · E-mail',
    quote:
      '"Veľmi pekne ďakujem za super pokec. Ozvem sa ti čoskoro a môžeme prejsť na ďalšie konzultácie. Posuniem tvoju školu aj známej."',
  },
  {
    id: 'radim-ch',
    initials: 'RCh',
    name: 'Radim Ch.',
    source: 'Po konzultácii a e-booku · E-mail',
    quote:
      '"Ešte raz vďaka moc za tvoj čas. Tvoja kniha mi pripadá jasná, stručná a zrozumiteľná."',
  },
  {
    id: 'adriana-z',
    initials: 'AZ',
    name: 'Adriana Z.',
    source: '5★ na Google + e-mail po konzultácii',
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
      '"Žiaľ, prišiel som o € a BTC, ktoré som 3 roky sporil." Podvodník si vytvoril falošný profil, presmeroval komunikáciu na Telegram a naviedol človeka na falošnú stránku.',
    context: 'Anonymizovaný e-mail z poradne · február 2024',
  },
  {
    id: 'stuck-btc',
    tag: 'Pochybná peňaženka',
    title: '0,4178 BTC zaseknutých bez prístupu',
    quote:
      'Pani mala v pochybnej peňaženke zostatok 0,4178 BTC a vyhadzovalo jej technickú chybu. Až neskoro zisťovala, či sa k peniazom vôbec dá dostať, alebo išlo o podvod.',
    context: 'Anonymizovaný prípad preposlaný do poradne · november 2024',
  },
  {
    id: 'kyc-regret',
    tag: 'Zbytočná chyba na štarte',
    title: 'Nákup s overením totožnosti, ktorý neskôr oľutoval',
    quote:
      'Čitateľ si nakúpil Bitcoin s overením totožnosti (KYC) a až keď sa do témy ponoril hlbšie, oľutoval, že na začiatku nepoznal súkromnejšie možnosti.',
    context: 'Anonymizovaný e-mail od čitateľa · marec 2025',
  },
  {
    id: 'youtube-chaos',
    tag: 'Chaos z návodov',
    title: 'Hodiny videí a na konci 0 eur v peňaženke',
    quote:
      '"Neviem si dať peniaze do peňaženky, mám tam stále 0 eur. Pozerám videá aj čítam, ale nerozumiem tomu."',
    context: 'Anonymizovaný e-mail z poradne · február 2024',
  },
]
