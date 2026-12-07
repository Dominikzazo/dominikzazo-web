import { Redis } from '@upstash/redis'
import { Resend } from 'resend'
import { readData } from '@/lib/newsletter/store'
import type { QuizAnswers, QuizResult } from './quiz-engine'

const FROM =
  process.env.NEWSLETTER_FROM_EMAIL ||
  process.env.MEMBERS_FROM_EMAIL ||
  'Dominik Žažo <ahoj@dominikzazo.sk>'

const SITE = process.env.MEMBERS_SITE_URL || 'https://dominikzazo.sk'
const OWNER_EMAIL = process.env.CONTACT_NOTIFY_EMAIL || 'zazodominik@gmail.com'
const QUIZ_LEADS_KEY = 'bs:quiz:leads'
const CONSULTATIONS_KEY = 'bs:consultations'
const SUBSCRIBERS_HASH_KEY = 'newsletter:subscribers'
const HANDLED_LEADS_HASH_KEY = 'bs:leads:handled'

export interface QuizLeadRecord {
  firstName: string
  email: string
  answers: QuizAnswers
  profileId: QuizResult['profileId']
  title: string
  createdAt: string
}

export interface ConsultationRequestRecord {
  name: string
  email: string
  message: string
  quizProfile?: string
  createdAt: string
}

export interface ConfirmedSubscriberRecord {
  email: string
  firstName?: string
  confirmedAt: string
  consentIp?: string
}

function redisClient(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

function resendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY
  return key ? new Resend(key) : null
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseStoredJson<T>(raw: unknown): T | null {
  if (!raw) return null
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  }
  if (typeof raw === 'object') {
    return raw as T
  }
  return null
}

export async function saveQuizLead(record: QuizLeadRecord): Promise<boolean> {
  const redis = redisClient()
  if (!redis) return false
  try {
    await redis.lpush(QUIZ_LEADS_KEY, JSON.stringify(record))
    return true
  } catch (err) {
    console.error('[bitcoinova-skola] saveQuizLead failed', err)
    return false
  }
}

export async function readQuizLeads(limit = 200): Promise<QuizLeadRecord[]> {
  const redis = redisClient()
  if (!redis) return []
  try {
    const items = await redis.lrange<unknown>(QUIZ_LEADS_KEY, 0, Math.max(0, limit - 1))
    return items
      .map((item) => parseStoredJson<QuizLeadRecord>(item))
      .filter((item): item is QuizLeadRecord => Boolean(item && item.email))
  } catch (err) {
    console.error('[bitcoinova-skola] readQuizLeads failed', err)
    return []
  }
}

export async function readConsultationRequests(limit = 200): Promise<ConsultationRequestRecord[]> {
  const redis = redisClient()
  if (!redis) return []
  try {
    const items = await redis.lrange<unknown>(CONSULTATIONS_KEY, 0, Math.max(0, limit - 1))
    return items
      .map((item) => parseStoredJson<ConsultationRequestRecord>(item))
      .filter((item): item is ConsultationRequestRecord => Boolean(item && item.email))
  } catch (err) {
    console.error('[bitcoinova-skola] readConsultationRequests failed', err)
    return []
  }
}

export async function readHandledLeadKeys(): Promise<string[]> {
  const redis = redisClient()
  if (!redis) return []
  try {
    const map = await redis.hgetall<Record<string, unknown>>(HANDLED_LEADS_HASH_KEY)
    if (!map) return []
    return Object.keys(map)
  } catch (err) {
    console.error('[bitcoinova-skola] readHandledLeadKeys failed', err)
    return []
  }
}

export async function setLeadHandled(leadKey: string, handled: boolean): Promise<boolean> {
  const redis = redisClient()
  const key = leadKey.trim().slice(0, 320)
  if (!redis || !key) return false
  try {
    if (handled) {
      await redis.hset(HANDLED_LEADS_HASH_KEY, { [key]: new Date().toISOString() })
    } else {
      await redis.hdel(HANDLED_LEADS_HASH_KEY, key)
    }
    return true
  } catch (err) {
    console.error('[bitcoinova-skola] setLeadHandled failed', err)
    return false
  }
}

