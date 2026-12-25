# Validation — Update to OWASP SAMM 2.2.0

## Definition of Done

### Content
- [x] All 90 questions match the official 2.2.0 text: title, first criterion and
      answer options (fixture test).
- [x] The quality-criteria lists in `question_desc.ts` match the model.
- [x] Every `id` is unique and matches the official GUID of its position.
- [x] Question order and keys are unchanged (`question1…question90`).
- [x] Every title, description and answer option has a Portuguese translation and
      no translation key is unused.
- [x] The panel `Environment Management` shows its Portuguese title.

### Compatibility
- [x] A report saved before this change (keys `question1…question90`) loads and
      scores identically.
- [x] Saved JSON contains `"SAMM Version": "2.2.0"`; a file without it still loads.

### Docs
- [x] README, CHANGELOG and roadmap updated.

## Automated checks
- [x] `tsc --noEmit` → 0 errors.
- [x] `npm test` → green.
- [x] `npm run build` → success.

## Manual checks
- [x] Smoke test of the production build in Chrome: `/assessment` and
      `/pt/assessment` (new text, restored answers, saved JSON stamped, Portuguese
      panel titles), `/results` (score, JSON export stamped), loading a file that
      carries another `SAMM Version`. `/targets` and `/action-plans` were not
      exercised: their code and storage keys are untouched.
- [ ] A Portuguese speaker reads the new translations (about 20 sentences).
- [ ] Existing Semgrep, Vet and TruffleHog checks pass on the PR.

## Source verification
- Upstream: `owaspsamm/core`, tag `v2.2.0`; `model/questions`, `model/answer_sets`
  and `model/security_practices` parsed with `js-yaml`.
- Structure compared across `v2.0.16`, `v2.1.0` and `v2.2.0`: same 15 practices,
  30 streams, 90 activities, 90 questions and 24 answer sets in all three.

## Known limitations
- `npm run typecheck` is broken before and after this change (`tsgo` is not a
  dependency); validated with `tsc --noEmit`.
- Three catalogue keys differ from the model on purpose (`Security Architecture`,
  `Requirements Testing`, `Operations Management`); a test pins them. Only the
  first is also displayed under a non-official name.
- The Portuguese texts need a human review.
