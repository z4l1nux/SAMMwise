/**
 * Data for the half-circle maturity gauge.
 *
 * Chart.js divides the dataset's circumference (180 degrees) in proportion to the
 * values, so the values must add up to 100 for one percent point to be 1.8 degrees:
 * the filled bands add up to the score and the unfilled track is the rest.
 */

export const GAUGE_BAND_COLORS = ['#ff6384', '#ff9f40', '#ffcd56', '#4bc0c0'];

/** Unfilled part of the half circle: a faint tint that is visible on the dark cards. */
export const GAUGE_TRACK_COLOR = 'rgba(255, 255, 255, 0.08)';

/** Score text in the middle of the gauge: light, because the results cards are dark. */
export const GAUGE_TEXT_COLOR = '#e2e8f0';

const BAND_SIZE = 25;

export interface GaugeData {
  /** One value per band, then the unfilled track. Always adds up to 100. */
  values: number[];
  /** One color per value. */
  colors: string[];
}

export function clampPercent(percent: number | string): number {
  const value = typeof percent === 'number' ? percent : parseFloat(percent);
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(value, 0), 1);
}

export function buildGaugeData(
  percent: number | string,
  bandColors: string[] = GAUGE_BAND_COLORS,
  trackColor: string = GAUGE_TRACK_COLOR
): GaugeData {
  const score = clampPercent(percent) * 100;
  const values: number[] = [];
  const colors: string[] = [];

  let remaining = score;
  for (let band = 0; band < 4; band++) {
    values.push(Math.min(Math.max(remaining, 0), BAND_SIZE));
    colors.push(bandColors[band]);
    remaining -= BAND_SIZE;
  }

  values.push(100 - score);
  colors.push(trackColor);

  return { values, colors };
}
