# Requirements — Remove OWASP branding from the app and README

**Scale:** SMALL (P → E → V)
**Date:** 2026-12-25

## Why

The repository is not part of the OWASP organisation, but the app and the README
present it as an OWASP product: the OWASP logo in the navbar and footer and at the
top of the README, "© … OWASP Foundation", "Made with ❤️ by the OWASP Community",
a licence badge that points to `owaspsamm/sammwise`, and an "OWASP Slack" support
link. A visitor would reasonably believe OWASP publishes and supports this tool.

## Scope (in)

1. Remove the OWASP wasp logo (`public/logo.png`) from the navbar and the OWASP
   wordmark (`public/Footer.png`) from the footer; delete both files.
2. Footer text: `© 2026 SAMMwise` and a one-line credit for the questionnaire
   (below); remove "OWASP Foundation" and "Made with ❤️ by the OWASP Community"
   (EN and PT).
3. Home badge: `OWASP Security Assurance Maturity Model` →
   `Software Assurance Maturity Model` (the model's actual name).
4. Tool subtitle and meta description: `OWASP SAMM Assessment Tool` →
   `SAMM Assessment Tool` (EN and PT).
5. README: remove the OWASP logo, the "Made with ❤️ by the OWASP Community" line
   and the "OWASP Slack" link; point the licence badge at this repository; call the
   footer file "Footer" in the structure listing; credit the SAMM project for the
   model.
6. A test that keeps the branding out.

## Scope (out)

- **Names of the model.** "OWASP SAMM" stays where it names the model being
  assessed (descriptions, the AI prompt, README text about the model, search
  keywords, links to owaspsamm.org). Naming the standard is accurate and is not a
  claim that OWASP made this app.
- **Licence notices.** `LICENSE` and the README copyright line
  (`Datacom NZ Ltd.`, the original author) are not changed; the Apache License
  requires keeping them.
- Creating a replacement logo. The navbar shows the `SAMMwise` wordmark that was
  already next to the logo.
- The favicon, which is the default Next.js triangle, not an OWASP mark.

## Decisions

- **Credit for the model stays.** The SAMM model text is licensed
  CC BY-SA 4.0 (`owaspsamm/core`, `license.txt`), which requires attribution. The
  footer and README say the questionnaire is based on OWASP SAMM under that
  licence, and say nothing about who made the app.
- The footer credit contains no link to owasp.org.
