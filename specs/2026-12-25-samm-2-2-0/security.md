# Security — Update to OWASP SAMM 2.2.0

## Entry points
- Bundled question text and its Portuguese translation (static, rendered by
  SurveyJS).
- Saved assessment JSON gains one string field, `SAMM Version`.
- The AI prompt gains the model version string (a constant).
- The test fixture is third-party text copied from `owaspsamm/core`.

## Risks & mitigations
- **Untrusted upstream text:** the fixture and the survey text come from a public
  repository. They are plain sentences; a test fails if any string contains `<`,
  `>`, `{`, `}`, a backslash or control characters, so markup cannot be introduced
  by a future refresh without a reviewer noticing.
- **Imported report with the new field:** the value is a string stored with the
  other session data; it is never rendered as HTML and never executed.
- **Silent fallback to English:** a missing Portuguese key shows English text
  without any error. A coverage test makes that a failure.
- **Data loss:** no storage key, answer key or scoring input changes; saved
  reports and `localStorage` targets and plans are untouched.
- **Privacy:** no new data is collected, stored or sent. The AI prompt only gains a
  version string.
- **Supply chain:** no dependency added or changed (`js-yaml`, used once to build
  the fixture, is not added to `package.json`).

## DoD (security)
- [x] No `dangerouslySetInnerHTML` added.
- [x] No new dependency; `package-lock.json` unchanged.
- [x] No secrets added (the only keyword hit is official question text).
- [ ] Existing Semgrep, Vet and TruffleHog checks pass on the PR; no duplicate
      scanners added.
