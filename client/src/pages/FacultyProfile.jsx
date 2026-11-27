import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';
import { useAuth } from '../context/AuthContext';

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
        className={`text-3xl leading-none transition-colors ${
          ratings[cat] >= i ? 'text-amber-400' : 'text-gray-600'
        } ${hasRated ? 'cursor-not-allowed' : 'hover:text-amber-300'}`}
      >
        ★
      </button>
    ));

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Seo
          title="Faculty not found - VIT-AP Faculty Ranker"
          description="This faculty profile could not be loaded."
          path={`/faculty/${facultyId}`}
          noindex
        />
        <Navbar />
        <main className="mx-auto max-w-xl px-4 py-20 text-center">
          <p className="text-gray-300">{error}</p>
          <button
            onClick={() => navigate('/facultyList')}
            className="mt-6 rounded-md border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:bg-gray-800"
          >
            Back to faculty list
          </button>
        </main>
      </div>
    );
  }

  if (faculty === null || hasRated === null) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Seo
          title="Faculty profile - VIT-AP Faculty Ranker"
          description="Ratings and student feedback for VIT-AP faculty."
          path={`/faculty/${facultyId}`}
        />
        <Navbar />
        <main className="flex items-center justify-center gap-3 py-24 text-gray-400">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-600 border-t-blue-500" />
          Loading profile...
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
    <div className="min-h-screen bg-gray-900 text-white">
      <Seo
        title={`${name} - VIT-AP Faculty Ratings & Reviews | Faculty Ranker`}
        description={description}
        path={`/faculty/${facultyId}`}
        jsonLd={jsonLd}
      />

      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <Link to="/facultyList" className="text-sm text-gray-400 hover:text-white">
          ← All faculty
        </Link>

        <header className="mt-6 flex items-center gap-5">
          {image_url ? (
            <img
              src={image_url}
              alt={name}
              width="96"
              height="96"
              className="h-24 w-24 rounded-lg border border-gray-700 object-cover object-top"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-gray-700 bg-gray-800 px-2 text-center text-xs text-gray-500">
              Photo not available yet
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{name}</h1>
            {department && <p className="mt-1 text-gray-400">{department}</p>}
          </div>
        </header>

        <section className="mt-8" aria-labelledby="ratings-heading">
          <h2 id="ratings-heading" className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
            Student ratings
          </h2>
          <dl className="grid gap-3 sm:grid-cols-3">
            {summary.map(({ label, value, count }) => (
              <div key={label} className="rounded-lg border border-gray-800 bg-gray-800/50 p-4">
                <dt className="text-sm text-gray-400">{label}</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">
                  {(value || 0).toFixed(2)}
                  <span className="text-base font-normal text-gray-500"> / 5</span>
                </dd>
                <dd className="mt-0.5 text-xs text-gray-500">
                  {count} {count === 1 ? 'rating' : 'ratings'}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8 rounded-lg border border-gray-800 bg-gray-800/50 p-5" aria-labelledby="rate-heading">
          <h2 id="rate-heading" className="text-lg font-semibold">
            {hasRated ? 'You have rated this professor' : 'Rate this professor'}
          </h2>
          {!isAuthenticated && (
            <p className="mt-1 text-sm text-gray-400">
              <Link to="/login" className="text-blue-400 hover:text-blue-300">Log in</Link> with your
              VIT-AP email to submit a rating.
            </p>
          )}

          <div className="mt-5 space-y-4">
            {CATEGORIES.map(({ key, label }) => (
              <div key={key} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="w-24 text-gray-200">{label}</span>
                <div className="flex gap-1">{renderStars(key, label)}</div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={hasRated}
            className={`mt-6 w-full rounded-md py-2.5 text-sm font-semibold transition-colors ${
              hasRated
                ? 'cursor-not-allowed bg-gray-700 text-gray-400'
                : 'bg-blue-600 text-white hover:bg-blue-500'
            }`}
          >
            {hasRated ? 'Already rated' : 'Submit rating'}
          </button>
        </section>
      </main>
    </div>
  );
}
