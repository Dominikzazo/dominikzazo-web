'use client'

import { useEffect, useState } from 'react'
import type {
  ConfirmedSubscriberRecord,
  ConsultationRequestRecord,
  QuizLeadRecord,
} from '@/lib/bitcoinova-skola/notify'

type Tab = 'consultations' | 'quiz' | 'subscribers'

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('sk-SK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export default function KontaktyAdmin() {
  const [tab, setTab] = useState<Tab>('consultations')
  const [consultations, setConsultations] = useState<ConsultationRequestRecord[]>([])
  const [quizLeads, setQuizLeads] = useState<QuizLeadRecord[]>([])
  const [subscribers, setSubscribers] = useState<ConfirmedSubscriberRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const paramTab = new URLSearchParams(window.location.search).get('tab')
    const hasExplicitTab =
      paramTab === 'consultations' || paramTab === 'quiz' || paramTab === 'subscribers'
    if (hasExplicitTab) {
      setTab(paramTab)
    }

    fetch('/api/admin/bitcoinova-skola/leads')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!active) return
        const nextConsultations: ConsultationRequestRecord[] = d.consultations || []
        const nextQuiz: QuizLeadRecord[] = d.quizLeads || []
        const nextSubscribers: ConfirmedSubscriberRecord[] = d.subscribers || []

        setConsultations(nextConsultations)
        setQuizLeads(nextQuiz)
        setSubscribers(nextSubscribers)

        if (!hasExplicitTab && nextConsultations.length === 0) {
          if (nextSubscribers.length > 0) setTab('subscribers')
          else if (nextQuiz.length > 0) setTab('quiz')
        }
      })
      .catch(() => {
        if (active) setError('Nepodarilo sa načítať kontakty.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <a href="/admin/newsletter" className="text-[13px] text-stone-500 hover:text-neutral-900">
        ← naspäť na admin
      </a>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 mb-6">
        <div>
          <h1 className="font-heading font-bold text-[26px] tracking-[-0.02em] text-neutral-900">
            Kontakty a leady
          </h1>
          <p className="text-[14px] text-neutral-600 mt-1">
            Žiadosti o 30-minútový hovor, výsledky kvízu a potvrdení odberatelia zápiskov.
          </p>
        </div>

        <a
          href={`/api/admin/bitcoinova-skola/leads?export=${tab}`}
          className="inline-flex items-center justify-center rounded-full border border-stone-300 hover:border-neutral-900 px-4 py-2 text-[13px] font-semibold text-neutral-900 transition-colors whitespace-nowrap"
        >
          Stiahnuť CSV
        </a>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'consultations' as const, label: `30-min hovory (${consultations.length})` },
          { id: 'quiz' as const, label: `Výsledky kvízu (${quizLeads.length})` },
          { id: 'subscribers' as const, label: `Odberatelia (${subscribers.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
              tab === item.id
                ? 'bg-neutral-900 text-white'
                : 'border border-stone-200 text-neutral-700 hover:border-neutral-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-[14px] text-stone-500">Načítavam kontakty...</p>}
      {error && <p className="text-[14px] text-red-600">{error}</p>}

      {!loading && !error && tab === 'consultations' && (
        <div className="space-y-3">
          {consultations.length === 0 && (
            <p className="text-[14px] text-stone-500">Zatiaľ žiadne žiadosti o hovor.</p>
          )}
          {consultations.map((c, idx) => (
            <div key={`${c.email}-${c.createdAt}-${idx}`} className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <div className="font-semibold text-[15px] text-neutral-900">
                  {c.name} · <span className="font-normal text-neutral-600">{c.email}</span>
                </div>
                <span className="text-[12px] text-stone-500">{formatDate(c.createdAt)}</span>
              </div>
              {c.quizProfile && (
                <p className="text-[12px] font-semibold text-brand mb-2">Profil z kvízu: {c.quizProfile}</p>
              )}
              <p className="text-[14.5px] text-neutral-700 whitespace-pre-wrap leading-relaxed">{c.message}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && tab === 'quiz' && (
        <div className="space-y-3">
          {quizLeads.length === 0 && (
            <p className="text-[14px] text-stone-500">Zatiaľ žiadne vyplnené kvízy.</p>
          )}
          {quizLeads.map((q, idx) => (
            <div key={`${q.email}-${q.createdAt}-${idx}`} className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <div className="font-semibold text-[15px] text-neutral-900">
                  {q.firstName} · <span className="font-normal text-neutral-600">{q.email}</span>
                </div>
                <span className="text-[12px] text-stone-500">{formatDate(q.createdAt)}</span>
              </div>
              <p className="text-[13px] font-semibold text-brand mb-2">{q.title}</p>
              <div className="text-[12.5px] text-stone-600 flex flex-wrap gap-x-4 gap-y-1">
                <span>Cieľ: {q.answers.goal}</span>
                <span>Horizont: {q.answers.horizon}</span>
                <span>Skúsenosti: {q.answers.experience}</span>
                <span>Rozpočet: {q.answers.budget}</span>
                <span>KYC: {q.answers.privacy}</span>
                <span>Úschova: {q.answers.custody}</span>
                <span>Priorita: {q.answers.priority}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && tab === 'subscribers' && (
        <div className="space-y-2.5">
          {subscribers.length === 0 && (
            <p className="text-[14px] text-stone-500">Zatiaľ žiadni potvrdení odberatelia.</p>
          )}
          {subscribers.map((s) => (
            <div
              key={s.email}
              className="rounded-2xl border border-stone-200 bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="text-[14.5px] font-medium text-neutral-900">
                {s.email} {s.firstName ? <span className="text-stone-500">({s.firstName})</span> : null}
              </div>
              <span className="text-[12px] text-stone-500">{formatDate(s.confirmedAt)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
