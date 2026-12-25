import { Model } from 'survey-core'
import getSurvey from '../src/features/assessment/surveys/totalsurvey'
import question_desc from '../src/features/assessment/surveys/question_desc'
import { surveyTranslationsPT } from '../src/features/assessment/surveys/translations-pt'
import assessmentCalculator from '../src/features/assessment/graphs/testCalculator'
import { SAMM_VERSION, SAMM_VERSION_KEY, stampVersion } from '../src/features/assessment/sammVersion'
import { PRACTICE_NAMES } from '../src/features/maturity/practiceCatalog'
import fixture from './fixtures/samm-2.2.0.json'

/**
 * Pins the questionnaire to the official OWASP SAMM text.
 *
 * `__tests__/fixtures/samm-2.2.0.json` holds the questions, first quality
 * criteria, quality lists and answer options of `owaspsamm/core` at tag v2.2.0,
 * in SAMMwise order (for each practice: stream A levels 1-3, then stream B levels
 * 1-3). To adopt a newer release, regenerate the fixture from the new tag, update
 * the panels, `question_desc.ts` and `translations-pt.ts`, and change
 * `SAMM_VERSION`; these tests then show what is left.
 */

type Q = { name?: string; type: string; id: string; title: string; description: string; choices: { value: number; weight: number; text: string }[] }
type Panel = { name: string; title?: string; elements: Q[] }

const PAGE_ORDER = ['Governance', 'Design', 'Implementation', 'Verification', 'Operations']

function panelsOf(locale: string): Panel[] {
  const survey = getSurvey(locale)
  return survey.pages.flatMap((page: any) => page.elements || []).filter((el: any) => el.type === 'panel' && el.elements?.some((q: any) => q.type === 'radiogroup'))
}
const questionsOf = (locale: string): Q[] => panelsOf(locale).flatMap(p => p.elements)

describe('SAMM 2.2.0 question bank', () => {
  const en = questionsOf('en')

  it('has the 90 questions of the model in 15 panels, 3 per business function', () => {
    expect(en).toHaveLength(90)
    expect(fixture.questions).toHaveLength(90)
    expect(panelsOf('en')).toHaveLength(15)
    const pages = getSurvey('en').pages.filter((p: any) => PAGE_ORDER.includes(p.name))
    expect(pages.map((p: any) => p.name)).toEqual(PAGE_ORDER)
    // Each page starts with an empty placeholder element ("Append later"), so count panels only.
    pages.forEach((p: any) => expect(p.elements.filter((el: any) => el.type === 'panel')).toHaveLength(3))
  })

  it('declares the version the fixture was taken from', () => {
    expect(SAMM_VERSION).toBe(fixture.version)
    expect(fixture.source.tag).toBe(`v${SAMM_VERSION}`)
    expect(fixture.source.commit).toMatch(/^[0-9a-f]{40}$/)
  })

  it('matches the official text, ids, answer options and values, position by position', () => {
    fixture.questions.forEach((official, i) => {
      const q = en[i]
      expect([official.code, q.id]).toEqual([official.code, official.id])
      expect([official.code, q.title]).toEqual([official.code, official.text])
      expect([official.code, q.description]).toEqual([official.code, official.quality[0]])
      expect([official.code, q.choices.map(c => c.text)]).toEqual([official.code, official.answers])
      expect([official.code, q.choices.map(c => c.value)]).toEqual([official.code, [0, 0.25, 0.5, 1]])
      expect(q.choices.every(c => c.weight === 1)).toBe(true)
      expect(q.type).toBe('radiogroup')
    })
  })

  it('keeps every question id unique', () => {
    expect(new Set(en.map(q => q.id)).size).toBe(90)
  })

  it('groups the questions under the official practices in SAMMwise order', () => {
    const panelOfQuestion = panelsOf('en').flatMap(p => p.elements.map(() => p.name))
    expect(panelOfQuestion).toEqual(fixture.questions.map(q => q.panel))
    expect(panelsOf('en').map(p => p.name)).toEqual(fixture.practices.map(p => p.panel))
  })

  it('uses the official practice names in the questionnaire, except "Security Architecture", on purpose', () => {
    // The name keys saved targets and action plans, so it is not renamed (see specs/2026-12-25-samm-2-2-0).
    const diverging = fixture.practices.filter(p => p.panel !== p.officialName).map(p => [p.panel, p.officialName])
    expect(diverging).toEqual([['Security Architecture', 'Secure Architecture']])
  })

  it('keeps three catalogue names that differ from the model, on purpose (they key stored targets and plans)', () => {
    const diverging = fixture.practices
      .map((p, i) => [PRACTICE_NAMES[i], p.officialName])
      .filter(([catalogue, official]) => catalogue !== official)
    expect(diverging).toEqual([
      ['Security Architecture', 'Secure Architecture'],
      ['Requirements Testing', 'Requirements-driven Testing'],
      ['Operations Management', 'Operational Management'],
    ])
  })

  it('keeps the quality criteria in question_desc.ts in step with the model', () => {
    const desc = question_desc() as Record<string, string[]>
    expect(Object.keys(desc)).toHaveLength(90)
    fixture.questions.forEach(q => expect([q.code, desc[q.text]]).toEqual([q.code, q.quality]))
  })

  it('contains plain text only (no markup characters or control characters)', () => {
    const strings = [
      ...fixture.questions.flatMap(q => [q.text, ...q.quality, ...q.answers]),
      ...Object.keys(surveyTranslationsPT.questions), ...Object.values(surveyTranslationsPT.questions),
      ...Object.keys(surveyTranslationsPT.descriptions), ...Object.values(surveyTranslationsPT.descriptions),
      ...Object.keys(surveyTranslationsPT.choices), ...Object.values(surveyTranslationsPT.choices),
    ] as string[]
    for (const text of strings) expect(text).not.toMatch(/[<>{}\\\u0000-\u001f]|â€|Ã./)
  })
})

