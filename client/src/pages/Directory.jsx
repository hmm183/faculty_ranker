// src/pages/Directory.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { getFacultyPage } from '../services/facultyService';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';
import {
  computeOverallScore,
  formatScore,
  scoreClasses,
  splitFacultyTitle,
  stripFacultyTitle,
} from '../utils/score';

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

  const filteredFaculties = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return faculties;
    return faculties.filter((f) => {
      const full = (f.name || '').toLowerCase();
      const stripped = stripFacultyTitle(f.name).toLowerCase();
      return full.includes(q) || stripped.includes(q);
    });
  }, [faculties, searchTerm]);

  const { grouped, sortedLetters } = useMemo(() => {
    const groups = filteredFaculties.reduce((acc, f) => {
      const sortName = stripFacultyTitle(f.name);
      const firstLetter = sortName.charAt(0).toUpperCase();
      const letter = /^[A-Z]$/.test(firstLetter) ? firstLetter : '#';
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(f);
      return acc;
    }, {});

    Object.keys(groups).forEach((letter) => {
      groups[letter].sort((a, b) =>
        stripFacultyTitle(a.name).localeCompare(stripFacultyTitle(b.name), undefined, {
          sensitivity: 'base',
        })
      );
    });

    const letters = Object.keys(groups).sort((a, b) => {
      if (a === '#') return 1;
      if (b === '#') return -1;
      return a.localeCompare(b);
    });

    return { grouped: groups, sortedLetters: letters };
  }, [filteredFaculties]);

  const lettersRange = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const scrollToSection = (id) => {
    const element = document.getElementById(`letter-${id}`);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 84;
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

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-6">
        <header className="mb-8 border-b border-line pb-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terra">
            Alphabetical Index
          </p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Faculty directory
            </h1>
            {!loading && !error && (
              <span className="rounded-md border border-line bg-card px-3 py-1 text-xs font-semibold text-ink shadow-sm tabular-nums">
                {filteredFaculties.length} {filteredFaculties.length === 1 ? 'professor' : 'professors'}
              </span>
            )}
          </div>
          <p className="mt-2.5 text-base text-muted">
            Sorted A to Z by first name (titles like Dr., Prof., Mr., Ms. are ignored when alphabetizing).
          </p>
        </header>

        {/* Filter input */}
        <div className="mb-6 flex max-w-md items-center rounded-lg border border-[#B8B1A3] bg-card shadow-card transition-all focus-within:border-ink focus-within:ring-1 focus-within:ring-ink">
          <Search className="ml-3.5 h-4 w-4 shrink-0 text-muted" />
          <input
            type="text"
            placeholder="Filter by name…"
            aria-label="Filter directory by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border-0 bg-transparent px-3 py-2.5 text-[15px] text-ink placeholder-subtle focus:ring-0 focus-visible:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="mr-1.5 rounded p-1 text-muted transition-colors hover:bg-paper hover:text-ink"
              aria-label="Clear filter"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Letter jump nav */}
        <nav aria-label="Jump to letter" className="mb-10 flex flex-wrap gap-1.5">
          {lettersRange.map((letter) => {
            const hasGroup = grouped[letter] && grouped[letter].length > 0;
            return (
              <button
                key={letter}
                onClick={() => hasGroup && scrollToSection(letter)}
                disabled={!hasGroup}
                className={`h-8 w-8 rounded-md text-xs font-bold transition-colors ${
                  hasGroup
                    ? 'border border-line bg-card text-ink shadow-sm hover:border-obsidian hover:bg-obsidian hover:text-white'
                    : 'cursor-not-allowed bg-card-alt text-[#C2BCB0]'
                }`}
              >
                {letter}
              </button>
            );
          })}
          {grouped['#'] && grouped['#'].length > 0 && (
            <button
              onClick={() => scrollToSection('numeric')}
              className="h-8 rounded-md border border-line bg-card px-3 text-xs font-bold text-ink shadow-sm transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white"
            >
              #
            </button>
          )}
        </nav>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-card border border-line bg-card" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-card border border-line bg-card p-10 text-center shadow-card">
            <p className="text-ink">{error}</p>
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
          <div className="space-y-6">
            {sortedLetters.map((letter) => (
              <section
                key={letter}
                id={`letter-${letter === '#' ? 'numeric' : letter}`}
                aria-labelledby={`heading-${letter === '#' ? 'numeric' : letter}`}
                className="overflow-hidden rounded-card border border-line bg-card shadow-card"
              >
                <h2
                  id={`heading-${letter === '#' ? 'numeric' : letter}`}
                  className="flex items-baseline justify-between border-b border-line bg-card-alt px-5 py-3"
                >
                  <span className="font-display text-xl font-bold text-ink">{letter}</span>
                  <span className="text-xs font-semibold text-subtle">
                    {grouped[letter].length} {grouped[letter].length === 1 ? 'professor' : 'professors'}
                  </span>
                </h2>

                <ul className="grid divide-y divide-line-subtle sm:grid-cols-2 lg:grid-cols-3 sm:divide-y-0">
                  {grouped[letter].map((faculty) => {
                    const avg = computeOverallScore(faculty);
                    const { title, rest } = splitFacultyTitle(faculty.name);
                    return (
                      <li key={faculty._id} className="border-b border-line-subtle">
                        <Link
                          to={`/faculty/${faculty._id}`}
                          className="group flex items-center justify-between gap-3 px-5 py-3 text-sm transition-colors hover:bg-card-alt"
                        >
                          <span className="truncate font-semibold text-ink transition-colors group-hover:text-terra">
                            {title && <span className="font-normal text-subtle">{title} </span>}
                            {rest}
                          </span>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${scoreClasses(
                              avg
                            )}`}
                          >
                            {formatScore(avg)}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}

        {!loading && sortedLetters.length > 0 && (
          <div className="mt-12 text-center">
            <button
              onClick={scrollToTop}
              className="rounded-md border border-line bg-card px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-colors hover:border-ink"
            >
              ↑ Back to top
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Directory;
