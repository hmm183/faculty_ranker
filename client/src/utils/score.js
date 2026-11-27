// Scoring helpers: keep colors, bars, initials, and composite averages consistent across cards and profiles.

export const clampRating = (v) => Math.min(Math.max(Number(v) || 0, 0), 5);

export function scoreClasses(value) {
  const v = clampRating(value);
  if (v === 0) return 'bg-score-none-bg text-score-none border border-score-none-ring';
  if (v >= 4) return 'bg-score-good-bg text-score-good border border-score-good-ring';
  if (v >= 3) return 'bg-score-mid-bg text-score-mid border border-score-mid-ring';
  return 'bg-score-low-bg text-score-low border border-score-low-ring';
}

export function scoreBarClass(value) {
  const v = clampRating(value);
  if (v === 0) return 'bg-score-none-bar';
  if (v >= 4) return 'bg-score-good-bar';
  if (v >= 3) return 'bg-score-mid-bar';
  return 'bg-score-low-bar';
}

export function formatScore(value) {
  const v = clampRating(value);
  return v === 0 ? '—' : v.toFixed(1);
}

export function computeOverallScore(faculty) {
  if (!faculty) return 0;
  const vals = [
    clampRating(faculty.teaching_rating),
    clampRating(faculty.attendance_rating),
    clampRating(faculty.correction_rating),
  ].filter((v) => v > 0);
  if (vals.length === 0) return 0;
  return vals.reduce((sum, v) => sum + v, 0) / vals.length;
}

export function getTotalRatingsCount(faculty) {
  if (!faculty) return 0;
  return Math.max(
    Number(faculty.num_teaching_ratings) || 0,
    Number(faculty.num_attendance_ratings) || 0,
    Number(faculty.num_correction_ratings) || 0
  );
}

export function getInitials(name) {
  if (!name) return '?';
  const cleaned = name
    .replace(/^(dr\.?|prof\.?|mr\.?|ms\.?|mrs\.?)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
