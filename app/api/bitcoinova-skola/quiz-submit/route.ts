import { NextResponse } from 'next/server'
import { evaluateQuiz, validateQuizAnswers } from '@/lib/bitcoinova-skola/quiz-engine'
import {
  pingQuizDiscord,
  saveQuizLead,
  sendQuizOwnerNotification,
  sendQuizResultEmail,
} from '@/lib/bitcoinova-skola/notify'

export const runtime = 'nodejs'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: {
    firstName?: unknown
    email?: unknown
    answers?: unknown
    website?: unknown
  }

  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Neplatná požiadavka.' }, { status: 400 })
  }

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim().slice(0, 120) : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : ''

  if (!validateQuizAnswers(body.answers)) {
    return NextResponse.json({ ok: false, error: 'Vyplň prosím všetky otázky kvízu.' }, { status: 400 })
  }

  if (!firstName) {
    return NextResponse.json({ ok: false, error: 'Zadaj prosím svoje krstné meno.' }, { status: 400 })
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Zadaj prosím platný e-mail.' }, { status: 400 })
  }

  const result = evaluateQuiz(body.answers, firstName)

  // Honeypot: return the deterministic result cleanly without recording or emailing.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, result })
  }

  const record = {
    firstName,
    email,
    answers: body.answers,
    profileId: result.profileId,
    title: result.title,
    createdAt: new Date().toISOString(),
  }

  await Promise.allSettled([
    saveQuizLead(record),
    sendQuizResultEmail(email, firstName, result),
    sendQuizOwnerNotification(record),
    pingQuizDiscord(record),
  ])

  return NextResponse.json({ ok: true, result })
}
