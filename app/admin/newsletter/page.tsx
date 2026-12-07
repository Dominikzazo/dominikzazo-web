import type { Metadata } from 'next'
import NewsletterAdmin from '@/components/admin/newsletter/NewsletterAdmin'

export const metadata: Metadata = { title: 'Newsletter — admin' }

export default function NewsletterAdminPage() {
  return <NewsletterAdmin />
}
