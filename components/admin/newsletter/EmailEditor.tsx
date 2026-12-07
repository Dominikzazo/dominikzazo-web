'use client'
import { useRef, useState } from 'react'
import type { SequenceEmail } from '@/lib/newsletter/types'
import { Btn, BTC, BTC_LIGHT, BTC_BORDER, COLORS, inputStyle, labelStyle } from './shared'

type DraftEmail = Pick<SequenceEmail, 'subject' | 'body' | 'delayDays' | 'imageUrl'>

export default function EmailEditor({
  email,
  idx,
  onSave,
  onBack,
}: {
  email: SequenceEmail | null
  idx: number
  onSave: (draft: DraftEmail) => void
  onBack: () => void
}) {
  const [subject, setSubject] = useState(email?.subject ?? '')
  const [body, setBody] = useState(email?.body ?? '')
  const [delayDays, setDelayDays] = useState(email?.delayDays ?? (idx === 0 ? 0 : 3))
  const [imageUrl, setImageUrl] = useState(email?.imageUrl ?? '')

  const [imgUploading, setImgUploading] = useState(false)
  const [imgErr, setImgErr] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function onImagePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImgErr('')
    setImgUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/admin/newsletter/upload-image', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok || !data.url) throw new Error(data.error || 'Nahrávanie zlyhalo.')
      setImageUrl(data.url)
    } catch (err) {
      setImgErr((err as Error).message || 'Nahrávanie zlyhalo.')
    } finally {
      setImgUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <div style={{ padding: '24px 16px', maxWidth: 560, margin: '0 auto' }}>
      <button
        type="button"
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: COLORS.textSecondary, fontSize: 13, cursor: 'pointer', padding: 0, marginBottom: 18 }}
      >
        ← Späť na emaily
      </button>

      <div style={{ background: COLORS.surface2, border: `0.5px solid ${COLORS.border}`, borderRadius: 14, padding: '26px 22px', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: BTC,
              color: '#fff',
              fontSize: 12,
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {idx + 1}
          </div>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 500, color: COLORS.textPrimary }}>Email č. {idx + 1}</h2>
        </div>

        {idx === 0 ? (
          <div style={{ background: BTC_LIGHT, border: `0.5px solid ${BTC_BORDER}`, borderRadius: 8, padding: '9px 13px', marginBottom: 16, fontSize: 12, color: COLORS.textSecondary }}>
            Prvý email odíde hneď po potvrdení prihlásenia.
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Oneskorenie (dni po predošlom emaile)</label>
            <input
              type="number"
              min={1}
              max={60}
              value={delayDays}
              onChange={(e) => setDelayDays(parseInt(e.target.value, 10) || 1)}
              style={{ ...inputStyle, width: 72 }}
            />
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Predmet emailu</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="napr. Vitaj pri mojich zápiskoch"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Obrázok (nepovinné)</label>
          {imageUrl ? (
            <div style={{ position: 'relative', display: 'inline-block' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt=""
                style={{ maxWidth: '100%', maxHeight: 160, borderRadius: 8, border: `0.5px solid ${COLORS.border}`, display: 'block' }}
              />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                aria-label="Odstrániť obrázok"
                style={{
                  position: 'absolute',
                  top: -8,
                  right: -8,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  border: 'none',
                  background: COLORS.textDanger,
                  color: '#fff',
                  fontSize: 13,
                  lineHeight: 1,
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
            </div>
          ) : (
            <div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={onImagePick} disabled={imgUploading} style={{ fontSize: 12 }} />
              {imgUploading && <p style={{ margin: '6px 0 0', fontSize: 12, color: COLORS.textMuted }}>Nahrávam...</p>}
              {imgErr && <p style={{ margin: '6px 0 0', fontSize: 12, color: COLORS.textDanger }}>{imgErr}</p>}
            </div>
          )}
        </div>

        <div>
          <label style={labelStyle}>Text emailu</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Napíš text emailu svojím hlasom..."
            rows={8}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Btn variant="ghost" onClick={onBack}>
          Zrušiť
        </Btn>
        <Btn onClick={() => onSave({ subject, body, delayDays, imageUrl: imageUrl || undefined })}>
          Uložiť email
        </Btn>
      </div>
    </div>
  )
}
