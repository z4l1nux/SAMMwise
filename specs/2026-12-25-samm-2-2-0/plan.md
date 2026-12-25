# Plan — Update to OWASP SAMM 2.2.0

## Group 1 — Source of truth
1. Extract the official model at tag `v2.2.0` (questions, quality criteria,
   answer sets, practices) from `owaspsamm/core` into
   `__tests__/fixtures/samm-2.2.0.json` (source repo, tag and commit recorded in
   the file).

## Group 2 — Content refresh (`src/features/assessment/surveys/`)
2. `surveypanels/**`: rewrite `title`, `description` and choice texts of the 90
   questions from the model; fix the duplicated `id` in `operations/incman.ts`;
   rename the panel `Environmental Management` → `Environment Management`.
3. `question_desc.ts`: re-key by the new titles and use the 2.2.0 criteria.
4. `translations-pt.ts`: re-key `questions`, `descriptions` and `choices`; add the
   new Portuguese sentences; drop keys no question uses.
5. Fix the mojibake in the description of `G-PC-1-A`.

## Group 3 — Version
6. `sammVersion.ts` exporting `SAMM_VERSION`; stamp saved JSON in
   `surveytypeone.tsx` and `results.tsx`; name it in `llmPrompt.ts`.

## Group 4 — Tests (`__tests__/`)
7. `sammModel.test.ts`: fidelity to the fixture (ids, titles, first criteria,
   answers, order), unique ids, panel names match the calculator and catalogue,
   PT coverage with no unused keys, version stamp helper.
8. Keep the existing suites green (i18n parity, calculator, catalogue).

## Group 5 — Docs
9. `README.md` (model version), `CHANGELOG.md`, `specs/roadmap.md` (phase 11).

## Validation
- `tsc --noEmit` → 0 errors (`npm run typecheck` needs `tsgo`, not installed).
- `npm test` green.
- `npm run build` succeeds.
- Production smoke test in a browser of `/assessment`, `/pt/assessment`, `/results`.
