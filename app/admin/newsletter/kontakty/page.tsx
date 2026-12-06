import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getMember } from '@/lib/members/session'
import KontaktyAdmin from '@/components/admin/newsletter/KontaktyAdmin'

export const metadata: Metadata = { title: 'Kontakty a leady · Admin' }

export default async function AdminKontaktyPage() {
  const m = await getMember()
  if (!m.isAdmin) redirect('/')

  return <KontaktyAdmin />
}
