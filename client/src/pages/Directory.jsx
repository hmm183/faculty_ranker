// src/pages/Directory.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFacultyPage } from '../services/facultyService';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';

const Directory = () => {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchAllFaculty = async () => {
      try {
        const data = await getFacultyPage(1, 2000, '');
        setFaculties(data.faculty || []);
      } catch (err) {
        console.error('Error fetching directory data:', err);
        setError('Failed to load faculty directory. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchAllFaculty();
  }, []);

  const filteredFaculties = faculties.filter((f) =>
    (f.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const grouped = filteredFaculties.reduce((acc, f) => {
    const firstLetter = (f.name || '').trim().charAt(0).toUpperCase();
    const letter = /^[A-Z]$/.test(firstLetter) ? firstLetter : '#';
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(f);
    return acc;
  }, {});

  const sortedLetters = Object.keys(grouped).sort((a, b) => {
    if (a === '#') return 1;
    if (b === '#') return -1;
    return a.localeCompare(b);
  });

  const lettersRange = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const scrollToSection = (id) => {
    const element = document.getElementById(`letter-${id}`);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Faculty', item: `${SITE_URL}/facultyList` },
      { '@type': 'ListItem', position: 2, name: 'Directory', item: `${SITE_URL}/directory` },
    ],
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Seo
        title="VIT-AP Faculty Directory - Browse All Professors | Faculty Ranker"
        description="Browse every VIT-AP professor in an A to Z list. Open a profile to see teaching, correction and attendance ratings from students."
        path="/directory"
        jsonLd={breadcrumbs}
      />

      <Navbar />

      <main className="mx-auto max-w-4xl px-5 pb-20 pt-10 sm:px-6">
        <header className="mb-10">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Faculty directory</h1>
          <p className="mt-3 text-base text-muted">
            Every verified VIT-AP faculty member, A to Z.
          </p>
        </header>

        {/* Filter input */}
        <div className="mb-6 flex max-w-md items-center rounded-card border border-line bg-card shadow-card transition-shadow focus-within:border-ink">
          <input
            type="text"
            placeholder="Filter by name"
            aria-label="Filter directory by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border-0 bg-transparent px-4 py-2.5 text-[15px] text-ink placeholder-subtle focus:ring-0 focus-visible:outline-none"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="px-3 text-xs font-medium text-muted transition-colors hover:text-ink">
              Clear
            </button>
          )}
        </div>

        {/* Letter jump nav */}
        <nav aria-label="Jump to letter" className="mb-10 flex flex-wrap gap-1">
          {lettersRange.map((letter) => {
            const hasGroup = grouped[letter] && grouped[letter].length > 0;
            return (
              <button
                key={letter}
                onClick={() => hasGroup && scrollToSection(letter)}
                disabled={!hasGroup}
                className={`h-8 w-8 rounded-md text-xs font-semibold transition-colors ${
                  hasGroup
                    ? 'border border-line bg-card text-ink hover:border-ink hover:bg-ink hover:text-paper'
                    : 'cursor-not-allowed text-stone-300'
                }`}
              >
                {letter}
              </button>
            );
          })}
          {grouped['#'] && grouped['#'].length > 0 && (
            <button
              onClick={() => scrollToSection('numeric')}
              className="h-8 rounded-md border border-line bg-card px-3 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              #
            </button>
          )}
        </nav>

        {loading ? (
          <p className="py-20 text-center text-muted">Loading directory…</p>
        ) : error ? (
          <div className="rounded-card border border-line bg-card p-10 text-center shadow-card">
            <p className="text-muted">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-md bg-terra px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terra-dark"
            >
              Retry
            </button>
          </div>
        ) : sortedLetters.length === 0 ? (
          <div className="rounded-card border border-line bg-card p-10 text-center text-muted shadow-card">
            No faculty members match "{searchTerm}".
          </div>
        ) : (
          <div className="space-y-10">
            {sortedLetters.map((letter) => (
              <section
                key={letter}
                id={`letter-${letter === '#' ? 'numeric' : letter}`}
                aria-labelledby={`heading-${letter === '#' ? 'numeric' : letter}`}
              >
                <h2
                  id={`heading-${letter === '#' ? 'numeric' : letter}`}
                  className="mb-4 flex items-baseline gap-3 border-b-2 border-ink pb-2"
                >
                  <span className="font-display text-2xl font-bold">{letter}</span>
                  <span className="text-sm text-muted">
                    {grouped[letter].length} {grouped[letter].length === 1 ? 'professor' : 'professors'}
                  </span>
                </h2>

                <ul className="grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
                  {grouped[letter].map((faculty) => (
                    <li key={faculty._id} className="border-b border-line/60">
                      <Link
                        to={`/faculty/${faculty._id}`}
                        className="block truncate py-2.5 text-sm transition-colors hover:text-terra"
                      >
                        {faculty.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {!loading && sortedLetters.length > 0 && (
          <div className="mt-14 text-center">
            <button onClick={scrollToTop} className="text-sm text-muted transition-colors hover:text-ink">
              ↑ Back to top
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Directory;
