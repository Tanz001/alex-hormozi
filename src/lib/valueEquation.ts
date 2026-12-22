export type LeverKey = 'dream' | 'likelihood' | 'time' | 'effort';

export interface ValueEquationInput {
  dream: number;
  likelihood: number;
  time: number;
  effort: number;
}

export interface ValueEquationResult {
  rawScore: number;
  score: number;
  verdict: string;
  tier: 'commodity' | 'decent' | 'irresistible';
  weakestLever: LeverKey;
  tip: string;
  numeratorScale: number;
  denominatorScale: number;
}

export const LEVER_TIPS: Record<LeverKey, string> = {
  dream: 'Make the outcome bigger and clearer.',
  likelihood: 'Add proof or a guarantee.',
  time: 'Shorten the time to first result.',
  effort: 'Cut the effort: do more for them.',
};

export const LEVER_LABELS: Record<LeverKey, string> = {
  dream: 'Dream outcome',
  likelihood: 'Likelihood they believe it works',
  time: 'Time until results',
  effort: 'Effort they must put in',
};

function clampSlider(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(10, Math.max(1, Math.round(value)));
}

/**
 * Pure calculation for the Value Equation:
 * rawScore = (dream * likelihood) / (time * effort)
 * Maximum possible raw score is (10 * 10) / (1 * 1) = 100.
 * Minimum possible raw score is (1 * 1) / (10 * 10) = 0.01.
 * Normalized to 0-100 rounded integer for gauge display.
 */
export function calculateValueEquation(input: ValueEquationInput): ValueEquationResult {
  const dream = clampSlider(input.dream);
  const likelihood = clampSlider(input.likelihood);
  const time = clampSlider(input.time);
  const effort = clampSlider(input.effort);

  const numerator = dream * likelihood;
  const denominator = time * effort;
  const rawScore = numerator / denominator;
  const score = Math.min(100, Math.max(0, Math.round((rawScore / 100) * 100)));

  let tier: ValueEquationResult['tier'] = 'decent';
  let verdict = 'Decent. One lever is holding you back.';

  if (score < 25) {
    tier = 'commodity';
    verdict = "Commodity. You're competing on price.";
  } else if (score > 60) {
    tier = 'irresistible';
    verdict = 'Irresistible. People feel silly saying no.';
  }

  // Normalize each lever to "effective drag" (higher = bigger bottleneck to improve)
  // For dream/likelihood, low values drag the offer down: drag = 11 - value
  // For time/effort, high values drag the offer down: drag = value
  const leverDrag: Array<{ key: LeverKey; drag: number; priority: number }> = [
    { key: 'time', drag: time, priority: 4 },
    { key: 'effort', drag: effort, priority: 3 },
    { key: 'likelihood', drag: 11 - likelihood, priority: 2 },
    { key: 'dream', drag: 11 - dream, priority: 1 },
  ];

  leverDrag.sort((a, b) => {
    if (b.drag !== a.drag) return b.drag - a.drag;
    return b.priority - a.priority;
  });

  const weakestLever = leverDrag[0].key;

  // Visual scale multipliers for numerator/denominator typography (0.78 -> 1.24)
  const numeratorScale = Number((0.78 + (numerator / 100) * 0.46).toFixed(3));
  const denominatorScale = Number((0.78 + (denominator / 100) * 0.46).toFixed(3));

  return {
    rawScore: Number(rawScore.toFixed(2)),
    score,
    verdict,
    tier,
    weakestLever,
    tip: LEVER_TIPS[weakestLever],
    numeratorScale,
    denominatorScale,
  };
}
