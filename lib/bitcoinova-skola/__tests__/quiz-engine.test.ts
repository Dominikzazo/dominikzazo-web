import { describe, expect, it } from 'vitest'
import {
  QUIZ_QUESTIONS,
  VERIFIED_RESOURCES,
  computeChartScores,
  determineProfile,
  evaluateQuiz,
  validateQuizAnswers,
  type QuizAnswers,
} from '../quiz-engine'

const BASE_ANSWERS: QuizAnswers = {
  goal: 'inflation',
  horizon: 'long',
  experience: 'zero',
  budget: 'monthly_small',
  privacy: 'unsure',
  custody: 'compare',
  priority: 'automation',
}

function assertCopyHygiene(text: string, label: string) {
  expect(text, `${label} must not contain 'krypto'`).not.toMatch(/krypto/i)
  expect(text, `${label} must not contain em-dash`).not.toContain('—')
  expect(text, `${label} must not contain en-dash`).not.toContain('–')
  expect(text, `${label} must not contain lower Slovak quotes`).not.toContain('„')
  expect(text, `${label} must not contain unverified follower claim`).not.toContain('10 000')
}

describe('quiz-engine', () => {
  it('validates complete quiz payloads and rejects invalid ones', () => {
    expect(validateQuizAnswers(BASE_ANSWERS)).toBe(true)
    expect(validateQuizAnswers(null)).toBe(false)
    expect(validateQuizAnswers({ ...BASE_ANSWERS, goal: 'unknown' })).toBe(false)
    const partial = { ...BASE_ANSWERS } as Partial<QuizAnswers>
    delete partial.priority
    expect(validateQuizAnswers(partial)).toBe(false)
  })

  it('routes short horizon or not_yet budget to learn_first with YouTube first', () => {
    const resShort = evaluateQuiz({ ...BASE_ANSWERS, horizon: 'short' }, 'Peter')
    expect(resShort.profileId).toBe('learn_first')
    expect(resShort.recommendCallFirst).toBe(false)
    expect(resShort.intro).toContain('Peter')

    const resNotYet = evaluateQuiz({ ...BASE_ANSWERS, budget: 'not_yet' }, 'Jana')
    expect(resNotYet.profileId).toBe('learn_first')
    expect(resNotYet.recommendCallFirst).toBe(false)
  })

  it('routes no_kyc or privacy priority to sovereign_privacy', () => {
    const res = evaluateQuiz(
      { ...BASE_ANSWERS, privacy: 'no_kyc', priority: 'privacy', custody: 'self' },
      'Marek',
    )
    expect(res.profileId).toBe('sovereign_privacy')
    expect(res.recommendCallFirst).toBe(true)
    expect(res.chart.sukromie).toBe(5)
  })

  it('routes monthly automation to dca_system', () => {
    const res = evaluateQuiz(BASE_ANSWERS, 'Lukáš')
    expect(res.profileId).toBe('dca_system')
    expect(res.recommendCallFirst).toBe(true)
    expect(res.steps).toHaveLength(5)
  })

  it('routes comfort + app custody + kyc_ok to simple_start with fair risks', () => {
    const res = evaluateQuiz(
      {
        ...BASE_ANSWERS,
        budget: 'lump_sum',
        privacy: 'kyc_ok',
        custody: 'app',
        priority: 'comfort',
        experience: 'custodial',
      },
      'Tomáš',
    )
    expect(res.profileId).toBe('simple_start')
    expect(res.recommendCallFirst).toBe(true)
    expect(res.steps[0]).toContain('výber')
    expect(res.risks.join(' ')).toContain('KYC')
  })

  it('keeps all chart scores clamped within 1..5', () => {
    const extremes: QuizAnswers[] = [
      {
        goal: 'sovereignty',
        horizon: 'long',
        experience: 'basics',
        budget: 'monthly_large',
        privacy: 'no_kyc',
        custody: 'self',
        priority: 'privacy',
      },
      {
        goal: 'curious',
        horizon: 'short',
        experience: 'zero',
        budget: 'not_yet',
        privacy: 'kyc_ok',
        custody: 'app',
        priority: 'comfort',
      },
    ]

    for (const ans of extremes) {
      const scores = computeChartScores(ans)
      for (const val of [scores.pohodlie, scores.cena, scores.sukromie]) {
        expect(val).toBeGreaterThanOrEqual(1)
        expect(val).toBeLessThanOrEqual(5)
      }
    }
  })

  it('passes strict copy hygiene across all questions, resources, and profile outputs', () => {
    for (const q of QUIZ_QUESTIONS) {
      assertCopyHygiene(q.question, `question:${q.key}`)
      if (q.hint) assertCopyHygiene(q.hint, `hint:${q.key}`)
      for (const opt of q.options) {
        assertCopyHygiene(opt.label, `option:${q.key}:${opt.value}`)
      }
    }

    for (const res of VERIFIED_RESOURCES) {
      assertCopyHygiene(res.name, `resource:${res.id}:name`)
      assertCopyHygiene(res.description, `resource:${res.id}:desc`)
    }

    const scenarios: QuizAnswers[] = [
      { ...BASE_ANSWERS, horizon: 'short' },
      { ...BASE_ANSWERS, privacy: 'no_kyc', priority: 'privacy', custody: 'self' },
      { ...BASE_ANSWERS, priority: 'automation' },
      { ...BASE_ANSWERS, budget: 'lump_sum', privacy: 'kyc_ok', custody: 'app', priority: 'comfort' },
    ]

    for (const ans of scenarios) {
      const profile = determineProfile(ans)
      const out = evaluateQuiz(ans, 'Dominik')
      assertCopyHygiene(out.badge, `${profile}:badge`)
      assertCopyHygiene(out.title, `${profile}:title`)
      assertCopyHygiene(out.intro, `${profile}:intro`)
      assertCopyHygiene(out.alternativesSummary, `${profile}:alternatives`)
      out.pros.forEach((p, i) => assertCopyHygiene(p, `${profile}:pros:${i}`))
      out.risks.forEach((r, i) => assertCopyHygiene(r, `${profile}:risks:${i}`))
      out.steps.forEach((s, i) => assertCopyHygiene(s, `${profile}:steps:${i}`))
    }
  })
})
