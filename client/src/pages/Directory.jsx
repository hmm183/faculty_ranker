// src/pages/Directory.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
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
        // Fetch up to 2000 faculty to list all of them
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

  // Group by first letter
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
      const offset = 80; // account for the sticky navbar
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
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
    <div className="min-h-screen bg-gray-900 text-white">
      <Seo
        title="VIT-AP Faculty Directory - Browse All Professors | Faculty Ranker"
        description="Browse every VIT-AP professor in an A to Z list. Open a profile to see teaching, correction and attendance ratings from students."
        path="/directory"
        jsonLd={breadcrumbs}
      />

      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Faculty directory</h1>
          <p className="mt-3 max-w-2xl text-gray-400">
            Every verified VIT-AP faculty member, sorted alphabetically by name.
          </p>
        </header>

        <div className="relative mb-6 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Filter by name"
            aria-label="Filter directory by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-gray-700 bg-gray-800 py-2.5 pl-9 pr-16 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:ring-0"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        <nav aria-label="Jump to letter" className="mb-10 flex flex-wrap gap-1.5">
          {lettersRange.map((letter) => {
            const hasGroup = grouped[letter] && grouped[letter].length > 0;
            return (
              <button
                key={letter}
                onClick={() => hasGroup && scrollToSection(letter)}
                disabled={!hasGroup}
                className={`h-9 w-9 rounded-md border text-sm font-medium transition-colors ${
                  hasGroup
                    ? 'border-gray-700 text-gray-200 hover:bg-gray-800'
                    : 'cursor-not-allowed border-gray-800 text-gray-700'
                }`}
              >
                {letter}
              </button>
            );
          })}
          {grouped['#'] && grouped['#'].length > 0 && (
            <button
              onClick={() => scrollToSection('numeric')}
              className="h-9 rounded-md border border-gray-700 px-3 text-sm font-medium text-gray-200 hover:bg-gray-800"
            >
              #
            </button>
          )}
        </nav>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-600 border-t-blue-500" />
            Loading directory...
          </div>
        ) : error ? (
          <div className="rounded-lg border border-gray-800 bg-gray-800/40 p-8 text-center">
            <p className="text-gray-300">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
            >
              Retry
            </button>
          </div>
        ) : sortedLetters.length === 0 ? (
          <div className="rounded-lg border border-gray-800 bg-gray-800/40 p-8 text-center text-gray-400">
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
                  className="mb-4 flex items-baseline gap-3 border-b border-gray-800 pb-2"
                >
                  <span className="text-2xl font-bold text-white">{letter}</span>
                  <span className="text-sm text-gray-500">
                    {grouped[letter].length} {grouped[letter].length === 1 ? 'professor' : 'professors'}
                  </span>
                </h2>

                <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 md:grid-cols-3">
                  {grouped[letter].map((faculty) => (
                    <li key={faculty._id}>
                      <Link
                        to={`/faculty/${faculty._id}`}
                        className="block truncate py-1.5 text-gray-300 hover:text-blue-400"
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
          <div className="mt-12 text-center">
            <button
              onClick={scrollToTop}
              className="rounded-md border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
            >
              Back to top
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Directory;
