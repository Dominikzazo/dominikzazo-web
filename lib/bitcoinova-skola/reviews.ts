export interface VerifiedReview {
  id: string
  initials: string
  name: string
  source: string
  quote: string
  videoUrl?: string
}

/**
 * All 6 verified Facebook reviews collected by Dominik, without altering the authentic meaning.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'roberto-totti',
    initials: 'RT',
    name: 'Roberto Totti',
    source: 'Overená recenzia · Facebook',
    quote:
      '"Výborný nápad založiť niečo tohto charakteru. Pre mnohých, ktorí nemajú žiadne znalosti, ale aj pre pokročilých. Príjemná komunikácia, odborný a osobný prístup. Odporúčam."',
  },
  {
    id: 'radovan-misik',
    initials: 'RM',
    name: 'Radovan Mišík',
    source: 'Overená recenzia · Facebook',
    quote:
      '"Naozaj perfektný projekt, ktorý je veľmi nápomocný pre začínajúcich bitcoinerov. Dominik vie všetko vysvetliť tak, aby tomu chápal aj úplný laik. Odporúčam na začiatok vyskúšať úvodnú konzultáciu."',
  },
  {
    id: 'martin-kristak',
    initials: 'MK',
    name: 'Martin Krišťak',
    source: 'Overená recenzia · Facebook',
    quote:
      '"Super projekt, ktorý jasne vysvetlí čo je a ako funguje Bitcoin. Dominik mi vysvetlil základy a odpovedal na všetky otázky. Skvelý prístup, odporúčam pre začiatočníkov a určite aj pokročilí by si z toho niečo vzali."',
  },
  {
    id: 'josto-maslej',
    initials: 'JM',
    name: 'Jošto Mašlej',
    source: 'Overená recenzia · Facebook',
    quote:
      '"S Dominikom som mal už pár sedení a určite ho môžem doporučiť. ... Skvelý kouč aj pre začiatočníkov aj pre pokročilých. Veľa jeho rád mi ušetrilo čas hľadania informácií na internete."',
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
]
