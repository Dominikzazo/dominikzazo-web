export interface BioLinkItem {
  id: string
  title: string
  subtitle?: string
  url: string
  badge?: string
  active?: boolean
}

export interface RecommendedCreator {
  name: string
  topic?: string
  links: { label: string; url: string }[]
}

export const BIO_PROFILE = {
  name: 'Dominik Žažo',
  avatar: '/avatar-dominik.jpg',
  avatarAlt: 'Dominik Žažo',
  tagline:
    'Učím (sa) žiť uvedomelý život. Píšem nedeľné zápisky o tom, ako lepšie prežiť dnešný deň aj najbližších 10 rokov - od pokoja až po ekonómiu a Bitcoin.',
}

/**
 * Operatívne odkazy spomínané v IG karuseloch.
 * Pre pridanie alebo vypnutie odkazu stačí upraviť položku v tomto zozname.
 */
export const CAROUSEL_LINKS: BioLinkItem[] = [
  {
    id: 'uvod-do-bitcoinu',
    badge: 'ZDARMA · YOUTUBE',
    title: 'Kurz Úvod do Bitcoinu',
    subtitle: 'Krátky video zoznam na jedno poobedie. Všetko, čo potrebuješ na začiatok.',
    url: 'https://youtube.com/playlist?list=PLcIRFaJVDEmBTN1iIC3Uy8pLAu6AAVfsN',
    active: true,
  },
]

/**
 * Odporúčaní tvorcovia spomínaní v poslednom Substacku a karuseli.
 */
export const RECOMMENDED_CREATORS: RecommendedCreator[] = [
  {
    name: 'Juraj Karpiš',
    topic: 'Ekonómia a peniaze',
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/jurajkarpis/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@zpdz' },
    ],
  },
  {
    name: 'Ekonómia ľudskou rečou',
    topic: 'Zrozumiteľná ekonómia',
    links: [{ label: 'Instagram', url: 'https://www.instagram.com/ekonomia_ludskou_recou/' }],
  },
  {
    name: 'Dominik Stroukal',
    topic: 'Ekonómia a Bitcoin',
    links: [{ label: 'Instagram', url: 'https://www.instagram.com/stroukal/' }],
  },
  {
    name: 'Kicom',
    topic: 'Bitcoin',
    links: [{ label: 'YouTube', url: 'https://www.youtube.com/@Kicom_21' }],
  },
  {
    name: 'Josef Tětek (Stackuj)',
    topic: 'Bitcoin',
    links: [{ label: 'YouTube', url: 'https://www.youtube.com/@stackuj' }],
  },
  {
    name: 'Juraj Bednár',
    topic: 'Sloboda a Bitcoin',
    links: [{ label: 'YouTube', url: 'https://www.youtube.com/@jurbed' }],
  },
]
