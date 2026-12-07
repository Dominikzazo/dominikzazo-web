'use client'
import { useEffect, useMemo, useState } from 'react'
import type { Enrollment, EnrollmentStatus, NewsletterData, Sequence, SequenceEmail, SequenceTrigger } from '@/lib/newsletter/types'
import { engagementFor } from '@/lib/newsletter/engagement'
import EmailEditor from './EmailEditor'
import { Btn, BTC, COLORS, TRIGGER_LABELS, TRIGGER_OPTIONS, inputStyle, labelStyle } from './shared'

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

function newId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`
}

const STATUS_META: Record<EnrollmentStatus, { label: string; bg: string; fg: string }> = {
  active: { label: 'aktívny', bg: COLORS.bgAccent, fg: COLORS.textAccent },
  done: { label: 'dokončený', bg: COLORS.bgSuccess, fg: COLORS.textSuccess },
  unsubscribed: { label: 'odhlásený', bg: COLORS.surface0, fg: COLORS.textMuted },
  bounced: { label: 'bounce', bg: COLORS.bgDanger, fg: COLORS.textDanger },
}

function StepDot({ n, current }: { n: number; current: number }) {
  const done = current > n
  return (
    <div
      style={{
        width: 26,
        height: 26,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 500,
        flexShrink: 0,
        background: current === n ? BTC : done ? COLORS.bgSuccess : COLORS.surface0,
        color: current === n ? '#fff' : done ? COLORS.textSuccess : COLORS.textMuted,
        border: current === n ? 'none' : `0.5px solid ${COLORS.border}`,
      }}
    >
      {done ? '✓' : n}
    </div>
  )
}

const STEP_LABELS: [string, number][] = [
  ['Základ', 1],
  ['Emaily', 2],
  ['Prehľad', 3],
]

function Stepper({ step }: { step: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 24 }}>
      {STEP_LABELS.map(([label, n], i) => (
        <div key={n} style={{ display: 'contents' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <StepDot n={n} current={step} />
            <span style={{ fontSize: 12, fontWeight: step === n ? 500 : 400, color: step === n ? COLORS.textPrimary : COLORS.textMuted, whiteSpace: 'nowrap' }}>
              {label}
            </span>
          </div>
          {i < STEP_LABELS.length - 1 && <div style={{ flex: 1, height: '0.5px', background: COLORS.border, margin: '0 8px', minWidth: 12 }} />}
        </div>
      ))}
    </div>
  )
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white text-center px-6 py-12">
      <p className="font-semibold text-[15px] text-neutral-900 mb-1.5">Zatiaľ nemáš žiadnu uvítaciu sériu</p>
      <p className="text-[13.5px] text-neutral-600 mb-5">
        Keď budeš chcieť, vytvoríš si tu 1 alebo viac uvítacích mailov po potvrdení odberu.
      </p>
      <Btn onClick={onCreate}>+ Vytvoriť prvú sériu</Btn>
    </div>
  )
}

function SeqCard({ seq, onEdit, onDelete }: { seq: Sequence; onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ background: COLORS.surface2, border: `0.5px solid ${COLORS.border}`, borderRadius: 14, padding: '16px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: seq.emails?.length ? 10 : 0 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 14.5, color: COLORS.textPrimary }}>{seq.name}</p>
            {!seq.active && (
              <span style={{ fontSize: 10, fontWeight: 500, color: COLORS.textMuted, border: `0.5px solid ${COLORS.border}`, borderRadius: 5, padding: '1px 6px' }}>
                neaktívna
              </span>
            )}
          </div>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: COLORS.textSecondary }}>
            {seq.emails?.length || 0} emailov · {TRIGGER_LABELS[seq.trigger]}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn variant="ghost" small onClick={onEdit}>
            Upraviť
          </Btn>
          <Btn variant="danger" small onClick={onDelete}>
            Zmazať
          </Btn>
        </div>
      </div>
      {seq.emails?.length > 0 && (
        <div style={{ borderTop: `0.5px solid ${COLORS.border}`, paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {seq.emails.map((e, i) => (
            <div key={e.id} style={{ display: 'flex', gap: 8, fontSize: 12.5, color: COLORS.textSecondary, alignItems: 'center' }}>
              <span style={{ color: BTC, fontWeight: 600, minWidth: 22 }}>#{i + 1}</span>
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.subject || '(bez predmetu)'}</span>
              <span style={{ flexShrink: 0 }}>{i === 0 ? 'hneď' : `+${e.delayDays}d`}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Step1({
  name,
  setName,
  trigger,
  setTrigger,
  active,
  setActive,
}: {
  name: string
  setName: (v: string) => void
  trigger: SequenceTrigger
  setTrigger: (v: SequenceTrigger) => void
  active: boolean
  setActive: (v: boolean) => void
}) {
  return (
    <div>
      <h2 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 500, color: COLORS.textPrimary }}>Základné info</h2>
      <p style={{ margin: '0 0 22px', fontSize: 13, color: COLORS.textSecondary }}>Pomenuj sériu a nastav, kedy sa spustí.</p>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Názov série</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="napr. Uvítací mail, Bitcoin základy" style={inputStyle} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Kedy sa spustí?</label>
        <select value={trigger} onChange={(e) => setTrigger(e.target.value as SequenceTrigger)} style={inputStyle}>
          {TRIGGER_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {TRIGGER_LABELS[t]}
            </option>
          ))}
        </select>
        <p style={{ margin: '6px 0 0', fontSize: 12, color: COLORS.textMuted }}>
          Automaticky sa spúšťajú aktívne série po potvrdení prihlásenia na newsletter.
        </p>
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: COLORS.textPrimary, cursor: 'pointer' }}>
        <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} style={{ width: 'auto', display: 'inline-block' }} />
        Séria je aktívna
      </label>
    </div>
  )
}

function Step2({
  emails,
  setEmails,
  onEdit,
}: {
  emails: SequenceEmail[]
  setEmails: (v: SequenceEmail[]) => void
  onEdit: (id: string | 'new') => void
}) {
  const move = (i: number, dir: number) => {
    const a = [...emails]
    const t = i + dir
    if (t < 0 || t >= a.length) return
    ;[a[i], a[t]] = [a[t], a[i]]
    setEmails(a)
  }
  return (
    <div>
      <h2 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 500, color: COLORS.textPrimary }}>Emaily</h2>
      <p style={{ margin: '0 0 18px', fontSize: 13, color: COLORS.textSecondary }}>
        Pridaj emaily jeden po druhom. Každý má predmet, text a oneskorenie.
      </p>
      {emails.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px', border: `1px dashed ${COLORS.borderStrong}`, borderRadius: 10 }}>
          <p style={{ margin: '0 0 10px', fontSize: 13, color: COLORS.textMuted }}>Ešte žiadne emaily</p>
          <Btn onClick={() => onEdit('new')}>+ Pridaj prvý email</Btn>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {emails.map((e, i) => (
            <div
              key={e.id}
              style={{
                background: COLORS.surface1,
                border: `0.5px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: BTC,
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: COLORS.textPrimary }}>
                  {e.subject || '(bez predmetu)'}
                </p>
                <p style={{ margin: '1px 0 0', fontSize: 11, color: COLORS.textMuted }}>{i === 0 ? 'odíde hneď' : `+${e.delayDays} dní`}</p>
              </div>
              <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  style={{
                    fontSize: 11,
                    padding: '3px 6px',
                    borderRadius: 5,
                    border: `0.5px solid ${COLORS.border}`,
                    background: 'none',
                    cursor: i === 0 ? 'default' : 'pointer',
                    opacity: i === 0 ? 0.35 : 1,
                    color: COLORS.textSecondary,
                  }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === emails.length - 1}
                  style={{
                    fontSize: 11,
                    padding: '3px 6px',
                    borderRadius: 5,
                    border: `0.5px solid ${COLORS.border}`,
                    background: 'none',
                    cursor: i === emails.length - 1 ? 'default' : 'pointer',
                    opacity: i === emails.length - 1 ? 0.35 : 1,
                    color: COLORS.textSecondary,
                  }}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(e.id)}
                  style={{ fontSize: 11, padding: '3px 8px', borderRadius: 5, border: 'none', background: COLORS.bgAccent, color: COLORS.textAccent, cursor: 'pointer' }}
                >
                  Upraviť
                </button>
                <button
                  type="button"
                  onClick={() => setEmails(emails.filter((x) => x.id !== e.id))}
                  style={{ fontSize: 11, padding: '3px 8px', borderRadius: 5, border: 'none', background: COLORS.bgDanger, color: COLORS.textDanger, cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onEdit('new')}
            style={{ width: '100%', padding: '9px', border: `1px dashed ${COLORS.borderStrong}`, borderRadius: 10, background: 'none', fontSize: 12, color: COLORS.textMuted, cursor: 'pointer' }}
          >
            + Pridaj ďalší email
          </button>
        </div>
      )}
    </div>
  )
}

