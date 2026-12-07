import type { Metadata } from 'next'
import NewsletterAdmin from '@/components/admin/newsletter/NewsletterAdmin'

export const metadata: Metadata = { title: 'Uvítacie maily · Admin' }

export default function AdminSekvenciePage() {
  return <NewsletterAdmin />
}
