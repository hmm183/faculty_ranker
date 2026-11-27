// src/components/FacultyCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { scoreClasses, formatScore } from '../utils/score';

const RATINGS = [
  { key: 'teaching_rating', label: 'Teaching' },
  { key: 'attendance_rating', label: 'Attendance' },
  { key: 'correction_rating', label: 'Correction' },
];

const FacultyCard = ({ faculty }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-card shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      {/* Fixed 4:5 portrait frame — photos crop naturally, never stretch */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        {faculty.image_url && !imageError ? (
          <img
            src={faculty.image_url}
            alt={faculty.name || 'Faculty'}
            loading="lazy"
            onError={() => setImageError(true)}
            onLoad={() => setImageLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
            <div className="text-subtle">
              <svg className="mx-auto mb-2 h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
              <span className="text-xs">No photo</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* Name as full-card link */}
        <h3 className="font-display text-[17px] font-semibold leading-snug text-ink">
          <Link
            to={`/faculty/${faculty._id}`}
            className="after:absolute after:inset-0 group-hover:underline decoration-terra/40 underline-offset-2"
          >
            {faculty.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-[13px] text-muted">
          {faculty.department || 'Department not listed'}
        </p>

        {/* Ratings row */}
        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-3 mt-3">
          {RATINGS.map(({ key, label }) => (
            <div key={key} className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                {label}
              </dt>
              <dd
                className={`mt-1.5 inline-block min-w-[2.25rem] rounded-md px-1.5 py-0.5 text-sm font-bold tabular-nums ${scoreClasses(
                  faculty[key]
                )}`}
              >
                {formatScore(faculty[key])}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
};

export default FacultyCard;
