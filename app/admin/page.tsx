import Link from 'next/link'
import {
  readConfirmedNewsletterSubscribers,
  readConsultationRequests,
  readQuizLeads,
} from '@/lib/bitcoinova-skola/notify'
import { readData } from '@/lib/newsletter/store'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Admin prehľad · Dominik Žažo' }

const CARD_CLASS =
  'group rounded-2xl border border-stone-200 bg-white p-5 transition-colors hover:border-neutral-900 no-underline block'

export default async function AdminOverviewPage() {
  const [consultations, quizLeads, subscribers, newsletterData] = await Promise.all([
    readConsultationRequests(),
    readQuizLeads(),
    readConfirmedNewsletterSubscribers(),
    readData(),
  ])

  const quickStats = [
    {
      label: '30-min hovory',
      count: consultations.length,
      href: '/admin/newsletter/kontakty?tab=consultations',
      note: 'žiadosti z webu a kvízu',
    },
    {
      label: 'Výsledky kvízu',
      count: quizLeads.length,
      href: '/admin/newsletter/kontakty?tab=quiz',
      note: 'vyplnené profily Bitcoinovej školy',
    },
    {
      label: 'Potvrdení odberatelia',
      count: subscribers.length,
      href: '/admin/newsletter/kontakty?tab=subscribers',
      note: 'aktívne kontakty na zápisky',
    },
  ]

  const sections = [
    {
      title: 'Kontakty, kvíz a CSV export',
      description: 'Všetky žiadosti o hovor, odpovede z kvízu a potvrdené e-maily na jednom mieste.',
      href: '/admin/newsletter/kontakty',
      accent: true,
    },
    {
      title: 'Napísať týždenné číslo',
      description: 'Priprav a pošli nové nedeľné zápisky celému zoznamu odberateľov.',
      href: '/admin/newsletter/tyzdenne',
      accent: false,
    },
    {
      title: `Email sekvencie (${newsletterData.sequences.length})`,
      description: 'Nastavenie automatických uvítacích sérií po prihlásení na odber.',
      href: '/admin/newsletter',
      accent: false,
    },
    {
      title: 'Odberatelia v sekvenciách',
      description: 'Prehľad zapísaných odberateľov, ich postupu v sérii aj hlavného zoznamu.',
      href: '/admin/newsletter/odberatelia',
      accent: false,
    },
    {
      title: 'História odoslaných mailov',
      description: 'Archív odoslaných týždenných čísel a doručenia cez Resend.',
      href: '/admin/newsletter/historia',
      accent: false,
    },
    {
      title: 'Správa obsahu webu a Kruhu',
      description: 'Úpravy pre Domov, Knihy, Mapu, Mesačný edit a prémiový obsah Kruhu.',
      href: '/clenska/admin',
      accent: false,
    },
  ]

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">
        Admin
      </p>
      <h1 className="font-heading font-bold text-[28px] tracking-[-0.02em] text-neutral-900">
        Admin prehľad
      </h1>
      <p className="text-[14.5px] text-neutral-600 mt-1.5 mb-8">
        Všetky kontakty z webu, výsledky Bitcoin kvízu, newsletter a správa obsahu na jednom mieste.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
        {quickStats.map((stat) => (
          <Link key={stat.href} href={stat.href} className={CARD_CLASS}>
            <div className="text-[12px] font-medium text-stone-500">{stat.label}</div>
            <div className="font-heading font-bold text-[30px] leading-tight text-neutral-900 mt-1 group-hover:text-brand transition-colors">
              {stat.count}
            </div>
            <div className="text-[12px] text-neutral-500 mt-1">{stat.note}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className={`${CARD_CLASS} ${section.accent ? 'border-orange-200 bg-orange-50/40' : ''}`}
          >
            <h2 className="font-heading font-bold text-[16px] text-neutral-900 group-hover:text-brand transition-colors">
              {section.title}
            </h2>
            <p className="text-[13.5px] leading-relaxed text-neutral-600 mt-1.5">
              {section.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  )
}
