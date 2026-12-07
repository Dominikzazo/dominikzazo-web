import type { Metadata } from 'next'
import { getMember } from '@/lib/members/session'
import SimpleMailComposer from '@/components/admin/newsletter/SimpleMailComposer'

export const metadata: Metadata = { title: 'Napísať mail · Admin' }

export default async function AdminPoslatPage() {
  const m = await getMember()
  return <SimpleMailComposer adminEmail={m.email ?? ''} />
}