describe('answers stay positional', () => {
  it('names the 90 questions question1…question90 in survey order', () => {
    const model = new Model(getSurvey('en'))
    const names = model.getAllQuestions().filter((q: any) => q.getType() === 'radiogroup').map((q: any) => q.name)
    expect(names).toEqual(Array.from({ length: 90 }, (_, i) => `question${i + 1}`))
  })

  it('scores a report saved by an earlier build the same, with or without the version field', () => {
    const answers: Record<string, number> = {}
    for (let i = 1; i <= 90; i++) answers[`question${i}`] = [0, 0.25, 0.5, 1][i % 4]
    const before = new assessmentCalculator({ ...answers })
    const after = new assessmentCalculator({ ...answers, [SAMM_VERSION_KEY]: SAMM_VERSION } as any)
    expect(after.practiceScores).toEqual(before.practiceScores)
    expect(after.businessFunctionScores).toEqual(before.businessFunctionScores)
    expect(after.overallScore).toEqual(before.overallScore)
  })
})

describe('Portuguese translation', () => {
  const pt = questionsOf('pt')
  const en = questionsOf('en')

  it('translates every title, description and answer option', () => {
    expect(pt).toHaveLength(90)
    pt.forEach((q, i) => {
      const code = fixture.questions[i].code
      expect([code, q.title]).not.toEqual([code, en[i].title])
      expect([code, q.description]).not.toEqual([code, en[i].description])
      q.choices.forEach((c, k) => expect([code, k, c.text]).not.toEqual([code, k, en[i].choices[k].text]))
    })
  })

  it('has no translation key that no question uses (a stale key hides a missing one)', () => {
    const titles = new Set(fixture.questions.map(q => q.text))
    const descriptions = new Set(fixture.questions.map(q => q.quality[0]))
    const choices = new Set(fixture.questions.flatMap(q => q.answers))
    const detailsFields = ['Company Name', 'Project name', 'Description of Project']
    expect(Object.keys(surveyTranslationsPT.questions).filter(k => !titles.has(k) && !detailsFields.includes(k))).toEqual([])
    expect(Object.keys(surveyTranslationsPT.descriptions).filter(k => !descriptions.has(k))).toEqual([])
    expect(Object.keys(surveyTranslationsPT.choices).filter(k => !choices.has(k))).toEqual([])
  })

  it('translates every practice panel title, including Environment Management', () => {
    const panels = panelsOf('pt')
    panels.forEach(p => expect([p.name, p.title]).not.toEqual([p.name, p.name]))
    expect(panels.find(p => p.name === 'Environment Management')?.title).toBe('Gerenciamento de Ambiente')
  })

  it('keeps the answer values when the text is translated', () => {
    pt.forEach(q => expect(q.choices.map(c => c.value)).toEqual([0, 0.25, 0.5, 1]))
  })
})

describe('version stamp', () => {
  it('adds the SAMM version to a saved assessment without changing the original', () => {
    const state = { question1: 0.5, 'Company Name': 'ACME' }
    const stamped = stampVersion(state)
    expect(stamped).toEqual({ question1: 0.5, 'Company Name': 'ACME', 'SAMM Version': '2.2.0' })
    expect(state).toEqual({ question1: 0.5, 'Company Name': 'ACME' })
  })

  it('overwrites a version written by an earlier build', () => {
    expect(stampVersion({ 'SAMM Version': '2.0.0' })['SAMM Version']).toBe(SAMM_VERSION)
  })
})
