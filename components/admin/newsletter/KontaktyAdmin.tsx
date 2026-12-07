'use client'

import { useEffect, useMemo, useState } from 'react'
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
  const [handledSet, setHandledSet] = useState<Set<string>>(new Set())
  const [togglingKey, setTogglingKey] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null)
  const [query, setQuery] = useState('')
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
        const nextHandled: string[] = d.handledKeys || []

        setConsultations(nextConsultations)
        setQuizLeads(nextQuiz)
        setSubscribers(nextSubscribers)
        setHandledSet(new Set(nextHandled))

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

  async function toggleHandled(key: string) {
    const nextHandled = !handledSet.has(key)
    setTogglingKey(key)
    setHandledSet((prev) => {
      const next = new Set(prev)
      if (nextHandled) next.add(key)
      else next.delete(key)
      return next
    })
    try {
      const res = await fetch('/api/admin/bitcoinova-skola/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, handled: nextHandled }),
      })
      if (!res.ok) throw new Error('patch failed')
    } catch {
      setHandledSet((prev) => {
        const revert = new Set(prev)
        if (nextHandled) revert.delete(key)
        else revert.add(key)
        return revert
      })
    } finally {
      setTogglingKey(null)
    }
  }

  async function copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(email)
      setTimeout(() => setCopiedEmail((curr) => (curr === email ? null : curr)), 1600)
    } catch {
      // clipboard blocked
    }
  }

  const needle = query.trim().toLowerCase()

  const filteredConsultations = useMemo(() => {
    if (!needle) return consultations
    return consultations.filter(
      (c) =>
        c.name.toLowerCase().includes(needle) ||
        c.email.toLowerCase().includes(needle) ||
        c.message.toLowerCase().includes(needle) ||
        (c.quizProfile || '').toLowerCase().includes(needle),
    )
  }, [consultations, needle])

  const filteredQuiz = useMemo(() => {
    if (!needle) return quizLeads
    return quizLeads.filter(
      (q) =>
        q.firstName.toLowerCase().includes(needle) ||
        q.email.toLowerCase().includes(needle) ||
        q.title.toLowerCase().includes(needle),
    )
  }, [quizLeads, needle])

  const filteredSubscribers = useMemo(() => {
    if (!needle) return subscribers
    return subscribers.filter(
      (s) =>
        s.email.toLowerCase().includes(needle) ||
        (s.firstName || '').toLowerCase().includes(needle),
    )
  }, [subscribers, needle])

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading font-bold text-[26px] tracking-[-0.02em] text-neutral-900">
            Kontakty
          </h1>
          <p className="text-[14px] text-neutral-600 mt-1">
            Žiadosti o 30-minútový hovor, výsledky kvízu a potvrdení odberatelia zápiskov.
          </p>
        </div>

        <a
          href={`/api/admin/bitcoinova-skola/leads?export=${tab}`}
          className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white hover:border-neutral-900 px-4 py-2 text-[13px] font-semibold text-neutral-900 transition-colors whitespace-nowrap no-underline"
        >
          Stiahnuť CSV
        </a>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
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
                : 'border border-stone-200 bg-white text-neutral-700 hover:border-neutral-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Hľadať podľa mena, e-mailu alebo témy..."
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-[14px] text-neutral-900 placeholder:text-stone-400 focus:border-neutral-900 focus:outline-none"
        />
      </div>

      {loading && <p className="text-[14px] text-stone-500">Načítavam kontakty...</p>}
      {error && <p className="text-[14px] text-red-600">{error}</p>}

      {!loading && !error && tab === 'consultations' && (
        <div className="space-y-3">
          {filteredConsultations.length === 0 && (
            <p className="text-[14px] text-stone-500">
              {consultations.length === 0
                ? 'Zatiaľ žiadne žiadosti o hovor.'
                : 'Nič nesedí na toto vyhľadávanie.'}
            </p>
          )}
          {filteredConsultations.map((c, idx) => {
            const leadKey = `consultation:${c.email}:${c.createdAt}`
            const handled = handledSet.has(leadKey)
            return (
              <div
                key={`${leadKey}-${idx}`}
                className={`rounded-2xl border bg-white p-5 transition-opacity ${
                  handled ? 'border-stone-200 opacity-70' : 'border-stone-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="font-semibold text-[15px] text-neutral-900">
                      {c.name} · <span className="font-normal text-neutral-600">{c.email}</span>
                    </div>
                    <span className="text-[12px] text-stone-500">{formatDate(c.createdAt)}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyEmail(c.email)}
                      className="rounded-full border border-stone-200 hover:border-neutral-900 px-3 py-1 text-[12px] font-medium text-neutral-700 transition-colors cursor-pointer"
                    >
                      {copiedEmail === c.email ? 'Skopírované' : 'Kopírovať e-mail'}
                    </button>
                    <button
                      type="button"
                      disabled={togglingKey === leadKey}
                      onClick={() => toggleHandled(leadKey)}
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                        handled
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-orange-50 text-brand border border-orange-200 hover:bg-orange-100'
                      }`}
                    >
                      {handled ? 'Vybavené' : 'Označiť ako vybavené'}
                    </button>
                  </div>
                </div>
                {c.quizProfile && (
                  <p className="text-[12px] font-semibold text-brand mb-2">
                    Profil z kvízu: {c.quizProfile}
                  </p>
                )}
                <p className="text-[14.5px] text-neutral-700 whitespace-pre-wrap leading-relaxed">
                  {c.message}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {!loading && !error && tab === 'quiz' && (
        <div className="space-y-3">
          {filteredQuiz.length === 0 && (
            <p className="text-[14px] text-stone-500">
              {quizLeads.length === 0
                ? 'Zatiaľ žiadne vyplnené kvízy.'
                : 'Nič nesedí na toto vyhľadávanie.'}
            </p>
          )}
          {filteredQuiz.map((q, idx) => {
            const leadKey = `quiz:${q.email}:${q.createdAt}`
            const handled = handledSet.has(leadKey)
            return (
              <div
                key={`${leadKey}-${idx}`}
                className={`rounded-2xl border border-stone-200 bg-white p-5 transition-opacity ${
                  handled ? 'opacity-70' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="font-semibold text-[15px] text-neutral-900">
                      {q.firstName} · <span className="font-normal text-neutral-600">{q.email}</span>
                    </div>
                    <span className="text-[12px] text-stone-500">{formatDate(q.createdAt)}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyEmail(q.email)}
                      className="rounded-full border border-stone-200 hover:border-neutral-900 px-3 py-1 text-[12px] font-medium text-neutral-700 transition-colors cursor-pointer"
                    >
                      {copiedEmail === q.email ? 'Skopírované' : 'Kopírovať e-mail'}
                    </button>
                    <button
                      type="button"
                      disabled={togglingKey === leadKey}
                      onClick={() => toggleHandled(leadKey)}
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                        handled
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'border border-stone-200 text-neutral-600 hover:border-neutral-900'
                      }`}
                    >
                      {handled ? 'Vybavené' : 'Označiť ako vybavené'}
                    </button>
                  </div>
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
            )
          })}
        </div>
      )}

      {!loading && !error && tab === 'subscribers' && (
        <div className="space-y-2.5">
          {filteredSubscribers.length === 0 && (
            <p className="text-[14px] text-stone-500">
              {subscribers.length === 0
                ? 'Zatiaľ žiadni potvrdení odberatelia.'
                : 'Nič nesedí na toto vyhľadávanie.'}
            </p>
          )}
          {filteredSubscribers.map((s) => (
            <div
              key={s.email}
              className="rounded-2xl border border-stone-200 bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="text-[14.5px] font-medium text-neutral-900">
                {s.email}{' '}
                {s.firstName ? <span className="text-stone-500">({s.firstName})</span> : null}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-stone-500">
                  {s.confirmedAt ? formatDate(s.confirmedAt) : ''}
                </span>
                <button
                  type="button"
                  onClick={() => copyEmail(s.email)}
                  className="rounded-full border border-stone-200 hover:border-neutral-900 px-3 py-1 text-[12px] font-medium text-neutral-700 transition-colors cursor-pointer"
                >
                  {copiedEmail === s.email ? 'Skopírované' : 'Kopírovať'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
