import { verifyConfirm } from '@/lib/newsletter/confirm'
import { readData, writeData } from '@/lib/newsletter/store'
import { enroll, advance } from '@/lib/newsletter/engine'
import { addToNewsletterAudience, sendSequenceEmail } from '@/lib/newsletter/notify'
import { pingDiscord } from '@/lib/members/notify'
import {
  recordConfirmedNewsletterSubscriber,
  sendOwnerNewSubscriberEmail,
} from '@/lib/bitcoinova-skola/notify'

export const runtime = 'nodejs'

function page(title: string, sub: string, status = 200): Response {
  const html = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
<body style="margin:0;background:#ffffff;color:#171717;">
  <div style="max-width:460px;margin:16vh auto 0;padding:0 24px;text-align:center;">
    <p style="font:700 28px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;margin:0 0 12px;letter-spacing:-0.02em;">${title}</p>
    <p style="font:400 15px/1.7 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#525252;margin:0;">${sub}</p>
    <p style="margin-top:28px;"><a href="https://dominikzazo.sk" style="color:#EA580C;text-decoration:none;font:600 14px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">← dominikzazo.sk</a></p>
  </div>
</body></html>`
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

function clientIp(req: Request): string | undefined {
  const fwd = req.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return req.headers.get('x-real-ip') || undefined
}

export async function GET(req: Request) {
  const url = new URL(req.url)
  const email = (url.searchParams.get('e') || '').trim().toLowerCase()
  const firstName = (url.searchParams.get('n') || '').trim() || undefined
  const exp = Number(url.searchParams.get('x') || '0')
  const token = url.searchParams.get('t') || ''

  const check = verifyConfirm(email, exp, token)
  if (check.expired) {
    return page(
      'Odkaz vypršal.',
      'Potvrdzovací link platí 7 dní. Prihlás sa prosím znova na dominikzazo.sk/zapisky.',
      410,
    )
  }
  if (!email || !check.ok) {
    return page(
      'Neplatný odkaz.',
      'Skús kliknúť priamo z e-mailu, alebo sa ozvi cez dominikzazo.sk/bitcoinova-skola#konzultacia.',
      400,
    )
  }

  try {
    const now = new Date()
    const ip = clientIp(req)

    // 1) Pridaj do Resend audience + ulož potvrdeného odberateľa do Redisu (aj keď nie je aktívna drip sekvencia)
    await addToNewsletterAudience(email, firstName)
    const subRecord = await recordConfirmedNewsletterSubscriber({
      email,
      firstName,
      confirmedAt: now.toISOString(),
      consentIp: ip,
    })

    // 2) Enroll do drip sekvencie so záznamom súhlasu (GDPR dôkaz), ak nejaká aktívna sekvencia existuje
    const before = await readData()
    let data = enroll(before, email, firstName, 'signup', now, {
      at: now.toISOString(),
      ip,
    })

    const enrolledNew = data.enrollments.length > before.enrollments.length
    if (!subRecord.isNew && !enrolledNew) {
      return page(
        'Už si potvrdený.',
        'Tvoje prihlásenie už platí, nič viac netreba. Ozvem sa ti v nedeľu.',
      )
    }

    // 3) Pošli welcome (email #0) hneď a posuň enrollment, ak sekvencia beží
    if (enrolledNew) {
      const mine = data.enrollments.find((e) => e.email === email && e.status === 'active')
      if (mine && new Date(mine.nextSendAt).getTime() <= now.getTime()) {
        const seq = data.sequences.find((s) => s.id === mine.sequenceId)
        const first = seq?.emails[mine.nextEmailIndex]
        if (seq && first) {
          await sendSequenceEmail(email, first.subject, first.body, first.imageUrl, {
            seq: seq.id,
            idx: mine.nextEmailIndex,
          })
          const advanced = advance(mine, seq, now)
          data = { ...data, enrollments: data.enrollments.map((e) => (e === mine ? advanced : e)) }
        }
      }
      await writeData(data)
    }

    await Promise.allSettled([
      pingDiscord(email, firstName || ''),
      sendOwnerNewSubscriberEmail(email, firstName),
    ])

    return page(
      'Potvrdené.',
      'Vitaj pri nedeľných zápiskoch. Píšem pomaly a úprimne, tak ako to tu máme radi.',
    )
  } catch (err) {
    console.error('newsletter confirm error', err)
    return page(
      'Niečo sa pokazilo.',
      'Skús to prosím o chvíľu znova, alebo mi napíš cez dominikzazo.sk/bitcoinova-skola#konzultacia.',
      500,
    )
  }
}
