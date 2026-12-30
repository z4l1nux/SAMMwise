# Changelog

## 2026-12-30
- fix(security): update `glob` to 15.0.20 (override `^15.0.5`), `ws` to 8.23.4 and `js-yaml` to 4.3.3, which covers Dependabot alerts #143, #144, #145, #147 and #148; `glob` 15 needs Node 20 or 22+

## 2026-12-28
- fix(ci): the Semgrep check let the most severe findings through. `--severity` picks exact levels, not a minimum, so level 2 (`--severity=WARNING`) left out every `ERROR` finding; it now runs with `ERROR` and `WARNING`, and level 3 with all three

## 2026-12-25
- fix(results): the overall score gauge drew the wrong arc (the unfilled part was a fixed slice of 100, so 46% drew about 57° of the half circle instead of 83°, and a perfect score only a quarter circle) and showed its "46% / 1.37/3" text in black on the dark card; the arc now matches the score, the unfilled part is drawn as a faint track and the text is light (+37 tests; README screenshot of the results page recaptured)
- docs: add 11 application screenshots to the README (home, assessment in English and Portuguese, the results sections, targets, action plans, AI settings), captured from the production build with fictional "ACME Corp" data
- docs: the README said the app opens on port 3500 and mapped 3500 in `docker run`; the `dev` and `start` scripts, the Dockerfile and `docker-compose.yml` all use 3600
- chore(brand): remove the OWASP logo and wordmark (navbar, footer, README), "© … OWASP Foundation", "Made with ❤️ by the OWASP Community" and the "OWASP Slack" link; the licence badge now points to this repository; the home badge reads "Software Assurance Maturity Model" and the subtitle/description "SAMM Assessment Tool" (EN and PT). "OWASP SAMM" still names the model that is assessed, and the footer and README credit the questionnaire text (CC BY-SA 4.0). `LICENSE` and the Datacom copyright line are untouched. Deleted `public/logo.png` and `public/Footer.png`; +10 tests (185 → 195); spec `specs/2026-12-25-remove-owasp-branding/`
- feat(assessment)!: update the questionnaire to **OWASP SAMM 2.2.0** — question titles, first quality criteria, quality lists and answer options now match the official model (`owaspsamm/core` tag `v2.2.0`). The model structure is unchanged from 2.1.0 (15 practices, 90 questions, same ids), so saved reports still load and score the same: answers are keyed by question position
- feat(assessment)!: **answer wording changed for 9 questions** (G-SM-2-A, G-SM-3-A, G-SM-3-B, G-PC-3-A, G-PC-3-B, D-TA-3-A, D-TA-3-B, V-ST-3-B, O-OM-3-A): in the eight frequency questions the best answer (1.0) moved from "…at least annually" to "…continuously", the middle ones to "regularly" and the lowest to "ad-hoc"; in G-SM-2-A the answer "we review it annually" became "we have a plan that can be used for decision making". Values (0 / 0.25 / 0.5 / 1) and scoring code are unchanged, but a yearly cadence may now fit "regularly" (0.5) rather than the top answer, so re-answering can score lower; re-answer these questions for a like-for-like comparison
- feat(assessment): saved and exported assessment JSON carry `"SAMM Version": "2.2.0"` (informational; files without it still load); the AI analysis prompt names the model version
- fix(assessment): question 73 (`Do you analyze log data for security incidents periodically?`) carried the id of an Environment Management question; it now has its own official id
- fix(i18n): the `Environmental Management` panel is now `Environment Management` (as in the model, the calculator and the catalogue), so its title is translated in Portuguese; also fixes a mojibake in one description
- chore(i18n): removed 12 Portuguese translation entries that no question used
- test: +17 tests pin the app to a fixture of the official 2.2.0 text (ids, titles, criteria, answers, order), check Portuguese coverage and stale keys, positional scoring and the version stamp (168 → 185)
- docs: SDSD spec `specs/2026-12-25-samm-2-2-0/`; the practice **Security Architecture** is still shown under that name (the model says *Secure Architecture*), and targets and action plans stay keyed by the internal names **Security Architecture**, **Requirements Testing** and **Operations Management** (the last two are displayed as *Requirements-driven Testing* and *Operational Management*), because renaming the keys would orphan data saved in users' browsers
- note: `npm run typecheck` needs `tsgo` and `npm run lint` needs `eslint-plugin-prettier`; neither is installed (not changed here), types were checked with `tsc --noEmit`

