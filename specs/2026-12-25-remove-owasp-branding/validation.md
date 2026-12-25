# Validation — Remove OWASP branding

## Definition of Done
- [x] No OWASP logo or wordmark in the navbar, footer or README; the two image
      files are gone.
- [x] No "OWASP Foundation", "OWASP Community" or "OWASP Slack" text in the app or
      README (EN and PT).
- [x] The footer and README credit the model under CC BY-SA 4.0.
- [x] "OWASP SAMM" still names the model where it is assessed.
- [x] `LICENSE` and the Datacom copyright line are unchanged.

## Automated
- [x] `tsc --noEmit` → 0 errors; `npm test` green (i18n parity included);
      `npm run build` succeeds.

## Manual
- [x] Browser check of the navbar and footer in EN and PT.
- [ ] Semgrep, Vet and TruffleHog pass on the PR.
