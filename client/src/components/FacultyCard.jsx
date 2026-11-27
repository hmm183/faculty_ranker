// src/components/FacultyCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  clampRating,
  scoreClasses,
  scoreBarClass,
  formatScore,
  computeOverallScore,
  getTotalRatingsCount,
  getInitials,
} from '../utils/score';

const RATINGS = [
  { key: 'teaching_rating', label: 'Teaching' },
  { key: 'attendance_rating', label: 'Attendance' },
  { key: 'correction_rating', label: 'Correction' },
];

const FacultyCard = ({ faculty }) => {
  const [imageError, setImageError] = useState(false);

  const overall = computeOverallScore(faculty);
  const totalRatings = getTotalRatingsCount(faculty);
  const initials = getInitials(faculty.name);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-card-hover">
      {/* Top dossier header: proportioned 5:6 framed portrait beside name & overall score */}
      <div className="flex items-start gap-4 p-5 pb-4">
        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#E6E1D6] ring-1 ring-inset ring-black/15">
          {faculty.image_url && !imageError ? (
            <img
              src={faculty.image_url}
              alt={faculty.name || 'Faculty'}
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center font-display text-lg font-bold tracking-wide text-muted"
              aria-hidden="true"
            >
              {initials}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">
              {faculty.department || (totalRatings > 0 ? `${totalRatings} ${totalRatings === 1 ? 'review' : 'reviews'}` : 'VIT-AP Faculty')}
            </p>
            <span
              className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-bold tabular-nums ${scoreClasses(
                overall
              )}`}
              title="Overall average"
            >
              {formatScore(overall)}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-[18px] font-bold leading-snug text-ink transition-colors group-hover:text-terra line-clamp-2">
            <Link
              to={`/faculty/${faculty._id}`}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              {faculty.name}
            </Link>
          </h3>

          {faculty.department && (
            <p className="mt-1 text-xs text-subtle">
              {totalRatings > 0 ? `${totalRatings} ${totalRatings === 1 ? 'review' : 'reviews'}` : 'No reviews yet'}
            </p>
          )}
        </div>
      </div>

      {/* Category score bars */}
      <dl className="mt-auto space-y-2.5 border-t border-line-subtle px-5 py-4">
        {RATINGS.map(({ key, label }) => {
          const val = clampRating(faculty[key]);
          const pct = (val / 5) * 100;
          return (
            <div key={key} className="flex items-center gap-3">
              <dt className="w-[76px] shrink-0 text-[11px] font-semibold uppercase tracking-wider text-muted">
                {label}
              </dt>
              <dd className="flex flex-1 items-center gap-2.5">
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#E8E3D9]">
                  <span
                    className={`block h-full rounded-full ${scoreBarClass(val)}`}
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="w-7 text-right text-xs font-bold tabular-nums text-ink">
                  {formatScore(val)}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>

      {/* Subtle tactile footer strip */}
      <div className="flex items-center justify-between border-t border-line-subtle bg-card-alt px-5 py-2.5 text-xs">
        <span className="font-medium text-subtle">
          {totalRatings > 0 ? 'Student verified' : 'Be the first to rate'}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-muted transition-colors group-hover:text-terra">
          Rate &amp; view
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
};

export default FacultyCard;
