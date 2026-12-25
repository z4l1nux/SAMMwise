# Validation — Fix the overall score gauge

## Definition of Done
- [x] The filled arc is `score × 180°` for every score from 0 to 1 (tested for 10
      scores, including 0, 0.46 and 1).
- [x] The values given to Chart.js always add up to 100 and none is negative.
- [x] The unfilled part of the half circle is visible as a neutral track.
- [x] The score text is readable on the dark card (WCAG AA, 4.5:1) and the results
      page no longer forces black.
- [x] Out-of-range or non-numeric scores are clamped instead of drawing a broken arc.

## Automated
- [x] `__tests__/gaugeData.test.ts` (37 cases) fails when the track is a fixed `100`
      again (20 failures) and passes with the fix.
- [x] `tsc --noEmit` → 0 errors; `npm test` green; `npm run build` succeeds.

## Manual
- [x] Browser check of `/results` with an assessment that scores 1.37/3 (46%): the
      arc reaches about 83°, the track fills the rest, the text is readable.
- [x] `docs/screenshots/results-overview.png` recaptured from the fixed build; all
      other README screenshots are unchanged.
- [ ] Semgrep, Vet and TruffleHog pass on the PR.
