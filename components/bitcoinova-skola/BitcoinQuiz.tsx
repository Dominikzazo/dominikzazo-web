'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  QUIZ_QUESTIONS,
  type QuizAnswers,
  type QuizQuestionKey,
  type QuizResult,
} from '@/lib/bitcoinova-skola/quiz-engine'
import ConsultationForm from './ConsultationForm'

type Stage = 'questions' | 'gate' | 'result'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SubstackAndCourseCard({
  youtubeCourseUrl,
  email,
  firstName,
  primary,
}: {
  youtubeCourseUrl: string
  email: string
  firstName: string
  primary: boolean
}) {
  const [subState, setSubState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [subMsg, setSubMsg] = useState('')

  async function handleOneClickSubscribe() {
    if (subState === 'loading' || subState === 'ok') return
    setSubState('loading')
    setSubMsg('')
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          firstName: firstName.trim() || undefined,
        }),
      })
      const data = await res.json()
      if (data.ok) {
        setSubState('ok')
        setSubMsg(`Poslal som ti potvrdzovací e-mail na ${email.trim().toLowerCase()}.`)
      } else {
        setSubState('error')
        setSubMsg(data.error || 'Nepodarilo sa prihlásiť. Skús to znova.')
      }
    } catch {
      setSubState('error')
      setSubMsg('Nepodarilo sa prihlásiť. Skús to znova.')
    }
  }

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-7 ${
        primary ? 'border-neutral-900 bg-white' : 'border-stone-200 bg-stone-50/70'
      }`}
    >
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-2">
        {primary ? 'Odporúčaný ďalší krok' : 'Ešte sa na hovor necítiš?'}
      </p>
      <h3 className="font-heading font-bold text-[21px] sm:text-[23px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-2.5">
        {primary
          ? 'Pozri si základy v pokoji bez tlaku.'
          : 'Pozri si najprv krátky kurz alebo čítaj nedeľné zápisky.'}
      </h3>
      <p className="text-[15px] leading-[1.65] text-neutral-600 mb-5">
        Pripravil som bezplatný YouTube kurz Úvod do Bitcoinu na jedno poobedie. Alebo sa pridaj do nedeľných zápiskov, kde píšem o peniazoch a pokojnejšom živote.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={youtubeCourseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold transition-colors ${
            primary
              ? 'bg-brand hover:bg-brand-hover text-white'
              : 'bg-neutral-900 hover:bg-neutral-800 text-white'
          }`}
        >
          <span>YouTube kurz Úvod do Bitcoinu</span>
          <span aria-hidden="true">→</span>
        </a>

        <button
          type="button"
          onClick={handleOneClickSubscribe}
          disabled={subState === 'loading' || subState === 'ok'}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 hover:border-neutral-900 bg-white px-5 py-3 text-[14px] font-semibold text-neutral-800 transition-colors disabled:opacity-70 cursor-pointer"
        >
          <span>
            {subState === 'loading'
              ? 'Posielam...'
              : subState === 'ok'
                ? 'Potvrdzovací e-mail odoslaný'
                : 'Odoberať nedeľné zápisky'}
          </span>
        </button>
      </div>
      {subMsg && (
        <p
          role={subState === 'error' ? 'alert' : 'status'}
          className={`mt-3 text-[13.5px] leading-relaxed ${
            subState === 'error' ? 'text-red-600' : 'text-neutral-700'
          }`}
        >
          {subMsg}
        </p>
      )}
    </div>
  )
}

/**
 * Interactive 7-question mobile-first Bitcoin quiz with deterministic 0-EUR evaluation.
 */
