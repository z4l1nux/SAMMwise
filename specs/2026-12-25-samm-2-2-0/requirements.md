# Requirements — Update to OWASP SAMM 2.2.0

**Scale:** SMALL (P → E → V), plus an independent review
**Date:** 2026-12-25

## Why

The latest release of the OWASP SAMM model is **v2.2.0** (published 2026-07-06,
tag `v2.2.0` in `owaspsamm/core`). SAMMwise carries SAMM 2.0/2.1 wording: its
question texts, answer options and quality criteria predate the 2.2.0 editorial
revision. Users who read the assessment against the published model see
different sentences, and some frequency answers ("at least annually") no longer
exist in the model.

## What changed upstream

Compared with v2.1.0 the model structure is **identical**: 5 business functions,
15 security practices, 30 streams, 90 activities, 90 questions, 24 answer sets,
and the same GUIDs. v2.0.16 → v2.1.0 changed nothing in the model. Only wording
changed in v2.2.0:

- 8 question titles in SAMMwise (typos and grammar, for example
  "Perfomance" → "Performance", "3rd party" → "third-party").
- 10 first quality criteria (the `description` shown under each question), one of
  them with new meaning (`D-SR-3-B`, vendor secure SDLC).
- 27 quality-criteria lists (data kept in `question_desc.ts`, not rendered).
- 9 questions have changed answer options: `G-SM-2-A`, `G-SM-3-A`, `G-SM-3-B`,
  `G-PC-3-A`, `G-PC-3-B`, `D-TA-3-A`, `D-TA-3-B`, `V-ST-3-B`, `O-OM-3-A`.
  In the eight frequency questions the best answer (value 1) moved from
  "…at least annually" to "…continuously"; the middle answers from "at regular
  times / every few years / upon change" to "regularly" (two keep "at regular
  times"); the lowest from "sporadically / when requested" to "ad-hoc". In
  `G-SM-2-A` the second answer moved from "Yes, we review it annually" to "Yes, we
  have a plan that can be used for decision making". **The numeric values are
  unchanged (0 / 0.25 / 0.5 / 1), and so is the scoring code.**

## Scope (in)

1. Refresh the English question titles, first criteria, quality criteria and
   answer options to the SAMM 2.2.0 text.
2. Keep the Portuguese (Brazil) translation in step: re-key the entries whose
   English text changed and translate the new sentences.
3. Fix two data defects found while comparing against the official model:
   - `operations/incman.ts` question 1 carries the GUID of `O-EM-1-A` instead of
     its own (`O-IM-1-A`), so two questions share one `id`.
   - The panel `Environmental Management` is named `Environment Management` in
     the official model, in the calculator, in the catalogue and in the
     translations; the mismatch left that panel title untranslated in Portuguese.
   - One description contained mojibake (`organizationâ€™s`).
4. Record the model version: `SAMM_VERSION = '2.2.0'`, written as
   `"SAMM Version": "2.2.0"` in saved assessment JSON and named in the AI prompt.
5. Add tests that pin the app to the official 2.2.0 text, so the next update (or
   an accidental edit) is caught.

## Scope (out / deferred)

- Renaming the practice `Security Architecture` (official `Secure Architecture`)
  and the catalogue keys `Requirements Testing` and `Operations Management`. The
  catalogue name is the key of targets and action plans stored in users' browsers
  and of the chart translations; renaming needs a data migration (decision
  below). Users already see the official names for the last two (the chart labels
  say `Requirements-driven Testing` and `Operational Management`) and in the
  questionnaire; only `Security Architecture` is shown under a non-official name.
- Warning on import when a report was saved with another SAMM version.
- Practice, stream and activity descriptions (long texts), maturity-level texts,
  and the other languages the SAMM project publishes.
- Fixing `npm run typecheck`, which calls `tsgo` although no package provides it
  (pre-existing; validated with `tsc --noEmit`).

## Decisions

- **Answers stay positional.** Answers are stored as `question1…question90` and
  scored by position (`getAnswerMap(1)`, `(7)`, …). The order of the 90 questions
  does not change, so **reports saved by earlier builds still load and score the
  same**. Only the sentence an answer refers to is reworded.
- **Keep `Security Architecture`** (user decision, 2026-12-25): no migration, the
  divergence from the official name is documented here and in the CHANGELOG. The
  same reasoning keeps the catalogue keys `Requirements Testing` and
  `Operations Management` (displayed with the official names); this was noticed
  afterwards, while preparing screenshots, and is recorded here so the
  documentation matches the code.
- **Version stamp is informational** (user decision): files without the field
  keep loading; no new warning or import rule.
- **Two pull requests** (user decision): this update first, README screenshots
  second.
- **Source of truth for the text** is the official model at tag `v2.2.0`
  (commit recorded in the fixture). Texts are copied verbatim, including
  punctuation.

## Compatibility note for users

The answers changed in wording, not in value, but the top answer of the eight
frequency questions now asks for more. An organisation that did something once a
year picked "Yes, … at least annually" (1.0) before; under 2.2.0 the top answer is
"continuously" and a yearly cadence may fit "regularly" (0.5) better. So the same
behaviour can score lower when re-answered. Saved reports keep their numbers and
still load, but scores from before and after this change are not like-for-like on
these nine questions; re-answer them for a strict comparison.

## Non-functional requirements

- No new runtime or development dependencies.
- EN/PT parity: every question title, description and answer option has a
  Portuguese translation, enforced by a test (a missing key silently falls back to
  English today).
- No change to scoring formulas, the answer scale, or storage keys.
