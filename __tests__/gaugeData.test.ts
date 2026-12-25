import {
  GAUGE_BAND_COLORS,
  GAUGE_TEXT_COLOR,
  GAUGE_TRACK_COLOR,
  buildGaugeData,
  clampPercent,
} from '../src/features/results/gaugeData';

const SCORES = [0, 0.01, 0.1, 0.25, 0.333, 0.46, 0.5, 0.75, 0.99, 1];

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

describe('gauge data', () => {
  describe.each(SCORES)('score %p', (score) => {
    const { values, colors } = buildGaugeData(score);

    it('adds up to 100 so that one percent point is 1.8 degrees of the half circle', () => {
      expect(sum(values)).toBeCloseTo(100, 9);
    });

    it('fills exactly the share of the half circle that the score represents', () => {
      const filled = sum(values.slice(0, -1));
      const filledDegrees = (filled / sum(values)) * 180;

      expect(filledDegrees).toBeCloseTo(score * 180, 6);
    });

    it('has one value per band plus the track, and never a negative slice', () => {
      expect(values).toHaveLength(5);
      expect(colors).toHaveLength(5);
      expect(Math.min(...values)).toBeGreaterThanOrEqual(0);
    });
  });

  it('colors the bands in order and the rest as the track', () => {
    expect(buildGaugeData(0.5).colors).toEqual([...GAUGE_BAND_COLORS, GAUGE_TRACK_COLOR]);
  });

  it('splits 46% into two full-quarter-sized steps and leaves the rest to the track', () => {
    const { values } = buildGaugeData(0.46);

    expect(values[0]).toBeCloseTo(25, 9);
    expect(values[1]).toBeCloseTo(21, 9);
    expect(values[2]).toBe(0);
    expect(values[3]).toBe(0);
    expect(values[4]).toBeCloseTo(54, 9);
  });

  it('fills every band and leaves no track at 100%', () => {
    expect(buildGaugeData(1).values).toEqual([25, 25, 25, 25, 0]);
  });

  it('draws only the track at 0%', () => {
    expect(buildGaugeData(0).values).toEqual([0, 0, 0, 0, 100]);
  });

  it('accepts the score as a string and keeps it within 0 and 1', () => {
    expect(buildGaugeData('0.5').values).toEqual(buildGaugeData(0.5).values);
    expect(clampPercent(1.7)).toBe(1);
    expect(clampPercent(-0.2)).toBe(0);
    expect(clampPercent('not a number')).toBe(0);
    expect(clampPercent(NaN)).toBe(0);
    expect(buildGaugeData(1.7).values).toEqual(buildGaugeData(1).values);
  });
});

describe('gauge colors', () => {
  // The results cards are `rgba(255,255,255,0.05)`-style panels over the #0f111a page.
  const CARD_BACKGROUND = [0x1b, 0x1d, 0x25];
  const WCAG_AA_NORMAL_TEXT = 4.5;

  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const luminance = ([r, g, b]: number[]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  const contrast = (a: number[], b: number[]) => {
    const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (lighter + 0.05) / (darker + 0.05);
  };
  const hex = (color: string) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));

  it('uses score text that is readable on the dark results card (WCAG AA)', () => {
    expect(contrast(hex(GAUGE_TEXT_COLOR), CARD_BACKGROUND)).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
  });

  it('measures contrast so that the old black text would fail (guards the test itself)', () => {
    expect(contrast(hex('#000000'), CARD_BACKGROUND)).toBeLessThan(WCAG_AA_NORMAL_TEXT);
  });
});
