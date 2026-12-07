import Link from 'next/link'
import {
  readConfirmedNewsletterSubscribers,
  readConsultationRequests,
  readHandledLeadKeys,
  readQuizLeads,
} from '@/lib/bitcoinova-skola/notify'
import { readData } from '@/lib/newsletter/store'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Admin prehľad · Dominik Žažo' }

const CARD_CLASS =
  'group rounded-2xl border border-stone-200 bg-white p-5 transition-colors hover:border-neutral-900 no-underline block'

function formatShortDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('sk-SK', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export default async function AdminOverviewPage() {
  const [consultations, quizLeads, subscribers, handledKeys, newsletterData] = await Promise.all([
    readConsultationRequests(),
    readQuizLeads(),
    readConfirmedNewsletterSubscribers(),
    readHandledLeadKeys(),
    readData(),
  ])

  const handledSet = new Set(handledKeys)
  const openConsultations = consultations.filter(
    (c) => !handledSet.has(`consultation:${c.email}:${c.createdAt}`),
  ).length

  const latestActivity = [
    ...consultations.map((c) => ({
      id: `consultation:${c.email}:${c.createdAt}`,
      kind: 'Hovor' as const,
      name: c.name,
      email: c.email,
      summary: c.message,
      createdAt: c.createdAt,
      href: '/admin/kontakty?tab=consultations',
      handled: handledSet.has(`consultation:${c.email}:${c.createdAt}`),
    })),
    ...quizLeads.map((q) => ({
      id: `quiz:${q.email}:${q.createdAt}`,
      kind: 'Kvíz' as const,
      name: q.firstName,
      email: q.email,
      summary: q.title,
      createdAt: q.createdAt,
      href: '/admin/kontakty?tab=quiz',
      handled: handledSet.has(`quiz:${q.email}:${q.createdAt}`),
    })),
  ]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 5)

  const activeSequences = newsletterData.sequences.filter((s) => s.active).length

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">
        Admin
      </p>
      <h1 className="font-heading font-bold text-[28px] tracking-[-0.02em] text-neutral-900">
        Prehľad
      </h1>
      <p className="text-[14.5px] text-neutral-600 mt-1.5 mb-8">
        Všetky kontakty z webu, výsledky Bitcoin kvízu a odosielanie zápiskov na jednom mieste.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
        <Link href="/admin/kontakty?tab=consultations" className={CARD_CLASS}>
          <div className="text-[12px] font-medium text-stone-500">30-min hovory</div>
          <div className="font-heading font-bold text-[30px] leading-tight text-neutral-900 mt-1 group-hover:text-brand transition-colors">
            {consultations.length}
          </div>
          <div className="text-[12px] text-neutral-500 mt-1">
            {openConsultations > 0 ? `${openConsultations} čaká na odpoveď` : 'všetky vybavené'}
          </div>
        </Link>

        <Link href="/admin/kontakty?tab=quiz" className={CARD_CLASS}>
          <div className="text-[12px] font-medium text-stone-500">Výsledky kvízu</div>
          <div className="font-heading font-bold text-[30px] leading-tight text-neutral-900 mt-1 group-hover:text-brand transition-colors">
            {quizLeads.length}
          </div>
          <div className="text-[12px] text-neutral-500 mt-1">vyplnené profily</div>
        </Link>

        <Link href="/admin/kontakty?tab=subscribers" className={CARD_CLASS}>
          <div className="text-[12px] font-medium text-stone-500">Odberatelia zápiskov</div>
          <div className="font-heading font-bold text-[30px] leading-tight text-neutral-900 mt-1 group-hover:text-brand transition-colors">
            {subscribers.length}
          </div>
          <div className="text-[12px] text-neutral-500 mt-1">potvrdené kontakty</div>
        </Link>
      </div>

      <section className="mb-8">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-heading font-bold text-[17px] text-neutral-900">
            Najnovšie kontakty
          </h2>
          <Link
            href="/admin/kontakty"
            className="text-[13px] font-semibold text-brand hover:text-brand-hover no-underline"
          >
            Otvoriť všetky →
          </Link>
        </div>

        {latestActivity.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-6 text-[14px] text-stone-500">
            Zatiaľ neprišli žiadne žiadosti o hovor ani výsledky kvízu.
          </div>
        ) : (
          <div className="space-y-2.5">
            {latestActivity.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 hover:border-neutral-900 transition-colors no-underline"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        item.kind === 'Hovor'
                          ? 'bg-orange-100 text-brand'
                          : 'bg-stone-100 text-neutral-700'
                      }`}
                    >
                      {item.kind}
                    </span>
                    <span className="font-semibold text-[14.5px] text-neutral-900">
                      {item.name}
                    </span>
                    <span className="text-[13px] text-stone-500 truncate">{item.email}</span>
                    {item.handled && (
                      <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 rounded-full px-2 py-0.5">
                        vybavené
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] text-neutral-600 truncate mt-1">{item.summary}</p>
                </div>
                <span className="text-[12px] text-stone-500 whitespace-nowrap">
                  {formatShortDate(item.createdAt)}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <Link href="/admin/poslat" className={`${CARD_CLASS} border-orange-200 bg-orange-50/40`}>
          <h2 className="font-heading font-bold text-[16px] text-neutral-900 group-hover:text-brand transition-colors">
            Napísať mail odberateľom
          </h2>
          <p className="text-[13.5px] leading-relaxed text-neutral-600 mt-1.5">
            Čistý osobný list bez šablón, test na vlastný e-mail a história doručenia.
          </p>
        </Link>

        <Link href="/admin/sekvencie" className={CARD_CLASS}>
          <h2 className="font-heading font-bold text-[16px] text-neutral-900 group-hover:text-brand transition-colors">
            Uvítacie maily ({activeSequences} aktívne)
          </h2>
          <p className="text-[13.5px] leading-relaxed text-neutral-600 mt-1.5">
            Automatické uvítacie správy po potvrdení odberu a prehľad ľudí v sérii.
          </p>
        </Link>
      </div>
    </main>
  )
}
