import type { Metadata } from 'next'
import KontaktyAdmin from '@/components/admin/newsletter/KontaktyAdmin'

export const metadata: Metadata = { title: 'Kontakty · Admin' }

export default function AdminKontaktyPage() {
  return <KontaktyAdmin />
}
