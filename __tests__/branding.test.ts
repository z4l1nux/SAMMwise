import fs from 'fs'
import path from 'path'
import en from '../src/messages/en.json'
import pt from '../src/messages/pt.json'

/**
 * Keeps the OWASP logo and "made by OWASP" wording out of the app and README
 * (specs/2026-12-25-remove-owasp-branding). "OWASP SAMM" may still name the model
 * that is assessed, and the questionnaire credit (CC BY-SA 4.0) must stay.
 *
 * Every path below is a literal on purpose: no value reaches path.join().
 */
const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8')
const license = fs.readFileSync(path.join(__dirname, '..', 'LICENSE'), 'utf8')
const components: Record<string, string> = {
  'footer.tsx': fs.readFileSync(path.join(__dirname, '..', 'src', 'components', 'footer.tsx'), 'utf8'),
  'navbar.tsx': fs.readFileSync(path.join(__dirname, '..', 'src', 'components', 'navbar.tsx'), 'utf8'),
  'layout.tsx': fs.readFileSync(path.join(__dirname, '..', 'src', 'components', 'layout.tsx'), 'utf8'),
}

describe('no OWASP branding', () => {
  it('ships neither the OWASP logo nor the OWASP wordmark', () => {
    expect(fs.existsSync(path.join(__dirname, '..', 'public', 'logo.png'))).toBe(false)
    expect(fs.existsSync(path.join(__dirname, '..', 'public', 'Footer.png'))).toBe(false)
  })

  it.each(Object.keys(components))('%s does not reference those images or link to owasp.org', name => {
    expect(components[name]).not.toMatch(/Footer\.png|logo\.png|owasp\.org|OWASP Logo/i)
  })

  it.each([['en', en], ['pt', pt]] as const)('footer text in %s credits only the model', (_locale, messages) => {
    expect(Object.keys(messages.footer).sort()).toEqual(['copyright', 'modelAttribution'])
    expect(messages.footer.copyright).toBe('© 2026 SAMMwise')
    expect(messages.footer.modelAttribution).toMatch(/OWASP SAMM/)
    expect(messages.footer.modelAttribution).toMatch(/CC BY-SA 4\.0/)
    expect(JSON.stringify(messages.footer)).not.toMatch(/Foundation|Fundação|Community|Comunidade|❤/)
  })

  it.each([['en', en], ['pt', pt]] as const)('tool subtitle and description in %s do not start with OWASP', (_locale, messages) => {
    expect(messages.home.subtitle).not.toMatch(/OWASP/)
    expect(messages.meta.description).not.toMatch(/^OWASP/)
  })

  it('keeps the README free of the logo, the community line and the Slack link', () => {
    expect(readme).not.toMatch(/owasp\.org\/assets|Made with|OWASP Community|OWASP Slack|OWASP Foundation for/)
    expect(readme).toContain('img.shields.io/github/license/z4l1nux/SAMMwise')
    expect(readme).toMatch(/CC BY-SA 4\.0/)
  })

  it('leaves the original-author license notices alone', () => {
    expect(license).toMatch(/Copyright 2021 Datacom NZ Ltd\./)
    expect(readme).toMatch(/Copyright 2021-2026 Datacom NZ Ltd\./)
  })
})
