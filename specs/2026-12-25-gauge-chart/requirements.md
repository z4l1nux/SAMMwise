# Requirements — Fix the overall score gauge

**Scale:** QUICK (E → V): a visual bug fix with no change to data, scoring or flows.
**Date:** 2026-12-25

## Why

The gauge on the results page (`src/features/results/GaugeChart.tsx`) had two
defects, both visible in the README screenshot of that page:

1. **Wrong arc.** The unfilled part of the half circle was a fixed slice of `100`.
   Chart.js splits the 180 degrees in proportion to the values, so the filled arc
   was `score / (score + 100)` of the half circle: 46% drew about 57 degrees
   instead of 83, and a perfect score would have drawn a quarter circle (90
   degrees) instead of a half circle. The rest was transparent, so only a stub of
   an arc showed.
2. **Unreadable text.** The "46%" and "1.37/3" labels were black (`#000000`,
   passed explicitly by the results page) on the dark card, about 1.25:1 contrast.

## Scope (in)

1. The filled bands add up to the score and the unfilled track is the rest, so the
   values always add up to 100 and one percent point is 1.8 degrees.
2. The unfilled track is drawn as a faint tint (`rgba(255,255,255,0.08)`) so the
   result reads as a gauge.
3. The score text defaults to a light color (`#e2e8f0`, WCAG AA on the card); the
   results page stops overriding it with black.
4. The slice computation moves to a pure module (`gaugeData.ts`) so it can be
   tested without a canvas. Scores are clamped to 0–1.
5. Tests for the geometry and for the text contrast; recapture the README
   screenshot of the results overview.

## Scope (out)

- The score calculation, the maturity bands, the legend cards and every other chart.
- The unused `nrOfLevels` and `id` props of `GaugeChart` (left as they were).
- Animations, tooltips and a text alternative for the canvas.

## Decisions

- The band colors are unchanged. Only the filled part is colored, as before; the
  track is neutral so it is not mistaken for a maturity band.
- The text contrast test uses a fixed dark card color (`#1b1d25`, the page
  `#0f111a` under a 5% white panel). If the card style changes, update that
  constant in the test.