## 2026-11-27
- fix(security): update vulnerable PostCSS, glob, minimatch, and zod dependency resolutions
- fix(ci): stabilize Semgrep on Python 3.12 with one worker and pin workflow actions to immutable SHAs

## 2026-06-12
- feat(maturity): per-practice **Maturity Targets** page (`/targets`) — set a 0–3 goal per SAMM practice, stored in `localStorage`, cross-assessment
- feat(maturity): **Gap Analysis** on the results page — overall KPIs, current-vs-target radar, "largest gaps" bar chart, and a shortfall table (exports with the PDF)
- feat(maturity): **Action Plans** page (`/action-plans`) — CRUD remediation tasks (practice, owner, due date, status, priority, description) with overdue highlighting and filters
- feat(ai): LLM analysis prompt now incorporates the targets/gap summary, re-framing "Priority Improvements" around the largest gaps
- feat(i18n): new `maturity` namespace + `nav`/`meta` keys in EN and PT (parity preserved)
- test: +45 unit tests for catalogue / targets / gap analysis / action plans (123 → 168)
- docs: SDSD spec `specs/2026-06-12-maturity-targets-gap-plans/`

## 2026-04-16
- chore(deps): bump dompurify from 3.3.3 to 3.4.0

## 2026-04-11
- chore: full rollback (AISVS content → SAMM content restored from commit `0991713`)
- fix: name app (SAMMwise branding throughout)
- chore: change name in README and code references

## 2026-04-10
- chore(deps): bump next from 16.2.1 to 16.2.3
- chore(deps): bump next-intl from 4.3.12 to 4.9.1
- chore(deps): bump lodash from 4.17.23 to 4.18.1

## 2026-03-28
- feat: create aisvswise (later reverted on 2026-04-11 — see rollback above)

## 2026-03-27
- chore(deps): bump brace-expansion

## 2026-03-26
- chore(deps): bump picomatch

## 2026-03-23
- chore: update README
- chore: eslint and prettier config
- feat: migrate entire codebase to TypeScript

## 2026-03-22
- feat: implement jspdf for PDF export
- fix: errors in reports and Survey component
- chore: sync package-lock.json with updated package.json
- chore: dockerfile node version bump
- fix: onclick botão next
- docs: update README with Next.js 16 version history and prerequisites
- fix(results): refactor deprecated ReactToPrint component to useReactToPrint hook
- chore: upgrade Next.js to 16.2.1
- chore: remove settings
- fix: dockerfile and docker hub errors
- chore: i18n all components
- chore: gitignore
- feat: re-design (dark glassmorphism theme)

## 2026-03-21
- fix: remove flag legacy
- fix: update node 24 actions version
- feat: add trufflehog action
- fix: update vet actions version
- fix: update actions version
- feat: update components, add LLM, API routes and tests

## 2025-10-27
- chore: vet policy default
- fix: rollback version vet ci
- chore: fail-on-findings true
- chore: workflow vet sca
- feat: add SCA vet workflow
- feat: add CI Semgrep SAST

## 2025-10-21
- fix: set default container name
- fix: adicionar arquivos de internacionalização ao Docker

## 2025-10-20
- fix: change score pizza chart
- feat: Sharp opcional para otimização de imagens
- fix: next page navigation working
- chore: send to Docker Hub
- chore: auth Docker Hub
- fix: Dockerfile error
- fix: next page not work
- fix: libs and errors
- feat: new sammwise (initial modernized version)

## Histórico anterior

Commits anteriores a 2025-10-20 são do projeto upstream original do OWASP SAMM e podem ser consultados via `git log --before=2025-10-20`.
