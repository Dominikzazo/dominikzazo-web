'use client'

import { useState } from 'react'

interface PillSubscribeFormProps {
  variant?: 'light' | 'dark'
  mode?: 'substack' | 'resend'
  inputId?: string
  buttonText?: string
}

const SUBSTACK_SUBSCRIBE_BASE = 'https://dominikzazo.substack.com/subscribe'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Minimalist pill newsletter form supporting direct Substack handoff or Resend double opt-in.
 */
export default function PillSubscribeForm({
  variant = 'light',
  mode = 'resend',
  inputId,
  buttonText = 'Odoberať zápisky',
}: PillSubscribeFormProps) {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const isDark = variant === 'dark'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (website) {
      setStatus('ok')
      setMessage('Hotovo, vďaka.')
      return
    }

    const cleanEmail = email.trim().toLowerCase()
    if (!EMAIL_RE.test(cleanEmail)) {
      setStatus('error')
      setMessage('Zadaj prosím platný e-mail.')
      return
    }

    if (mode === 'substack') {
      const targetUrl = `${SUBSTACK_SUBSCRIBE_BASE}?email=${encodeURIComponent(cleanEmail)}&utm_source=dominikzazo.sk`
      const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer')
      if (!opened) {
        window.location.assign(targetUrl)
      }
      setStatus('ok')
      setMessage('Otvoril som ti Substack s predvyplneným e-mailom. Stačí ho tam jedným klikom potvrdiť.')
      setEmail('')
      return
    }

    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, website }),
      })
      const data = await res.json()
      if (data.ok) {
        setStatus('ok')
        setMessage('Skontroluj si schránku, poslal som ti potvrdzovací e-mail. Jedným klikom ho potvrdíš.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Niečo sa pokazilo. Skús to znova.')
      }
    } catch {
      setStatus('error')
      setMessage('Niečo sa pokazilo. Skús to znova.')
    }
  }

  const shellClasses = isDark
    ? 'sm:bg-neutral-950/70 sm:border sm:border-neutral-800 sm:focus-within:border-neutral-500'
    : 'sm:bg-white sm:border sm:border-stone-200 sm:focus-within:border-neutral-900'

  const inputClasses = isDark
    ? 'bg-neutral-950/70 border border-neutral-800 focus:border-neutral-500 sm:border-0 sm:bg-transparent text-white placeholder:text-neutral-500'
    : 'bg-white border border-stone-200 focus:border-neutral-900 sm:border-0 sm:bg-transparent text-neutral-900 placeholder:text-stone-400'

  const buttonClasses = isDark
    ? 'bg-white text-neutral-900 hover:bg-stone-200'
    : 'bg-neutral-900 text-white hover:bg-neutral-800'

  return (
    <div className="w-full max-w-[460px]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`flex flex-col sm:flex-row gap-2.5 sm:gap-1.5 sm:rounded-full sm:p-1.5 transition-colors ${shellClasses}`}
      >
        <input
          id={inputId}
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          placeholder="tvoj@email.sk"
          aria-label="Tvoj e-mail"
          autoComplete="email"
          className={`flex-1 min-w-0 rounded-full px-5 py-3 text-[15px] outline-none transition-colors ${inputClasses}`}
        />

        {/* Honeypot pre botov */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          aria-hidden="true"
          className="sr-only"
        />

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`shrink-0 rounded-full px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] transition-colors disabled:opacity-60 cursor-pointer ${buttonClasses}`}
        >
          {status === 'loading' ? 'Posielam...' : buttonText}
        </button>
      </form>

      {status === 'ok' && (
        <p
          role="status"
          className={`mt-3 text-[13.5px] leading-relaxed ${
            isDark ? 'text-stone-300' : 'text-neutral-700'
          }`}
        >
          {message}
        </p>
      )}

      {status === 'error' && (
        <p
          role="alert"
          className={`mt-3 text-[13.5px] leading-relaxed ${
            isDark ? 'text-red-400' : 'text-red-600'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  )
}
