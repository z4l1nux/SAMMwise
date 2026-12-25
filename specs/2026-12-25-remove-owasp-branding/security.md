# Security — Remove OWASP branding

## Entry points
None added. Static text, two deleted image files and one deleted outbound link
(`https://owasp.org/`).

## Risks & mitigations
- **Impersonation / misleading provenance:** the change removes the implication
  that OWASP publishes this app. The model credit is factual and required by the
  CC BY-SA 4.0 licence of the questionnaire text.
- **Broken references:** a test fails if the app or README refers to the deleted
  images again.

## DoD
- [x] No new dependency, script or workflow.
- [ ] Existing Semgrep, Vet and TruffleHog checks pass.
