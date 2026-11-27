// src/components/FacultyCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RATINGS = [
  { key: 'teaching_rating', label: 'Teaching' },
  { key: 'attendance_rating', label: 'Attendance' },
  { key: 'correction_rating', label: 'Correction' },
];

const normalize = (v) => Math.min(Math.max(v || 0, 0), 5);

const FacultyCard = ({ faculty }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-800 bg-gray-800/50 transition-colors hover:border-gray-600">
      <div className="aspect-[4/3] bg-gray-800">
        {faculty.image_url && !imageError ? (
          <img
            src={faculty.image_url}
            alt={faculty.name || 'Faculty'}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs text-gray-500">
            Photo not available yet
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-white">{faculty.name}</h3>
        <p className="mt-0.5 text-sm text-gray-400">
          {faculty.department || 'Department not specified'}
        </p>

        <dl className="mt-4 space-y-2">
          {RATINGS.map(({ key, label }) => {
            const value = normalize(faculty[key]);
            return (
              <div key={key} className="flex items-center gap-3 text-xs">
                <dt className="w-16 shrink-0 text-gray-400">{label}</dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-700">
                    <span
                      className="block h-full rounded-full bg-blue-500"
                      style={{ width: `${value * 20}%` }}
                    />
                  </span>
                  <span className="w-10 text-right tabular-nums text-gray-200">
                    {value.toFixed(1)}/5
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>

        {faculty.bio && (
          <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-gray-400">{faculty.bio}</p>
        )}

        <Link
          to={`/faculty/${faculty._id}`}
          className="mt-auto pt-4 text-sm font-medium text-blue-400 hover:text-blue-300"
          aria-label={`View profile of ${faculty.name}`}
        >
          View profile →
        </Link>
      </div>
    </article>
  );
};

export default FacultyCard;
