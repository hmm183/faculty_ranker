import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import { scoreClasses, formatScore } from '../utils/score';

const CATEGORIES = [
  { key: 'teaching', label: 'Teaching' },
  { key: 'correction', label: 'Correction' },
  { key: 'attendance', label: 'Attendance' },
];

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
  const [ratings, setRatings] = useState({
    teaching: 0,
    correction: 0,
    attendance: 0,
  });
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
    if (hasRated) return;
    setRatings((prev) => ({ ...prev, [cat]: val }));
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) return navigate('/login');
    if (hasRated) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/rate/${facultyId}`, ratings, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHasRated(true);
      const { data: fac } = await axios.get(`${API_URL}/${facultyId}`);
      setFaculty(fac);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to submit rating');
    }
  };

  const renderStars = (cat, label) =>
    [1, 2, 3, 4, 5].map((i) => (
      <button
        key={i}
        type="button"
        onClick={() => handleStarClick(cat, i)}
        aria-label={`Rate ${label.toLowerCase()} ${i} out of 5`}
        aria-pressed={ratings[cat] >= i}
        className={`text-3xl leading-none transition-colors duration-150 ${
          ratings[cat] >= i ? 'text-amber-500' : 'text-stone-300'
        } ${hasRated ? 'cursor-not-allowed' : 'hover:text-amber-400'}`}
      >
        ★
      </button>
    ));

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
          <p className="text-muted">{error}</p>
          <button
            onClick={() => navigate('/facultyList')}
            className="mt-6 rounded-md border border-ink px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            Back to faculty list
          </button>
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
        <main className="py-28 text-center text-muted">Loading profile…</main>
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
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          All faculty
        </Link>

        {/* Profile header */}
        <header className="mt-6 flex items-start gap-5 border-b border-line pb-7">
          {image_url ? (
            <img
              src={image_url}
              alt={name}
              width="112"
              height="112"
              className="h-28 w-28 shrink-0 rounded-card border border-line object-cover object-top shadow-card"
            />
          ) : (
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-card border border-line bg-stone-50 text-subtle">
              <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </div>
          )}
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">{name}</h1>
            <p className="mt-1.5 text-lg text-muted">{department || 'Department not listed'}</p>
          </div>
        </header>

        {/* Ratings summary */}
        <section className="mt-9" aria-labelledby="ratings-heading">
          <h2 id="ratings-heading" className="font-display text-xl font-bold">
            What students say
          </h2>
          <dl className="mt-5 grid grid-cols-3 gap-3">
            {summary.map(({ label, value, count }) => (
              <div key={label} className="rounded-card border border-line bg-card p-5 shadow-card text-center">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                <dd
                  className={`mt-3 inline-block min-w-[3.5rem] rounded-md px-2.5 py-1.5 text-2xl font-bold tabular-nums ${scoreClasses(
                    value
                  )}`}
                >
                  {formatScore(value)}
                </dd>
                <dd className="mt-2 text-xs text-muted">
                  {count} {count === 1 ? 'rating' : 'ratings'}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Rate form */}
        <section className="mt-10 rounded-card border border-line bg-card p-6 shadow-card" aria-labelledby="rate-heading">
          <h2 id="rate-heading" className="font-display text-xl font-bold">
            {hasRated ? 'You have rated this professor' : 'Rate this professor'}
          </h2>
          {!isAuthenticated && (
            <p className="mt-2 text-muted">
              <Link to="/login" className="font-semibold text-terra underline underline-offset-2">Log in</Link>{' '}
              with your VIT-AP email to submit a rating.
            </p>
          )}

          <div className="mt-6 space-y-4">
            {CATEGORIES.map(({ key, label }) => (
              <div key={key} className="flex flex-wrap items-center gap-x-5">
                <span className="w-28 text-sm font-semibold text-ink">{label}</span>
                <div className="flex gap-0.5">{renderStars(key, label)}</div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={hasRated}
            className={`mt-7 w-full rounded-md py-3 text-sm font-semibold transition-colors ${
              hasRated
                ? 'cursor-not-allowed bg-stone-100 text-stone-400'
                : 'bg-terra text-white hover:bg-terra-dark'
            }`}
          >
            {hasRated ? 'Already rated' : 'Submit rating'}
          </button>
        </section>
      </main>
    </div>
  );
}
