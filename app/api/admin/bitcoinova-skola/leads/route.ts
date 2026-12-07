import { NextResponse } from 'next/server'
import { getMember } from '@/lib/members/session'
import {
  readConfirmedNewsletterSubscribers,
  readConsultationRequests,
  readHandledLeadKeys,
  readQuizLeads,
  setLeadHandled,
} from '@/lib/bitcoinova-skola/notify'

export const runtime = 'nodejs'

function csvEscape(value: string | undefined): string {
  const s = (value ?? '').replace(/\r?\n/g, ' ')
  return `"${s.replace(/"/g, '""')}"`
}

function toCsv(headers: string[], rows: string[][]): string {
  return (
    '\uFEFF' +
    [headers.map(csvEscape).join(','), ...rows.map((r) => r.map(csvEscape).join(','))].join('\n')
  )
}

export async function GET(req: Request) {
  const m = await getMember()
  if (!m.isAdmin) {
    return NextResponse.json({ error: 'Neautorizovaný prístup.' }, { status: 401 })
  }

  const url = new URL(req.url)
  const exportKind = url.searchParams.get('export')

  const [quizLeads, consultations, subscribers, handledKeys] = await Promise.all([
    readQuizLeads(),
    readConsultationRequests(),
    readConfirmedNewsletterSubscribers(),
    readHandledLeadKeys(),
  ])

  if (exportKind === 'quiz') {
    const csv = toCsv(
      ['Dátum', 'Meno', 'E-mail', 'Profil', 'Názov cesty', 'Cieľ', 'Horizont', 'Skúsenosti', 'Rozpočet', 'KYC', 'Úschova', 'Priorita'],
      quizLeads.map((q) => [
        q.createdAt,
        q.firstName,
        q.email,
        q.profileId,
        q.title,
        q.answers.goal,
        q.answers.horizon,
        q.answers.experience,
        q.answers.budget,
        q.answers.privacy,
        q.answers.custody,
        q.answers.priority,
      ]),
    )
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="kviz-kontakty.csv"',
      },
    })
  }

  if (exportKind === 'consultations') {
    const csv = toCsv(
      ['Dátum', 'Meno', 'E-mail', 'Profil z kvízu', 'Správa'],
      consultations.map((c) => [c.createdAt, c.name, c.email, c.quizProfile || '', c.message]),
    )
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="konzultacie-30min.csv"',
      },
    })
  }

  if (exportKind === 'subscribers') {
    const csv = toCsv(
      ['Potvrdené', 'E-mail', 'Meno', 'IP'],
      subscribers.map((s) => [s.confirmedAt, s.email, s.firstName || '', s.consentIp || '']),
    )
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="odberatelia-zapisky.csv"',
      },
    })
  }

  return NextResponse.json({ quizLeads, consultations, subscribers, handledKeys })
}

export async function PATCH(req: Request) {
  const m = await getMember()
  if (!m.isAdmin) {
    return NextResponse.json({ error: 'Neautorizovaný prístup.' }, { status: 401 })
  }

  let body: { key?: unknown; handled?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Neplatná požiadavka.' }, { status: 400 })
  }

  const key = typeof body.key === 'string' ? body.key.trim() : ''
  const handled = Boolean(body.handled)
  if (!key) {
    return NextResponse.json({ error: 'Chýba kľúč kontaktu.' }, { status: 400 })
  }

  const ok = await setLeadHandled(key, handled)
  return NextResponse.json({ ok, key, handled }, { status: ok ? 200 : 500 })
}
