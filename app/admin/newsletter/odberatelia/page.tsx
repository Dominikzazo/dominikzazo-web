import type { Metadata } from 'next'
import Odberatelia from '@/components/admin/newsletter/Odberatelia'

export const metadata: Metadata = { title: 'Odberatelia — newsletter admin' }

export default function OdberateliaPage() {
  return <Odberatelia />
}
