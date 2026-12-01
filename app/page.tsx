import LandingPage from '@/components/landing/LandingPage'
import { getLatestSubstackPosts } from '@/lib/substack'

export type SectionId = 'home' | 'maj' | 'myslienky' | 'citam' | 'cestovanie' | 'projekty' | 'o-mne'

export default async function HomePage() {
  const posts = await getLatestSubstackPosts(3)
  return <LandingPage posts={posts} />
}

