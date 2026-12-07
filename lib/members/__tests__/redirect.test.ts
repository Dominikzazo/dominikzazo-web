import { describe, expect, it } from 'vitest'
import { resolveSafeRedirect } from '../redirect'

describe('resolveSafeRedirect', () => {
  it('defaults to /clenska/obsah when redirect_url is empty', () => {
    expect(resolveSafeRedirect()).toEqual({ target: '/clenska/obsah', explicit: false })
    expect(resolveSafeRedirect('')).toEqual({ target: '/clenska/obsah', explicit: false })
  })

  it('preserves relative internal paths and query params', () => {
    expect(resolveSafeRedirect('/admin/newsletter/kontakty?tab=subscribers')).toEqual({
      target: '/admin/newsletter/kontakty?tab=subscribers',
      explicit: true,
    })
  })

  it('extracts path from same-origin Clerk redirect_url URLs', () => {
    expect(
      resolveSafeRedirect('https://dominikzazo.sk/admin/newsletter/kontakty?tab=quiz'),
    ).toEqual({
      target: '/admin/newsletter/kontakty?tab=quiz',
      explicit: true,
    })
  })

  it('rejects external domains and protocol-relative URLs', () => {
    expect(resolveSafeRedirect('https://evil.example/steal')).toEqual({
      target: '/clenska/obsah',
      explicit: false,
    })
    expect(resolveSafeRedirect('//evil.example/steal')).toEqual({
      target: '/clenska/obsah',
      explicit: false,
    })
  })
})
