import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import {
  clampRating,
  scoreClasses,
  scoreBarClass,
  formatScore,
  computeOverallScore,
  getTotalRatingsCount,
  getInitials,
} from '../utils/score';

const CATEGORIES = [
  { key: 'teaching', label: 'Teaching', hint: 'Clarity, pacing, and classroom engagement' },
  { key: 'correction', label: 'Correction', hint: 'Fairness & leniency in CAT/FAT grading' },
  { key: 'attendance', label: 'Attendance', hint: 'Flexibility with attendance & leaves' },
];

const SCORE_WORDS = {
  1: 'Poor',
  2: 'Below average',
  3: 'Average',
  4: 'Good',
  5: 'Excellent',
};

export default function FacultyProfile() {
  const { id: facultyId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const API_URL = process.env.REACT_APP_API_URL_FACULTY ||
    (process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/api/faculty` : null) ||
    (process.env.REACT_APP_API_BASE ? `${process.env.REACT_APP_API_BASE}/faculty` : null) ||
    '/api/faculty';

  const [faculty, setFaculty] = useState(null);
  const [hasRated, setHasRated] = useState(null);
  const [imageError, setImageError] = useState(false);
  const [ratings, setRatings] = useState({
    teaching: 0,
    correction: 0,
    attendance: 0,
  });
  const [hovered, setHovered] = useState({
    teaching: 0,
    correction: 0,
    attendance: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStatus = async () => {
      if (!facultyId) {
        setError('Faculty ID not found.');
        return;
      }

      try {
        const { data: fac } = await axios.get(`${API_URL}/${facultyId}`);
        setFaculty(fac);
        setImageError(false);

        if (!isAuthenticated) {
          setHasRated(false);
        } else {
          const token = localStorage.getItem('token');
          const { data: chk } = await axios.get(`${API_URL}/hasRated/${facultyId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setHasRated(!!chk.hasRated);
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || 'Network error');
      }
    };

    fetchStatus();
  }, [facultyId, isAuthenticated, API_URL]);

  const handleStarClick = (cat, val) => {
    if (!isAuthenticated) return navigate('/login');
    if (hasRated || submitting) return;
    setValidationError('');
    setRatings((prev) => ({ ...prev, [cat]: val }));
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) return navigate('/login');
    if (hasRated || submitting) return;

    if (!ratings.teaching || !ratings.correction || !ratings.attendance) {
      setValidationError('Please select a rating (1–5 stars) for all three categories.');
      return;
    }

    setSubmitting(true);
    setValidationError('');
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/rate/${facultyId}`, ratings, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHasRated(true);
      setSubmitMessage('Your rating has been recorded. Thank you for helping fellow students.');
      const { data: fac } = await axios.get(`${API_URL}/${facultyId}`);
      setFaculty(fac);
    } catch (err) {
      console.error(err);
      setValidationError(err.response?.data?.error || 'Failed to submit rating');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (cat, label) => {
    const activeLevel = hovered[cat] || ratings[cat];
    return [1, 2, 3, 4, 5].map((i) => (
      <button
        key={i}
        type="button"
        onClick={() => handleStarClick(cat, i)}
        onMouseEnter={() => !hasRated && setHovered((prev) => ({ ...prev, [cat]: i }))}
        onMouseLeave={() => setHovered((prev) => ({ ...prev, [cat]: 0 }))}
        aria-label={`Rate ${label.toLowerCase()} ${i} out of 5`}
        aria-pressed={ratings[cat] >= i}
        className={`text-3xl leading-none transition-colors duration-100 ${
          activeLevel >= i ? 'text-[#D97706]' : 'text-[#D4CEC2]'
        } ${hasRated ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:scale-105'}`}
      >
        ★
      </button>
    ));
  };

  if (error) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <Seo
          title="Faculty not found - VIT-AP Faculty Ranker"
          description="This faculty profile could not be loaded."
          path={`/faculty/${facultyId}`}
          noindex
        />
        <Navbar />
        <main className="mx-auto max-w-xl px-5 py-24 text-center">
          <div className="rounded-card border border-line bg-card p-10 shadow-card">
            <p className="font-medium text-ink">{error}</p>
            <button
              onClick={() => navigate('/facultyList')}
              className="mt-6 rounded-md bg-obsidian px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terra"
            >
              Back to faculty list
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (faculty === null || hasRated === null) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <Seo
          title="Faculty profile - VIT-AP Faculty Ranker"
          description="Ratings and student feedback for VIT-AP faculty."
          path={`/faculty/${facultyId}`}
        />
        <Navbar />
        <main className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
          <div className="animate-pulse rounded-card border border-line bg-card p-8 shadow-card">
            <div className="flex gap-6">
              <div className="h-36 w-28 rounded-lg bg-[#E6E1D6]" />
              <div className="flex-1 space-y-3 pt-2">
                <div className="h-4 w-32 rounded bg-[#E6E1D6]" />
                <div className="h-7 w-64 rounded bg-[#E6E1D6]" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const {
    teaching_rating = 0,
    num_teaching_ratings = 0,
    correction_rating = 0,
    num_correction_ratings = 0,
    attendance_rating = 0,
    num_attendance_ratings = 0,
    name,
    department,
    image_url,
  } = faculty;

  const overall = computeOverallScore(faculty);
  const totalReviews = getTotalRatingsCount(faculty);
  const initials = getInitials(name);

  const summary = [
    { label: 'Teaching', value: teaching_rating, count: num_teaching_ratings },
    { label: 'Correction', value: correction_rating, count: num_correction_ratings },
    { label: 'Attendance', value: attendance_rating, count: num_attendance_ratings },
  ];

  const profileUrl = `${SITE_URL}/faculty/${facultyId}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${profileUrl}#person`,
      name,
      url: profileUrl,
      ...(image_url ? { image: image_url } : {}),
      jobTitle: 'Faculty',
      affiliation: { '@type': 'CollegeOrUniversity', name: 'VIT-AP University' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Faculty', item: `${SITE_URL}/facultyList` },
        { '@type': 'ListItem', position: 2, name, item: profileUrl },
      ],
    },
  ];

  const description =
    `Student ratings for ${name}${department ? ` (${department})` : ''} at VIT-AP: ` +
    `teaching ${(teaching_rating || 0).toFixed(1)}/5, ` +
    `correction ${(correction_rating || 0).toFixed(1)}/5, ` +
    `attendance ${(attendance_rating || 0).toFixed(1)}/5.`;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Seo
        title={`${name} - VIT-AP Faculty Ratings & Reviews | Faculty Ranker`}
        description={description}
        path={`/faculty/${facultyId}`}
        jsonLd={jsonLd}
      />

      <Navbar />

      <main className="mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-6">
        <Link
          to="/facultyList"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-ink"
        >
          <ChevronLeft className="h-4 w-4" />
          All faculty
        </Link>

        {/* Profile Identity Card */}
        <header className="mt-5 rounded-card border border-line bg-card p-6 shadow-card sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="h-36 w-28 shrink-0 overflow-hidden rounded-lg bg-[#E6E1D6] ring-1 ring-inset ring-black/15 sm:h-40 sm:w-32">
              {image_url && !imageError ? (
                <img
                  src={image_url}
                  alt={name}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-muted">
                  {initials}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-terra">
                  {department || 'VIT-AP Faculty'}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold tabular-nums ${scoreClasses(
                    overall
                  )}`}
                >
                  Overall {formatScore(overall)} / 5
                </span>
              </div>

              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {name}
              </h1>

              <p className="mt-2 text-sm text-muted">
                Based on <strong className="font-semibold text-ink">{totalReviews}</strong>{' '}
                student {totalReviews === 1 ? 'rating' : 'ratings'}
              </p>
            </div>
          </div>
        </header>

        {/* Breakdown Cards */}
        <section className="mt-8" aria-labelledby="ratings-heading">
          <h2 id="ratings-heading" className="font-display text-xl font-bold text-ink">
            What students say
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {summary.map(({ label, value, count }) => {
              const clamped = clampRating(value);
              const pct = (clamped / 5) * 100;
              return (
                <div key={label} className="rounded-card border border-line bg-card p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <dt className="text-xs font-bold uppercase tracking-wider text-muted">{label}</dt>
                    <dd
                      className={`rounded-md px-2 py-0.5 text-lg font-bold tabular-nums ${scoreClasses(
                        value
                      )}`}
                    >
                      {formatScore(value)}
                    </dd>
                  </div>
                  <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#E8E3D9]">
                    <div
                      className={`h-full rounded-full ${scoreBarClass(value)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <dd className="mt-2.5 text-xs font-medium text-subtle">
                    {count} {count === 1 ? 'rating' : 'ratings'}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Rate Form */}
        <section className="mt-8 rounded-card border border-line bg-card p-6 shadow-card sm:p-7" aria-labelledby="rate-heading">
          <h2 id="rate-heading" className="font-display text-xl font-bold text-ink">
            {hasRated ? 'You have rated this professor' : 'Rate this professor'}
          </h2>

          {!isAuthenticated && (
            <p className="mt-2 text-sm text-muted">
              <Link to="/login" className="font-semibold text-terra underline underline-offset-2 hover:text-terra-dark">
                Log in
              </Link>{' '}
              with your VIT-AP email to submit a rating.
            </p>
          )}

          {submitMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-score-good-ring bg-score-good-bg px-4 py-3 text-sm font-medium text-score-good">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{submitMessage}</span>
            </div>
          )}

          <div className="mt-6 divide-y divide-line-subtle border-y border-line-subtle">
            {CATEGORIES.map(({ key, label, hint }) => {
              const displayScore = hovered[key] || ratings[key];
              return (
                <div key={key} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="block text-sm font-bold text-ink">{label}</span>
                    <span className="block text-xs text-subtle">{hint}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">{renderStars(key, label)}</div>
                    <span className="w-24 text-right text-xs font-semibold text-muted">
                      {displayScore ? `${displayScore}/5 · ${SCORE_WORDS[displayScore]}` : 'Select stars'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {validationError && (
            <p className="mt-4 text-sm font-medium text-score-low" role="alert">
              {validationError}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={hasRated || submitting}
            className={`mt-6 w-full rounded-lg py-3 text-sm font-semibold transition-colors ${
              hasRated
                ? 'cursor-not-allowed border border-line bg-card-alt text-subtle'
                : submitting
                ? 'cursor-wait bg-terra-dark text-white opacity-80'
                : 'bg-terra text-white hover:bg-terra-dark'
            }`}
          >
            {hasRated ? 'Already rated' : submitting ? 'Submitting rating…' : 'Submit rating'}
          </button>
        </section>
      </main>
    </div>
  );
}
