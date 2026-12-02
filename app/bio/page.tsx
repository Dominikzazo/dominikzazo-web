import type { Metadata } from 'next'
import BioPage from '@/components/bio/BioPage'
import { getLatestSubstackPosts } from '@/lib/substack'

export const metadata: Metadata = {
  title: 'Dominik Žažo · Odkazy a zápisky',
  description:
    'Učím (sa) žiť uvedomelý život. Najnovšie zápisky zo Substacku, kurz Úvod do Bitcoinu a odkazy z Instagramu.',
  openGraph: {
    title: 'Dominik Žažo · Odkazy a zápisky',
    description:
      'Najnovšie zápisky zo Substacku, kurz Úvod do Bitcoinu a odkazy z Instagramu.',
    type: 'profile',
  },
}

export default async function BioRoutePage() {
  const posts = await getLatestSubstackPosts(4)
  return <BioPage posts={posts} />
}