export async function recordConfirmedNewsletterSubscriber(
  record: ConfirmedSubscriberRecord,
): Promise<{ isNew: boolean; saved: boolean }> {
  const redis = redisClient()
  const cleanEmail = record.email.trim().toLowerCase()
  if (!redis || !cleanEmail) return { isNew: true, saved: false }

  try {
    const existing = await redis.hget<unknown>(SUBSCRIBERS_HASH_KEY, cleanEmail)
    if (existing) {
      return { isNew: false, saved: true }
    }
    await redis.hset(SUBSCRIBERS_HASH_KEY, {
      [cleanEmail]: JSON.stringify({ ...record, email: cleanEmail }),
    })
    return { isNew: true, saved: true }
  } catch (err) {
    console.error('[newsletter] recordConfirmedNewsletterSubscriber failed', err)
    return { isNew: true, saved: false }
  }
}

async function readRedisSubscribers(): Promise<ConfirmedSubscriberRecord[]> {
  const redis = redisClient()
  if (!redis) return []
  try {
    const map = await redis.hgetall<Record<string, unknown>>(SUBSCRIBERS_HASH_KEY)
    if (!map) return []
    return Object.values(map)
      .map((val) => parseStoredJson<ConfirmedSubscriberRecord>(val))
      .filter((item): item is ConfirmedSubscriberRecord => Boolean(item && item.email))
  } catch (err) {
    console.error('[newsletter] readRedisSubscribers failed', err)
    return []
  }
}

async function readResendAudienceSubscribers(): Promise<ConfirmedSubscriberRecord[]> {
  const resend = resendClient()
  const audienceId = process.env.RESEND_NEWSLETTER_AUDIENCE_ID
  if (!resend || !audienceId) return []

  const results: ConfirmedSubscriberRecord[] = []
  let after: string | undefined

  try {
    for (let page = 0; page < 10; page++) {
      const res = await resend.contacts.list({
        audienceId,
        limit: 100,
        ...(after ? { after } : {}),
      })
      if (res.error || !res.data) break

      for (const c of res.data.data) {
        if (c.unsubscribed || !c.email) continue
        results.push({
          email: c.email.trim().toLowerCase(),
          firstName: c.first_name || undefined,
          confirmedAt: c.created_at || '',
        })
      }

      if (!res.data.has_more || res.data.data.length === 0) break
      after = res.data.data[res.data.data.length - 1]?.id
      if (!after) break
    }
  } catch (err) {
    console.error('[newsletter] readResendAudienceSubscribers failed', err)
  }

  return results
}

function mergeSubscriberRecord(
  existing: ConfirmedSubscriberRecord | undefined,
  incoming: ConfirmedSubscriberRecord,
): ConfirmedSubscriberRecord {
  const cleanEmail = incoming.email.trim().toLowerCase()
  if (!existing) {
    return {
      email: cleanEmail,
      firstName: incoming.firstName || undefined,
      confirmedAt: incoming.confirmedAt,
      consentIp: incoming.consentIp,
    }
  }

  const existingTs = Date.parse(existing.confirmedAt || '')
  const incomingTs = Date.parse(incoming.confirmedAt || '')
  let confirmedAt = existing.confirmedAt || incoming.confirmedAt
  if (!Number.isNaN(incomingTs) && (Number.isNaN(existingTs) || incomingTs < existingTs)) {
    confirmedAt = incoming.confirmedAt
  }

  return {
    email: cleanEmail,
    firstName: existing.firstName || incoming.firstName || undefined,
    confirmedAt,
    consentIp: existing.consentIp || incoming.consentIp,
  }
}

