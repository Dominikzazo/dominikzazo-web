import type { Metadata } from 'next'
import SiteHeader from '@/components/landing/SiteHeader'
import SiteFooter from '@/components/landing/SiteFooter'
import ZapiskyArchive from '@/components/landing/ZapiskyArchive'
import { getLatestSubstackPosts } from '@/lib/substack'

export const metadata: Metadata = {
  title: 'Zápisky · Dominik Žažo',
  description:
    'Archív nedeľných zápiskov o peniazoch, čase, viere a pokojnejšom živote mimo autopilota.',
}

export default async function ZapiskyPage() {
  const posts = await getLatestSubstackPosts(50)

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <SiteHeader />
      <ZapiskyArchive posts={posts} />
      <SiteFooter />
    </div>
  )
}