export default function BitcoinQuiz() {
  const [stage, setStage] = useState<Stage>('questions')
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({})
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [gateError, setGateError] = useState('')
  const [result, setResult] = useState<QuizResult | null>(null)
  const advanceTimerRef = useRef<number | null>(null)

  const currentQuestion = QUIZ_QUESTIONS[stepIndex]
  const totalQuestions = QUIZ_QUESTIONS.length
  const progressPercent =
    stage === 'questions' ? Math.round(((stepIndex + 1) / totalQuestions) * 100) : 100

  function handleOptionSelect(key: QuizQuestionKey, value: string) {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current)
    }

    setAnswers((prev) => ({ ...prev, [key]: value }))

    advanceTimerRef.current = window.setTimeout(() => {
      if (stepIndex < totalQuestions - 1) {
        setStepIndex((i) => i + 1)
      } else {
        setStage('gate')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 200)
  }

  function handleBackFromQuestion() {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current)
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1)
    }
  }

  function handleBackFromGate() {
    setGateError('')
    setStage('questions')
    setStepIndex(totalQuestions - 1)
  }

  async function handleGateSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleanName = firstName.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (!cleanName) {
      setGateError('Zadaj prosím svoje krstné meno.')
      return
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setGateError('Zadaj prosím platný e-mail.')
      return
    }

    setSubmitting(true)
    setGateError('')

    try {
      const res = await fetch('/api/bitcoinova-skola/quiz-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: cleanName,
          email: cleanEmail,
          answers,
          website,
        }),
      })
      const data = await res.json()
      if (res.ok && data.ok && data.result) {
        setResult(data.result)
        setStage('result')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setGateError(data.error || 'Nepodarilo sa vyhodnotiť kvíz. Skús to prosím znova.')
      }
    } catch {
      setGateError('Nepodarilo sa vyhodnotiť kvíz. Skús to prosím znova.')
    } finally {
      setSubmitting(false)
    }
  }

  function resetQuiz() {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current)
    }
    setAnswers({})
    setStepIndex(0)
    setResult(null)
    setGateError('')
    setStage('questions')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col">
      {/* Minimal focused top bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-3xl mx-auto h-full px-5 flex items-center justify-between gap-4">
          <Link
            href="/bitcoinova-skola"
            className="text-[14px] font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            ← Bitcoinová škola
          </Link>

          <span className="text-[12.5px] font-semibold text-stone-500 tabular-nums">
            {stage === 'questions' && `Otázka ${stepIndex + 1} zo ${totalQuestions}`}
            {stage === 'gate' && 'Posledný krok'}
            {stage === 'result' && 'Tvoj prehľad'}
          </span>
        </div>
      </header>

      <main className="flex-1 px-5 py-10 sm:py-14">
        {/* STAGE 1: QUESTIONS */}
        {stage === 'questions' && currentQuestion && (
          <div className="max-w-[600px] mx-auto">
            <div className="mb-8">
              <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <h1 className="font-heading font-bold text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.025em] text-neutral-900 mb-3">
              {currentQuestion.question}
            </h1>

            {currentQuestion.hint && (
              <p className="text-[14.5px] leading-[1.6] text-stone-500 mb-6">
                {currentQuestion.hint}
              </p>
            )}

            <div className={`space-y-3 ${currentQuestion.hint ? '' : 'mt-6'}`}>
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.key] === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleOptionSelect(currentQuestion.key, opt.value)}
                    className={`w-full text-left rounded-2xl border px-5 py-4 flex items-center gap-3.5 transition-colors cursor-pointer ${
                      selected
                        ? 'border-brand bg-orange-50/50 text-neutral-900'
                        : 'border-stone-200 hover:border-neutral-900 bg-white text-neutral-800'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        selected ? 'border-brand bg-brand' : 'border-stone-300 bg-white'
                      }`}
                    >
                      {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <span className="text-[15.5px] leading-[1.45] font-medium">{opt.label}</span>
                  </button>
                )
              })}
            </div>

            {stepIndex > 0 && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleBackFromQuestion}
                  className="text-[14px] font-medium text-stone-500 hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  ← Predošlá otázka
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: EMAIL GATE */}
        {stage === 'gate' && (
          <div className="max-w-[540px] mx-auto">
            <div className="mb-8">
              <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full w-full rounded-full bg-brand" />
              </div>
            </div>

            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
              Hotovo za pár sekúnd
            </p>
            <h1 className="font-heading font-bold text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.025em] text-neutral-900 mb-3">
              Mám jasno. Kam ti pošlem výsledok?
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-neutral-600 mb-7">
              Hneď na ďalšej obrazovke uvidíš svoj prehľad plusov, rizík a 5 krokov. Zároveň ti ho pošlem na e-mail, nech sa ti nestratí.
            </p>

            <form onSubmit={handleGateSubmit} noValidate className="space-y-3">
              <div>
                <label className="sr-only" htmlFor="quiz-first-name">
                  Krstné meno
                </label>
                <input
                  id="quiz-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value)
                    if (gateError) setGateError('')
                  }}
                  placeholder="Krstné meno"
                  autoComplete="given-name"
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-[15.5px] text-neutral-900 placeholder:text-stone-400 outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor="quiz-email">
                  Tvoj e-mail
                </label>
                <input
                  id="quiz-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (gateError) setGateError('')
                  }}
                  placeholder="tvoj@email.sk"
                  autoComplete="email"
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-[15.5px] text-neutral-900 placeholder:text-stone-400 outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                aria-hidden="true"
                className="sr-only"
              />

              {gateError && (
                <p role="alert" className="text-[13.5px] text-red-600">
                  {gateError}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white px-7 py-3.5 text-[15px] font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? 'Pripravujem prehľad...' : 'Ukázať môj prehľad'}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  onClick={handleBackFromGate}
                  className="text-[14px] font-medium text-stone-500 hover:text-neutral-900 transition-colors cursor-pointer text-left"
                >
                  ← Späť na poslednú otázku
                </button>
              </div>

              <p className="pt-2 text-[12.5px] text-stone-500">
                Pošlem ti len tvoj výsledok. Žiadny spam.
              </p>
            </form>
          </div>
        )}

        {/* STAGE 3: RESULT */}
        {stage === 'result' && result && (
          <div className="max-w-[680px] mx-auto space-y-6">
            <div>
              <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50/70 px-3.5 py-1 text-[12px] font-semibold text-brand mb-4">
                {result.badge}
              </span>
              <h1 className="font-heading font-bold text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.03em] text-neutral-900 mb-4">
                {result.title}
              </h1>
              <p className="text-[16.5px] leading-[1.68] text-neutral-600 mb-4">{result.intro}</p>
              <p className="inline-flex items-center rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-[13px] text-stone-600">
                Kópiu tohto prehľadu som ti poslal aj na {email.trim().toLowerCase()}.
              </p>
            </div>

            {/* 3-Column Profile Card */}
            <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-stone-500">
                  Profil tvojej cesty
                </h2>
                <span className="text-[12px] text-stone-400">Škála 1 až 5</span>
              </div>

              {(() => {
                const maxVal = Math.max(
                  result.chart.pohodlie,
                  result.chart.cena,
                  result.chart.sukromie,
                )
                const bars = [
                  { label: 'Pohodlie', value: result.chart.pohodlie },
                  { label: 'Cena', value: result.chart.cena },
                  { label: 'Súkromie', value: result.chart.sukromie },
                ]
                return (
                  <div className="grid grid-cols-3 gap-4 sm:gap-8 items-end pt-2">
                    {bars.map((bar) => {
                      const isPeak = bar.value === maxVal
                      const heightPct = bar.value * 20
                      return (
                        <div key={bar.label} className="flex flex-col items-center gap-2.5">
                          <span className="text-[13px] font-semibold text-neutral-900 tabular-nums">
                            {bar.value}/5
                          </span>
                          <div className="w-full max-w-[76px] h-28 rounded-xl bg-stone-100 flex items-end overflow-hidden">
                            <div
                              className={`w-full rounded-t-xl transition-all duration-500 ${
                                isPeak ? 'bg-brand' : 'bg-neutral-900'
                              }`}
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-stone-600">
                            {bar.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )
              })()}
            </div>

            {/* Plusy & Riziká */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-700 mb-3.5">
                  Plusy tejto cesty
                </h2>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.6] text-neutral-700">
                  {result.pros.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-emerald-600 font-bold mt-0.5">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand mb-3.5">
                  Riziká, s ktorými rátaj
                </h2>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.6] text-neutral-700">
                  {result.risks.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-brand font-bold mt-0.5">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 px-5 py-4 text-[14.5px] leading-[1.6] text-neutral-600">
              {result.alternativesSummary}
            </div>

            {/* 5 praktických krokov */}
            <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-7">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-5">
                5 praktických krokov pre teba
              </h2>
              <ol className="space-y-4">
                {result.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5 text-[15px] leading-[1.6] text-neutral-800">
                    <span className="w-7 h-7 rounded-full border border-stone-200 bg-stone-50 text-[12px] font-bold text-neutral-900 flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* CTA Ordering based on profile */}
            {result.recommendCallFirst ? (
              <>
                <div className="rounded-3xl border border-neutral-900 bg-white p-6 sm:p-8">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-brand mb-2">
                    Osobný ďalší krok · 30 minút zadarmo
                  </p>
                  <h2 className="font-heading font-bold text-[23px] sm:text-[26px] leading-[1.18] tracking-[-0.02em] text-neutral-900 mb-2.5">
                    Chceš si tieto kroky prejsť na 30-minútovom hovore?
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-neutral-600 mb-5">
                    Meno a e-mail už mám z kvízu. Stačí doplniť jednu vetu, čo teraz najviac riešiš, a osobne sa ti ozvem.
                  </p>
                  <ConsultationForm
                    defaultName={firstName.trim()}
                    defaultEmail={email.trim().toLowerCase()}
                    quizProfile={result.title}
                    compact
                  />
                </div>

                <SubstackAndCourseCard
                  youtubeCourseUrl={result.youtubeCourseUrl}
                  email={email.trim().toLowerCase()}
                  firstName={firstName.trim()}
                  primary={false}
                />
              </>
            ) : (
              <>
                <SubstackAndCourseCard
                  youtubeCourseUrl={result.youtubeCourseUrl}
                  email={email.trim().toLowerCase()}
                  firstName={firstName.trim()}
                  primary={true}
                />

                <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-7">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-2">
                    Alebo sa rovno opýtaj
                  </p>
                  <h2 className="font-heading font-bold text-[21px] sm:text-[23px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-2">
                    Máš konkrétnu otázku na 30-minútový hovor?
                  </h2>
                  <p className="text-[14.5px] leading-[1.6] text-neutral-600 mb-5">
                    Ak chceš prebrať svoju situáciu osobne 1:1, napíš mi v skratke čo riešiš.
                  </p>
                  <ConsultationForm
                    defaultName={firstName.trim()}
                    defaultEmail={email.trim().toLowerCase()}
                    quizProfile={result.title}
                    compact
                  />
                </div>
              </>
            )}

            {/* Quiet reference tools */}
            {result.resources.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-3.5">
                  Overené nástroje a komunita, ak chceš ísť po vlastnej osi
                </h2>
                <div className="divide-y divide-stone-100">
                  {result.resources.map((res) => (
                    <a
                      key={res.id}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group"
                    >
                      <div>
                        <div className="text-[14.5px] font-semibold text-neutral-900 group-hover:text-brand transition-colors">
                          {res.name}
                        </div>
                        <div className="text-[13px] text-stone-500">{res.description}</div>
                      </div>
                      <span className="text-[14px] text-stone-400 group-hover:text-neutral-900 shrink-0">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-stone-500">
              <p>
                Tento kvíz je vzdelávací prehľad, nie finančné poradenstvo. Každé rozhodnutie robíš na vlastnú zodpovednosť.
              </p>
              <button
                type="button"
                onClick={resetQuiz}
                className="text-[13px] font-semibold text-neutral-700 hover:text-neutral-900 underline underline-offset-4 whitespace-nowrap cursor-pointer text-left"
              >
                Zopakovať kvíz
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