export async function readConfirmedNewsletterSubscribers(): Promise<ConfirmedSubscriberRecord[]> {
  const [redisRes, resendRes, dripRes] = await Promise.allSettled([
    readRedisSubscribers(),
    readResendAudienceSubscribers(),
    readData(),
  ])

  const merged = new Map<string, ConfirmedSubscriberRecord>()

  const addRecord = (rec: ConfirmedSubscriberRecord) => {
    const cleanEmail = rec.email?.trim().toLowerCase()
    if (!cleanEmail) return
    merged.set(cleanEmail, mergeSubscriberRecord(merged.get(cleanEmail), { ...rec, email: cleanEmail }))
  }

  if (redisRes.status === 'fulfilled') {
    for (const r of redisRes.value) addRecord(r)
  }
  if (resendRes.status === 'fulfilled') {
    for (const r of resendRes.value) addRecord(r)
  }
  if (dripRes.status === 'fulfilled') {
    for (const e of dripRes.value.enrollments) {
      if (e.status === 'unsubscribed' || e.status === 'bounced' || !e.email) continue
      addRecord({
        email: e.email,
        firstName: e.firstName,
        confirmedAt: e.consentAt || e.enrolledAt,
        consentIp: e.consentIp,
      })
    }
  }

  return Array.from(merged.values()).sort((a, b) => {
    const ta = Date.parse(a.confirmedAt || '')
    const tb = Date.parse(b.confirmedAt || '')
    if (Number.isNaN(ta) && Number.isNaN(tb)) return 0
    if (Number.isNaN(ta)) return 1
    if (Number.isNaN(tb)) return -1
    return tb - ta
  })
}

export async function sendOwnerNewSubscriberEmail(
  email: string,
  firstName?: string,
): Promise<boolean> {
  const resend = resendClient()
  if (!resend || !email) return false
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: `Nový odberateľ zápiskov: ${email}`,
      text: `Máš nového potvrdeného odberateľa na dominikzazo.sk:\n\nE-mail: ${email}\n${firstName ? `Meno: ${firstName}\n` : ''}Potvrdené: ${new Date().toISOString()}\n\nPrehľad v admine: ${SITE}/admin/kontakty?tab=subscribers`,
      html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#171717;">
        <h2 style="margin:0 0 10px;">Nový potvrdený odberateľ zápiskov</h2>
        <p style="margin:0 0 12px;"><strong>E-mail:</strong> ${esc(email)}<br/>
        ${firstName ? `<strong>Meno:</strong> ${esc(firstName)}<br/>` : ''}
        <strong>Zdroj:</strong> dominikzazo.sk</p>
        <p style="margin:0;font-size:13px;color:#525252;">
          Prehľad v admine: <a href="${esc(SITE)}/admin/kontakty?tab=subscribers" style="color:#EA580C;">${esc(SITE)}/admin/kontakty?tab=subscribers</a>
        </p>
      </div>`,
    })
    return !error
  } catch (err) {
    console.error('[newsletter] sendOwnerNewSubscriberEmail failed', err)
    return false
  }
}

export async function sendQuizOwnerNotification(record: QuizLeadRecord): Promise<boolean> {
  const resend = resendClient()
  if (!resend) return false

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [OWNER_EMAIL],
      replyTo: record.email,
      subject: `Nový kvíz Bitcoinovej školy: ${record.firstName} (${record.title})`,
      text: `Nové vyplnenie kvízu na dominikzazo.sk/bitcoinova-skola/kviz:

Meno: ${record.firstName}
E-mail: ${record.email}
Výsledný profil: ${record.profileId} - ${record.title}

Odpovede:
- Cieľ: ${record.answers.goal}
- Horizont: ${record.answers.horizon}
- Skúsenosti: ${record.answers.experience}
- Rozpočet: ${record.answers.budget}
- KYC / Súkromie: ${record.answers.privacy}
- Úschova: ${record.answers.custody}
- Priorita: ${record.answers.priority}

Všetky kontakty nájdeš aj v admine: ${SITE}/admin/kontakty?tab=quiz`,
      html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#171717;max-width:560px;">
        <h2 style="margin:0 0 12px;">Nový výsledok Bitcoin kvízu</h2>
        <p style="margin:0 0 14px;">
          <strong>Meno:</strong> ${esc(record.firstName)}<br/>
          <strong>E-mail:</strong> ${esc(record.email)}<br/>
          <strong>Výsledný profil:</strong> ${esc(record.title)} (${esc(record.profileId)})
        </p>
        <div style="padding:14px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;font-size:14px;">
          <div><strong>Cieľ:</strong> ${esc(record.answers.goal)}</div>
          <div><strong>Horizont:</strong> ${esc(record.answers.horizon)}</div>
          <div><strong>Skúsenosti:</strong> ${esc(record.answers.experience)}</div>
          <div><strong>Rozpočet:</strong> ${esc(record.answers.budget)}</div>
          <div><strong>KYC / Súkromie:</strong> ${esc(record.answers.privacy)}</div>
          <div><strong>Úschova:</strong> ${esc(record.answers.custody)}</div>
          <div><strong>Priorita:</strong> ${esc(record.answers.priority)}</div>
        </div>
        <p style="margin:16px 0 0;font-size:13px;color:#525252;">
          Prehľad kontaktov v admine: <a href="${esc(SITE)}/admin/kontakty?tab=quiz" style="color:#EA580C;">${esc(SITE)}/admin/kontakty?tab=quiz</a>
        </p>
      </div>`,
    })
    if (error) {
      console.error('[bitcoinova-skola] sendQuizOwnerNotification error', error)
      return false
    }
    return true
  } catch (err) {
    console.error('[bitcoinova-skola] sendQuizOwnerNotification threw', err)
    return false
  }
}

