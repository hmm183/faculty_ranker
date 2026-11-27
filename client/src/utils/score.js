// Colour a 0-5 rating so good and bad scores can be told apart at a glance.
export const clampRating = (v) => Math.min(Math.max(Number(v) || 0, 0), 5);

export function scoreClasses(value) {
  const v = clampRating(value);
  if (v === 0) return 'bg-score-none-bg text-score-none';
  if (v >= 4) return 'bg-score-good-bg text-score-good';
  if (v >= 3) return 'bg-score-mid-bg text-score-mid';
  return 'bg-score-low-bg text-score-low';
}

export function formatScore(value) {
  const v = clampRating(value);
  return v === 0 ? '—' : v.toFixed(1);
}
