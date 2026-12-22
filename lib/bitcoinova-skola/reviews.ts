export interface VerifiedReview {
  id: string
  initials: string
  name: string
  source: string
  highlight: string
  quote: string
  screenshot?: string
  screenshotAlt?: string
  screenshotTheme?: 'dark' | 'light'
  dateLabel?: string
  videoUrl?: string
}

export interface AntiReview {
  id: string
  tag: string
  title: string
  screenshot: string
  screenshotAlt: string
  summary: string
  context: string
}

/**
 * Real verified reviews using original Facebook and anonymized Gmail screenshots.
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
    screenshotTheme: 'dark',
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
    screenshotTheme: 'dark',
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
    screenshotTheme: 'dark',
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
    screenshotTheme: 'dark',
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
    screenshotTheme: 'dark',
  },
  {
    id: 'marek-m',
    initials: 'M',
    name: 'Marek',
    source: 'E-mail po konzultácii',
    highlight: 'Po konzultácii rovno odporučil školu ďalej známej.',
    dateLabel: 'Marec 2024',
    quote:
      '"Veľmi pekne ďakujem za super pokec. Ozvem sa ti čoskoro a môžeme prejsť na ďalšie konzultácie."',
    screenshot: '/images/reviews/email-marek.webp',
    screenshotAlt: 'Reálny e-mail po konzultácii od Mareka',
    screenshotTheme: 'light',
  },
  {
    id: 'adriana-z',
    initials: 'A',
    name: 'Adriana',
    source: '5★ na Google a e-mail',
    highlight: '5 hviezdičiek na Google a návrat po ďalšiu radu.',
    dateLabel: 'November 2024',
    quote: '"Ďakujem veľmi pekne za mail aj za videá. Ďakujem za vašu ochotu a pomoc."',
    screenshot: '/images/reviews/email-adriana.webp',
    screenshotAlt: 'Reálny e-mail od Adriany po konzultácii',
    screenshotTheme: 'light',
  },
  {
    id: 'radim-ch',
    initials: 'R',
    name: 'Radim',
    source: 'E-mail po konzultácii',
    highlight: 'Jasná, stručná a zrozumiteľná kniha aj konzultácia.',
    dateLabel: 'Jún 2024',
    quote: '"Kniha mi připadá jasná, stručná a srozumitelná."',
    screenshot: '/images/reviews/email-radim.webp',
    screenshotAlt: 'Reálny e-mail od Radima po konzultácii a prečítaní e-booku',
    screenshotTheme: 'light',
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
 * Real anonymized Gmail screenshots from Dominik's inbox showing the real cost of trial-and-error.
 */
export const ANTI_REVIEWS: AntiReview[] = [
  {
    id: 'scam-3-years',
    tag: 'Podvod na Telegrame',
    title: '3 roky úspor preč',
    screenshot: '/images/reviews/anti-scam-3-years.webp',
    screenshotAlt: 'Anonymizovaný screenshot e-mailu o strate 3 rokov úspor v podvode',
    summary: 'Falošný profil, presmerovanie na Telegram a podvodná stránka stáli človeka 3 roky úspor.',
    context: 'Február 2024',
  },
  {
    id: 'stuck-btc',
    tag: 'Pochybná peňaženka',
    title: 'Vyše 0,4 BTC bez prístupu',
    screenshot: '/images/reviews/anti-stuck-btc.webp',
    screenshotAlt: 'Anonymizovaný screenshot e-mailu o zaseknutých vyše 0,4 BTC v pochybnej peňaženke',
    summary: 'Zostatok vyše 0,4 BTC v pochybnej peňaženke a technická chyba, pri ktorej hrozí strata celého vkladu.',
    context: 'November 2024',
  },
  {
    id: 'kyc-regret',
    tag: 'Chyba na štarte',
    title: 'Nákup cez burzu, ktorý prišiel ľúto',
    screenshot: '/images/reviews/anti-kyc-regret.webp',
    screenshotAlt: 'Anonymizovaný screenshot e-mailu o ľútosti po nákupe Bitcoinu s KYC',
    summary: 'Nákup cez burzu s občianskym bez premyslenia, ktorý človek oľutoval, keď tému spoznal hlbšie.',
    context: 'Marec 2025',
  },
  {
    id: 'youtube-chaos',
    tag: 'Podvodná finta',
    title: 'Peniaze na stránke, ktorá ani nie je peňaženka',
    screenshot: '/images/reviews/anti-youtube-chaos.webp',
    screenshotAlt: 'Anonymizovaný screenshot e-mailu po podvodnom navedení na CoinMarketCap',
    summary: 'Podvodníci ľudí často navigujú na CoinMarketCap alebo falošné appky, ktoré vôbec nie sú peňaženky. Človek potom nevie, kde jeho peniaze skončili.',
    context: 'Február 2024',
  },
]