function Step3({ name, trigger, active, emails }: { name: string; trigger: SequenceTrigger; active: boolean; emails: SequenceEmail[] }) {
  const rows: [string, string][] = [
    ['Názov', name],
    ['Trigger', TRIGGER_LABELS[trigger]],
    ['Emailov', `${emails.length}`],
    ['Stav', active ? 'aktívna' : 'neaktívna'],
  ]
  return (
    <div>
      <h2 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 500, color: COLORS.textPrimary }}>Prehľad</h2>
      <p style={{ margin: '0 0 18px', fontSize: 13, color: COLORS.textSecondary }}>Skontroluj pred uložením.</p>
      <div>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: `0.5px solid ${COLORS.border}` }}>
            <span style={{ fontSize: 13, color: COLORS.textSecondary }}>{k}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: k === 'Stav' && active ? COLORS.textSuccess : COLORS.textPrimary }}>{v}</span>
          </div>
        ))}
      </div>
      {emails.length > 0 && (
        <div style={{ marginTop: 18 }}>
          <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 500, color: COLORS.textPrimary }}>Poradie emailov:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {emails.map((e, i) => (
              <div key={e.id} style={{ display: 'flex', gap: 8, fontSize: 12, alignItems: 'center' }}>
                <span style={{ color: BTC, fontWeight: 500 }}>#{i + 1}</span>
                <span style={{ flex: 1, color: COLORS.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.subject || '(bez predmetu)'}</span>
                <span style={{ color: COLORS.textMuted, flexShrink: 0 }}>{i === 0 ? 'hneď' : `+${e.delayDays}d`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function Wizard({
  initial,
  onSave,
  onBack,
}: {
  initial: Sequence | null
  onSave: (seq: Sequence) => void
  onBack: () => void
}) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState(initial?.name ?? '')
  const [trigger, setTrigger] = useState<SequenceTrigger>(initial?.trigger ?? 'signup')
  const [active, setActive] = useState(initial?.active ?? true)
  const [emails, setEmails] = useState<SequenceEmail[]>(initial?.emails ?? [])
  const [emailEdit, setEmailEdit] = useState<string | 'new' | null>(null)

  if (emailEdit !== null) {
    const existing = emailEdit === 'new' ? null : emails.find((e) => e.id === emailEdit) ?? null
    const idx = emailEdit === 'new' ? emails.length : emails.findIndex((e) => e.id === emailEdit)
    return (
      <EmailEditor
        email={existing}
        idx={idx}
        onSave={(draft) => {
          if (emailEdit === 'new') {
            setEmails([...emails, { ...draft, id: newId() }])
          } else {
            setEmails(emails.map((e) => (e.id === emailEdit ? { ...e, ...draft } : e)))
          }
          setEmailEdit(null)
        }}
        onBack={() => setEmailEdit(null)}
      />
    )
  }

  const canNext = step === 1 ? name.trim().length > 0 : true

  return (
    <div style={{ padding: '24px 16px', maxWidth: 560, margin: '0 auto' }}>
      <button type="button" onClick={onBack} style={{ background: 'none', border: 'none', color: COLORS.textSecondary, fontSize: 13, cursor: 'pointer', padding: 0, marginBottom: 18 }}>
        ← Späť
      </button>
      <Stepper step={step} />
      <div style={{ background: COLORS.surface2, border: `0.5px solid ${COLORS.border}`, borderRadius: 14, padding: '26px 22px', marginBottom: 18 }}>
        {step === 1 && <Step1 name={name} setName={setName} trigger={trigger} setTrigger={setTrigger} active={active} setActive={setActive} />}
        {step === 2 && <Step2 emails={emails} setEmails={setEmails} onEdit={setEmailEdit} />}
        {step === 3 && <Step3 name={name} trigger={trigger} active={active} emails={emails} />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Btn variant="ghost" onClick={() => (step > 1 ? setStep(step - 1) : onBack())}>
          {step > 1 ? '← Späť' : 'Zrušiť'}
        </Btn>
        {step < 3 ? (
          <Btn onClick={() => setStep(step + 1)} disabled={!canNext}>
            Ďalej →
          </Btn>
        ) : (
          <Btn onClick={() => onSave({ id: initial?.id ?? newId(), name, trigger, active, emails })}>Uložiť sériu</Btn>
        )}
      </div>
    </div>
  )
}

export default function NewsletterAdmin() {
  const [data, setData] = useState<NewsletterData | null>(null)
  const [loadErr, setLoadErr] = useState('')
  const [screen, setScreen] = useState<'list' | 'wizard'>('list')
  const [editId, setEditId] = useState<string | null>(null)
  const [saveState, setSaveState] = useState<SaveState>('idle')

  useEffect(() => {
    let cancelled = false
    fetch('/api/admin/newsletter')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: NewsletterData) => {
        if (cancelled) return
        setData({
          sequences: Array.isArray(d.sequences) ? d.sequences : [],
          enrollments: Array.isArray(d.enrollments) ? d.enrollments : [],
          events: Array.isArray(d.events) ? d.events : [],
        })
      })
      .catch(() => {
        if (!cancelled) {
          setData({ sequences: [], enrollments: [], events: [] })
          setLoadErr('Nepodarilo sa načítať uvítacie série.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const seqById = useMemo(() => {
    const m = new Map<string, Sequence>()
    for (const s of data?.sequences ?? []) m.set(s.id, s)
    return m
  }, [data])

  const enrollments = useMemo(() => {
    if (!data) return []
    return [...data.enrollments].sort(
      (a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime(),
    )
  }, [data])

  async function persist(updated: Sequence[]) {
    setData((prev) =>
      prev ? { ...prev, sequences: updated } : { sequences: updated, enrollments: [], events: [] },
    )
    setSaveState('saving')
    try {
      const res = await fetch('/api/admin/newsletter', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequences: updated }),
      })
      if (!res.ok) throw new Error('save failed')
      setSaveState('saved')
      setTimeout(() => setSaveState((s) => (s === 'saved' ? 'idle' : s)), 2000)
    } catch {
      setSaveState('error')
    }
  }

  if (data === null) {
    return (
      <main className="max-w-3xl mx-auto px-5 py-10">
        <p className="text-[14px] text-stone-500">Načítavam...</p>
      </main>
    )
  }

  const sequences = data.sequences

  if (screen === 'wizard') {
    const existing = editId ? sequences.find((s) => s.id === editId) ?? null : null
    return (
      <Wizard
        initial={existing}
        onSave={async (seq) => {
          const updated = existing ? sequences.map((s) => (s.id === existing.id ? seq : s)) : [...sequences, seq]
          await persist(updated)
          setScreen('list')
          setEditId(null)
        }}
        onBack={() => {
          setScreen('list')
          setEditId(null)
        }}
      />
    )
  }

  function engagementOf(e: Enrollment) {
    if (!data) return null
    const lastIdx = e.nextEmailIndex - 1
    if (lastIdx < 0) return null
    return engagementFor(data, e.email, `${e.sequenceId}:${lastIdx}`)
  }

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading font-bold text-[26px] tracking-[-0.02em] text-neutral-900">
            Uvítacie maily
          </h1>
          <p className="text-[14px] text-neutral-600 mt-1">
            Automatické emailové série po potvrdení prihlásenia (cron beží denne o 8:00).
          </p>
        </div>
        <Btn
          onClick={() => {
            setEditId(null)
            setScreen('wizard')
          }}
        >
          + Nová séria
        </Btn>
      </div>

      {loadErr && <p className="text-[13px] text-red-600 mb-4">{loadErr}</p>}
      {saveState === 'saving' && <p className="text-[13px] text-stone-500 mb-4">Ukladám...</p>}
      {saveState === 'saved' && <p className="text-[13px] text-emerald-700 mb-4">Uložené.</p>}
      {saveState === 'error' && <p className="text-[13px] text-red-600 mb-4">Uloženie zlyhalo. Skús to znova.</p>}

      {sequences.length === 0 ? (
        <EmptyState onCreate={() => setScreen('wizard')} />
      ) : (
        <div className="space-y-3">
          {sequences.map((s) => (
            <SeqCard
              key={s.id}
              seq={s}
              onEdit={() => {
                setEditId(s.id)
                setScreen('wizard')
              }}
              onDelete={() => persist(sequences.filter((x) => x.id !== s.id))}
            />
          ))}
        </div>
      )}

      {enrollments.length > 0 && (
        <section className="mt-10">
          <h2 className="font-heading font-bold text-[17px] text-neutral-900 mb-1">
            Ľudia v uvítacích sériách ({enrollments.length})
          </h2>
          <p className="text-[13px] text-stone-500 mb-4">
            Kto práve dostáva automatické maily a v akom je kroku.
          </p>
          <div className="space-y-2.5">
            {enrollments.map((e, i) => {
              const seq = seqById.get(e.sequenceId)
              const total = seq?.emails.length ?? 0
              const received = Math.min(e.nextEmailIndex, total)
              const st = STATUS_META[e.status]
              const eng = engagementOf(e)
              return (
                <div
                  key={`${e.email}-${e.sequenceId}-${i}`}
                  className="rounded-2xl border border-stone-200 bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[14.5px] font-medium text-neutral-900">{e.email}</div>
                    <div className="text-[12.5px] text-stone-500 mt-0.5">
                      {seq?.name || 'séria'} · postup {received}/{total}
                      {eng?.opened ? ' · otvoril' : ''}
                      {eng?.clicked ? ' · klikol' : ''}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 500,
                      background: st.bg,
                      color: st.fg,
                    }}
                  >
                    {st.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
