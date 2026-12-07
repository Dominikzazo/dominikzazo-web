'use client'

import { useEffect, useState } from 'react'
import Historia from './Historia'

type View = 'compose' | 'historia'

export default function SimpleMailComposer({ adminEmail }: { adminEmail: string }) {
  const [view, setView] = useState<View>('compose')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [greeting, setGreeting] = useState(true)
  const [testEmail, setTestEmail] = useState(adminEmail)
  const [busy, setBusy] = useState<'' | 'test' | 'send'>('')
  const [confirmSend, setConfirmSend] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('view')
    if (v === 'historia') setView('historia')
  }, [])

  const complete = subject.trim().length > 0 && body.trim().length > 0

  async function doSend(action: 'test' | 'send') {
    setBusy(action)
    setMsg(null)
    setConfirmSend(false)
    try {
      const res = await fetch('/api/admin/newsletter/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          testEmail,
          issue: { subject, body, greeting },
        }),
      })
      const data = await res.json()
      if (data.ok) {
        setMsg({
          kind: 'ok',
          text:
            action === 'test'
              ? `Testovací mail odoslaný na ${testEmail}.`
              : 'Mail bol odoslaný všetkým potvrdeným odberateľom.',
        })
        if (action === 'send') {
          setSubject('')
          setBody('')
        }
      } else {
        setMsg({ kind: 'err', text: data.error || 'Nepodarilo sa odoslať.' })
      }
    } catch {
      setMsg({ kind: 'err', text: 'Nepodarilo sa odoslať.' })
    } finally {
      setBusy('')
    }
  }

  const previewBlocks = body
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading font-bold text-[26px] tracking-[-0.02em] text-neutral-900">
            Napísať mail
          </h1>
          <p className="text-[14px] text-neutral-600 mt-1">
            Osobný list pre všetkých potvrdených odberateľov zápiskov a prehľad doručenia.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView('compose')}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              view === 'compose'
                ? 'bg-neutral-900 text-white'
                : 'border border-stone-200 bg-white text-neutral-700 hover:border-neutral-900'
            }`}
          >
            Napísať
          </button>
          <button
            type="button"
            onClick={() => setView('historia')}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              view === 'historia'
                ? 'bg-neutral-900 text-white'
                : 'border border-stone-200 bg-white text-neutral-700 hover:border-neutral-900'
            }`}
          >
            História odoslaných
          </button>
        </div>
      </div>

      {view === 'historia' ? (
        <Historia embedded />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
            <div>
              <label
                htmlFor="mail-subject"
                className="block text-[13px] font-semibold text-neutral-900 mb-1.5"
              >
                Predmet
              </label>
              <input
                id="mail-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="napr. Prečo som zmenil pohľad na šetrenie"
                className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-[14.5px] text-neutral-900 placeholder:text-stone-400 focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="mail-body"
                  className="text-[13px] font-semibold text-neutral-900"
                >
                  Text mailu
                </label>
                <span className="text-[12px] text-stone-500">
                  Odkazy fungujú priamo cez URL alebo [text](https://...)
                </span>
              </div>
              <textarea
                id="mail-body"
                rows={11}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Napíš list tak, ako by si ho písal kamarátovi na Kofole. Prázdny riadok vytvorí nový odsek."
                className="w-full rounded-xl border border-stone-200 px-3.5 py-3 text-[15px] leading-relaxed text-neutral-900 placeholder:text-stone-400 focus:border-neutral-900 focus:outline-none resize-y"
              />
            </div>

            <label className="inline-flex items-center gap-2.5 text-[13.5px] text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={greeting}
                onChange={(e) => setGreeting(e.target.checked)}
                className="h-4 w-4 rounded border-stone-300 accent-neutral-900"
              />
              Pridať oslovenie na začiatok (Ahoj Peter,)
            </label>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500 mb-2.5">
              Náhľad v schránke
            </p>
            <div className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-8">
              <div className="pb-4 border-b border-stone-200 text-[15px] font-bold text-neutral-900">
                Dominik Žažo
              </div>
              <div className="pt-6 text-[15.5px] leading-[1.7] text-neutral-800 space-y-4">
                {greeting && <p className="m-0">Ahoj Peter,</p>}
                {previewBlocks.length === 0 ? (
                  <p className="m-0 text-stone-400">Tu uvidíš svoj text presne tak, ako príde čitateľom...</p>
                ) : (
                  previewBlocks.map((block, i) => (
                    <p key={i} className="m-0 whitespace-pre-line">
                      {block}
                    </p>
                  ))
                )}
                <p className="m-0 pt-2 font-semibold text-neutral-900">Dominik</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <label
              htmlFor="mail-test-email"
              className="block text-[13px] font-semibold text-neutral-900 mb-1.5"
            >
              Testovací e-mail
            </label>
            <input
              id="mail-test-email"
              type="email"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              className="w-full max-w-sm rounded-xl border border-stone-200 px-3.5 py-2 text-[14px] text-neutral-900 focus:border-neutral-900 focus:outline-none mb-4"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!complete || busy === 'test'}
                onClick={() => doSend('test')}
                className="rounded-full border border-stone-300 bg-white hover:border-neutral-900 disabled:opacity-40 px-5 py-2.5 text-[13.5px] font-semibold text-neutral-900 transition-colors cursor-pointer"
              >
                {busy === 'test' ? 'Posielam test...' : 'Poslať test mne'}
              </button>

              {!confirmSend ? (
                <button
                  type="button"
                  disabled={!complete}
                  onClick={() => setConfirmSend(true)}
                  className="rounded-full bg-brand hover:bg-brand-hover disabled:opacity-40 px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors cursor-pointer"
                >
                  Poslať všetkým →
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[13px] font-medium text-red-700">
                    Naozaj odoslať celému zoznamu?
                  </span>
                  <button
                    type="button"
                    disabled={busy === 'send'}
                    onClick={() => doSend('send')}
                    className="rounded-full bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 px-4 py-2 text-[13px] font-semibold text-white transition-colors cursor-pointer"
                  >
                    {busy === 'send' ? 'Odosielam...' : 'Áno, odoslať'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmSend(false)}
                    className="rounded-full border border-stone-200 px-3.5 py-2 text-[13px] text-neutral-600 hover:text-neutral-900 cursor-pointer"
                  >
                    Zrušiť
                  </button>
                </div>
              )}
            </div>

            {msg && (
              <p
                className={`mt-4 text-[13.5px] font-medium ${
                  msg.kind === 'ok' ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {msg.text}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
