import { NextResponse } from 'next/server'
import { handleConsultationRequest } from '@/lib/bitcoinova-skola/notify'

export const runtime = 'nodejs'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: {
    name?: unknown
    email?: unknown
    message?: unknown
    quizProfile?: unknown
    website?: unknown
  }

  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Neplatná požiadavka.' }, { status: 400 })
  }

  // Honeypot: pretend everything succeeded without sending notifications.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : ''
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : ''
  const quizProfile =
    typeof body.quizProfile === 'string' ? body.quizProfile.trim().slice(0, 160) : undefined

  if (!name) {
    return NextResponse.json({ ok: false, error: 'Zadaj prosím svoje meno.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Zadaj prosím platný e-mail.' }, { status: 400 })
  }
  if (message.length < 3) {
    return NextResponse.json(
      { ok: false, error: 'Napíš mi prosím aspoň jednu krátku vetu, čo riešiš.' },
      { status: 400 },
    )
  }

  const outcome = await handleConsultationRequest({
    name,
    email,
    message,
    quizProfile,
    createdAt: new Date().toISOString(),
  })

  const hasConfiguredChannel = Boolean(
    process.env.RESEND_API_KEY ||
      process.env.DISCORD_WEBHOOK_URL ||
      (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN),
  )

  if (
    process.env.VERCEL &&
    hasConfiguredChannel &&
    !outcome.emailOk &&
    !outcome.discordOk &&
    !outcome.redisOk
  ) {
    return NextResponse.json(
      { ok: false, error: 'Správu sa nepodarilo odoslať. Skús to prosím o chvíľu znova.' },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true })
}