export async function sendQuizResultEmail(
  to: string,
  firstName: string,
  result: QuizResult,
): Promise<boolean> {
  const resend = resendClient()
  if (!resend || !to) return false

  const name = firstName.trim() || 'Ahoj'
  const callUrl = `${SITE}/bitcoinova-skola#konzultacia`
  const resourcesLines = result.resources
    .map((r) => `- ${r.name}: ${r.url} (${r.description})`)
    .join('\n')

  const text = `Ahoj ${name},

tu je tvoj prehľad z kvízu Bitcoinovej školy.

${result.badge}
${result.title}

${result.intro}

Plusy tejto cesty:
${result.pros.map((p) => `- ${p}`).join('\n')}

Riziká, s ktorými rátaj:
${result.risks.map((r) => `- ${r}`).join('\n')}

5 praktických krokov pre teba:
${result.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Ak si chceš prejsť svoju situáciu osobne, popri škole a práci si nechávam pár miest na bezplatný 30-minútový hovor 1:1. Stačí odpísať rovno na tento e-mail, alebo sa ozvať cez stránku: ${callUrl}

Ak si najprv chceš v pokoji pozrieť základy sám, tu je môj bezplatný YouTube kurz Úvod do Bitcoinu:
${result.youtubeCourseUrl}
${resourcesLines ? `\nOverené nástroje a komunita:\n${resourcesLines}\n` : ''}
Držím palce pri prvých krokoch.

Dominik`

  const html = `<!doctype html><html lang="sk"><body style="margin:0;padding:0;background:#ffffff;color:#171717;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
    <tr><td align="center" style="padding:36px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;text-align:left;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;line-height:1.6;color:#262626;">
        <tr><td style="padding-bottom:18px;border-bottom:1px solid #e7e5e4;">
          <span style="font-size:15px;font-weight:700;color:#171717;">Dominik Žažo · Bitcoinová škola</span>
        </td></tr>
        <tr><td style="padding-top:26px;">
          <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#EA580C;">${esc(result.badge)}</p>
          <h1 style="margin:0 0 14px;font-size:24px;line-height:1.2;color:#171717;">${esc(result.title)}</h1>
          <p style="margin:0 0 20px;font-size:15px;color:#525252;">${esc(result.intro)}</p>

          <div style="margin:0 0 16px;padding:18px;border:1px solid #e7e5e4;border-radius:14px;background:#fafaf9;">
            <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#171717;">Plusy tejto cesty</p>
            <ul style="margin:0 0 16px;padding-left:18px;font-size:14px;color:#404040;">
              ${result.pros.map((p) => `<li style="margin-bottom:6px;">${esc(p)}</li>`).join('')}
            </ul>
            <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#171717;">Riziká, s ktorými rátaj</p>
            <ul style="margin:0;padding-left:18px;font-size:14px;color:#404040;">
              ${result.risks.map((r) => `<li style="margin-bottom:6px;">${esc(r)}</li>`).join('')}
            </ul>
          </div>

          <h2 style="margin:24px 0 12px;font-size:18px;color:#171717;">5 krokov pre teba</h2>
          <ol style="margin:0 0 24px;padding-left:20px;font-size:14.5px;color:#262626;">
            ${result.steps.map((s) => `<li style="margin-bottom:10px;">${esc(s)}</li>`).join('')}
          </ol>

          <div style="margin:0 0 22px;padding:20px;border:1px solid #fed7aa;border-radius:14px;background:#fff7ed;">
            <p style="margin:0 0 8px;font-size:15px;font-weight:700;color:#171717;">Chceš si to prejsť na 30-minútovom hovore zadarmo?</p>
            <p style="margin:0 0 14px;font-size:14px;color:#525252;">Stačí odpísať priamo na tento e-mail a napísať v jednej vete, čo teraz riešiš.</p>
            <a href="${esc(callUrl)}" style="display:inline-block;padding:11px 20px;border-radius:999px;background:#EA580C;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;">Požiadať o 30-minútový hovor</a>
          </div>

          <p style="margin:0 0 18px;font-size:14px;color:#525252;">
            Ak si najprv chceš pozrieť základy sám, tu je môj bezplatný <a href="${esc(result.youtubeCourseUrl)}" style="color:#EA580C;font-weight:600;">YouTube kurz Úvod do Bitcoinu</a>.
          </p>

          ${
            result.resources.length > 0
              ? `<div style="padding-top:16px;border-top:1px solid #e7e5e4;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#78716c;">Overené nástroje a komunita</p>
            <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#525252;">
              ${result.resources
                .map(
                  (r) =>
                    `<li style="margin-bottom:6px;"><a href="${esc(r.url)}" style="color:#171717;font-weight:600;">${esc(r.name)}</a>: ${esc(r.description)}</li>`,
                )
                .join('')}
            </ul>
          </div>`
              : ''
          }

          <p style="margin:24px 0 0;font-size:14px;color:#525252;">Dominik</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [to],
      replyTo: 'ahoj@dominikzazo.sk',
      subject: `${result.title} (tvoj prehľad z kvízu)`,
      text,
      html,
    })
    if (error) {
      console.error('[bitcoinova-skola] quiz email error', error)
      return false
    }
    return true
  } catch (err) {
    console.error('[bitcoinova-skola] quiz email threw', err)
    return false
  }
}

export async function pingQuizDiscord(record: QuizLeadRecord): Promise<boolean> {
  const url = process.env.DISCORD_WEBHOOK_URL
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Dominik Žažo · Kvíz',
        embeds: [
          {
            title: 'Nový výsledok Bitcoin kvízu',
            color: 0xea580c,
            fields: [
              { name: 'Meno', value: record.firstName, inline: true },
              { name: 'E-mail', value: record.email, inline: true },
              { name: 'Profil', value: `${record.profileId} (${record.title})`, inline: false },
              {
                name: 'Odpovede',
                value: `Cieľ: ${record.answers.goal} | Horizont: ${record.answers.horizon} | Skúsenosti: ${record.answers.experience} | Rozpočet: ${record.answers.budget} | KYC: ${record.answers.privacy} | Úschova: ${record.answers.custody} | Priorita: ${record.answers.priority}`,
                inline: false,
              },
            ],
            timestamp: record.createdAt,
          },
        ],
      }),
    })
    return res.ok
  } catch (err) {
    console.error('[bitcoinova-skola] pingQuizDiscord failed', err)
    return false
  }
}

export async function handleConsultationRequest(
  record: ConsultationRequestRecord,
): Promise<{ emailOk: boolean; discordOk: boolean; redisOk: boolean }> {
  const redis = redisClient()
  const resend = resendClient()
  const discordUrl = process.env.DISCORD_WEBHOOK_URL

  const tasks = await Promise.allSettled([
    redis
      ? redis.lpush(CONSULTATIONS_KEY, JSON.stringify(record)).then(() => true)
      : Promise.resolve(false),
    resend
      ? resend.emails
          .send({
            from: FROM,
            to: [OWNER_EMAIL],
            replyTo: record.email,
            subject: `Nová žiadosť o 30-min hovor: ${record.name}`,
            text: `Meno: ${record.name}\nE-mail: ${record.email}\n${record.quizProfile ? `Profil z kvízu: ${record.quizProfile}\n` : ''}\nSpráva:\n${record.message}\n\nPrehľad v admine: ${SITE}/admin/kontakty?tab=consultations`,
            html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#171717;">
              <h2 style="margin:0 0 12px;">Nová žiadosť o 30-minútový hovor</h2>
              <p><strong>Meno:</strong> ${esc(record.name)}<br/>
              <strong>E-mail:</strong> ${esc(record.email)}<br/>
              ${record.quizProfile ? `<strong>Profil z kvízu:</strong> ${esc(record.quizProfile)}` : ''}</p>
              <div style="padding:14px;background:#f5f5f4;border-radius:10px;white-space:pre-wrap;">${esc(record.message)}</div>
              <p style="margin:14px 0 0;font-size:13px;color:#525252;">
                Prehľad v admine: <a href="${esc(SITE)}/admin/kontakty?tab=consultations" style="color:#EA580C;">${esc(SITE)}/admin/kontakty?tab=consultations</a>
              </p>
            </div>`,
          })
          .then(({ error }) => !error)
      : Promise.resolve(false),
    discordUrl
      ? fetch(discordUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'Dominik Žažo · Konzultácia',
            embeds: [
              {
                title: 'Žiadosť o 30-minútový hovor 1:1',
                color: 0xea580c,
                fields: [
                  { name: 'Meno', value: record.name, inline: true },
                  { name: 'E-mail', value: record.email, inline: true },
                  ...(record.quizProfile
                    ? [{ name: 'Profil z kvízu', value: record.quizProfile, inline: false }]
                    : []),
                  { name: 'Správa', value: record.message.slice(0, 1024), inline: false },
                ],
                timestamp: record.createdAt,
              },
            ],
          }),
        }).then((r) => r.ok)
      : Promise.resolve(false),
    resend
      ? resend.emails
          .send({
            from: FROM,
            to: [record.email],
            replyTo: 'ahoj@dominikzazo.sk',
            subject: 'Správa mi prišla (30-minútový hovor)',
            text: `Ahoj ${record.name},\n\ndík za správu. Prečítam si ju a osobne sa ti ozvem s návrhom termínu.\n\nPre istotu, čo si mi napísal:\n${record.message}\n\nDominik`,
            html: `<div style="font-family:system-ui,sans-serif;max-width:540px;line-height:1.6;color:#262626;">
              <p>Ahoj ${esc(record.name)},</p>
              <p>dík za správu. Prečítam si ju a osobne sa ti ozvem na tento e-mail.</p>
              <div style="margin:16px 0;padding:14px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;white-space:pre-wrap;font-size:14px;color:#525252;">${esc(record.message)}</div>
              <p>Dominik</p>
            </div>`,
          })
          .then(() => true)
      : Promise.resolve(false),
  ])

  const redisOk = tasks[0].status === 'fulfilled' && Boolean(tasks[0].value)
  const emailOk = tasks[1].status === 'fulfilled' && Boolean(tasks[1].value)
  const discordOk = tasks[2].status === 'fulfilled' && Boolean(tasks[2].value)

  return { emailOk, discordOk, redisOk }
}
