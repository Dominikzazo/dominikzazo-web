'use client'

import { useState } from 'react'

interface ConsultationFormProps {
  defaultName?: string
  defaultEmail?: string
  quizProfile?: string
  compact?: boolean
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Direct 1:1 consultation request form replacing mailto: links across Bitcoinová škola.
 */
export default function ConsultationForm({
  defaultName = '',
  defaultEmail = '',
  quizProfile,
  compact = false,
}: ConsultationFormProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (website) {
      setStatus('ok')
      return
    }

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanMessage = message.trim()

    if (!cleanName) {
      setStatus('error')
      setErrorMsg('Zadaj prosím svoje krstné meno.')
      return
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setStatus('error')
      setErrorMsg('Zadaj prosím platný e-mail.')
      return
    }
    if (cleanMessage.length < 3) {
      setStatus('error')
      setErrorMsg('Napíš mi prosím aspoň jednu vetu, čo teraz riešiš.')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/bitcoinova-skola/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          quizProfile,
          website,
        }),
      })
      const data = await res.json()
      if (res.ok && data.ok) {
        setStatus('ok')
      } else {
        setStatus('error')
        setErrorMsg(data.error || 'Správu sa nepodarilo odoslať. Skús to prosím znova.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Správu sa nepodarilo odoslať. Skús to prosím znova.')
    }
  }

  if (status === 'ok') {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <p className="font-heading font-bold text-[19px] text-neutral-900 mb-2">
          Správa mi prišla.
        </p>
        <p className="text-[15px] leading-[1.6] text-neutral-600">
          Prečítam si ju a osobne ti odpíšem na e-mail ({email.trim().toLowerCase()}).
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-3'}>
        <div>
          <label className="sr-only" htmlFor={compact ? 'consult-name-compact' : 'consult-name'}>
            Krstné meno
          </label>
          <input
            id={compact ? 'consult-name-compact' : 'consult-name'}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (status === 'error') setStatus('idle')
            }}
            placeholder="Krstné meno"
            autoComplete="given-name"
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-[15px] text-neutral-900 placeholder:text-stone-400 outline-none focus:border-neutral-900 transition-colors"
          />
        </div>

        <div>
          <label className="sr-only" htmlFor={compact ? 'consult-email-compact' : 'consult-email'}>
            Tvoj e-mail
          </label>
          <input
            id={compact ? 'consult-email-compact' : 'consult-email'}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === 'error') setStatus('idle')
            }}
            placeholder="tvoj@email.sk"
            autoComplete="email"
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-[15px] text-neutral-900 placeholder:text-stone-400 outline-none focus:border-neutral-900 transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="sr-only" htmlFor={compact ? 'consult-msg-compact' : 'consult-msg'}>
          Čo teraz okolo Bitcoinu najviac riešiš?
        </label>
        <textarea
          id={compact ? 'consult-msg-compact' : 'consult-msg'}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            if (status === 'error') setStatus('idle')
          }}
          placeholder="Čo teraz okolo Bitcoinu najviac riešiš? (stačí 1 alebo 2 vety)"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-[15px] text-neutral-900 placeholder:text-stone-400 outline-none focus:border-neutral-900 transition-colors resize-none"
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

      {status === 'error' && (
        <p role="alert" className="text-[13.5px] text-red-600">
          {errorMsg}
        </p>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white px-6 py-3.5 text-[14.5px] font-semibold transition-colors disabled:opacity-60 cursor-pointer w-full sm:w-auto"
        >
          <span>{status === 'loading' ? 'Odosielam...' : 'Požiadať o 30-minútový hovor'}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  )
}
