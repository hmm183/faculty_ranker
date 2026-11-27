// src/pages/FacultyList.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import FacultyCard from '../components/FacultyCard';
import Navbar from '../components/Navbar';
import Seo from '../components/Seo';
import { getFacultyPage } from '../services/facultyService';
import { computeOverallScore, formatScore, getInitials, scoreClasses } from '../utils/score';

const pageButton =
  'rounded-md border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line';

const FacultyList = () => {
  const [faculties, setFaculties] = useState([]);
  const [totalFaculty, setTotalFaculty] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const searchInputRef = useRef(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const searchContainerRef = useRef(null);
  const facultiesPerPage = 21;

  useEffect(() => {
    const fetchFaculties = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getFacultyPage(currentPage, facultiesPerPage, debouncedSearchTerm);
        setFaculties(data.faculty || []);
        setTotalPages(data.totalPages || 1);
        setTotalFaculty(typeof data.totalFaculty === 'number' ? data.totalFaculty : null);
      } catch {
        setError('Failed to load faculty data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchFaculties();
  }, [currentPage, debouncedSearchTerm]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    setSuggestionLoading(true);
    const handler = setTimeout(async () => {
      try {
        const data = await getFacultyPage(1, 5, searchTerm);
        setSearchSuggestions(data.faculty || []);
        setShowSuggestions(true);
      } catch {
        // Suggestions are optional; main list handles errors.
      } finally {
        setSuggestionLoading(false);
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const handleClearSearch = () => {
    setSearchTerm('');
    setShowSuggestions(false);
    searchInputRef.current?.focus();
  };

  const handleSuggestionClick = (name) => {
    setSearchTerm(name);
    setShowSuggestions(false);
    setCurrentPage(1);
  };

  const handleSearch = () => {
    setShowSuggestions(false);
    setCurrentPage(1);
    searchInputRef.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || (n >= currentPage - 2 && n <= currentPage + 2)
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Seo
        title="VIT-AP Faculty Ranker - Find & Rate Best VIT AP Professors"
        description="Search VIT-AP professors, compare teaching, correction and attendance ratings from students, and add your own rating. Free faculty directory for VIT-AP University."
        path="/facultyList"
      />

      <Navbar />

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-6">
        {/* Editorial Masthead */}
        <header className="mb-8 border-b border-line pb-7">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terra">
                VIT-AP University · Course Selection Guide
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Find your professor
              </h1>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-muted">
                Student-sourced ratings on teaching clarity, paper correction, and attendance strictness — built for FFCS slot selection.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              {totalFaculty !== null && (
                <span className="rounded-md border border-line bg-card px-3 py-1.5 font-semibold text-ink shadow-sm tabular-nums">
                  {totalFaculty} {debouncedSearchTerm ? 'matching' : 'verified faculty'}
                </span>
              )}
              <div
                className="flex items-center gap-3 rounded-md border border-line bg-card px-3 py-1.5 text-muted shadow-sm"
                aria-label="Rating color scale"
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-score-good-bar" />
                  4.0+ Strong
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-score-mid-bar" />
                  3.0+ Fair
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-score-low-bar" />
                  &lt;3.0 Tough
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Search & Actions */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start" ref={searchContainerRef}>
          <div className="relative flex-1">
            <div className="flex items-center rounded-lg border border-[#B8B1A3] bg-card shadow-card transition-all focus-within:border-ink focus-within:ring-1 focus-within:ring-ink">
              <Search className="ml-4 h-4 w-4 shrink-0 text-muted" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search by professor name…"
                aria-label="Search faculty by name"
                className="w-full border-0 bg-transparent px-3 py-3 text-[15px] text-ink placeholder-subtle focus:ring-0 focus-visible:outline-none"
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => searchSuggestions.length > 0 && setShowSuggestions(true)}
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="mr-1 rounded p-1.5 text-muted transition-colors hover:bg-paper hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={handleSearch}
                disabled={loading}
                className="m-1.5 rounded-md bg-terra px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-terra-dark disabled:opacity-50"
              >
                Search
              </button>
            </div>

            {suggestionLoading && searchTerm.trim() && (
              <div className="absolute left-0 top-full z-20 mt-1.5 w-full rounded-lg border border-line bg-card px-4 py-3 text-sm text-muted shadow-lg">
                Searching…
              </div>
            )}

            {showSuggestions && !suggestionLoading && (
              <ul
                className="absolute left-0 top-full z-20 mt-1.5 max-h-80 w-full overflow-auto rounded-lg border border-line bg-card shadow-lg"
                role="listbox"
              >
                {searchSuggestions.length ? (
                  searchSuggestions.map((f) => {
                    const avg = computeOverallScore(f);
                    return (
                      <li
                        key={f._id}
                        role="option"
                        aria-selected="false"
                        className="border-b border-line-subtle last:border-b-0"
                      >
                        <button
                          type="button"
                          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-card-alt"
                          onClick={() => handleSuggestionClick(f.name)}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            {f.image_url ? (
                              <img
                                src={f.image_url}
                                alt=""
                                className="h-10 w-8 shrink-0 rounded object-cover object-top ring-1 ring-black/15"
                              />
                            ) : (
                              <span
                                className="flex h-10 w-8 shrink-0 items-center justify-center rounded bg-[#E6E1D6] font-display text-xs font-bold text-muted"
                                aria-hidden="true"
                              >
                                {getInitials(f.name)}
                              </span>
                            )}
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold text-ink">{f.name}</span>
                              {f.department && (
                                <span className="block truncate text-xs text-muted">{f.department}</span>
                              )}
                            </span>
                          </span>
                          <span
                            className={`shrink-0 rounded px-2 py-0.5 text-xs font-bold tabular-nums ${scoreClasses(
                              avg
                            )}`}
                          >
                            {formatScore(avg)}
                          </span>
                        </button>
                      </li>
                    );
                  })
                ) : (
                  <li className="px-4 py-3 text-sm text-muted">No faculty found</li>
                )}
              </ul>
            )}
          </div>

          <Link
            to="/add-faculty"
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-ink bg-card px-5 py-3 text-sm font-semibold text-ink shadow-card transition-colors hover:bg-obsidian hover:text-white"
          >
            <Plus className="h-4 w-4" />
            Add professor
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading faculty"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="animate-pulse overflow-hidden rounded-card border border-line bg-card shadow-card">
                <div className="flex items-start gap-4 p-5 pb-4">
                  <div className="h-24 w-20 shrink-0 rounded-lg bg-[#E6E1D6]" />
                  <div className="flex-1 space-y-2.5 pt-1">
                    <div className="h-3 w-24 rounded bg-[#E6E1D6]" />
                    <div className="h-5 w-4/5 rounded bg-[#E6E1D6]" />
                    <div className="h-4 w-3/5 rounded bg-[#E6E1D6]" />
                  </div>
                </div>
                <div className="space-y-3 border-t border-line-subtle px-5 py-4">
                  <div className="h-2.5 w-full rounded bg-[#EDE9E0]" />
                  <div className="h-2.5 w-full rounded bg-[#EDE9E0]" />
                  <div className="h-2.5 w-full rounded bg-[#EDE9E0]" />
                </div>
                <div className="h-9 border-t border-line-subtle bg-card-alt" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-card border border-line bg-card p-10 text-center shadow-card">
            <p className="text-base font-medium text-ink">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-md bg-terra px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terra-dark"
            >
              Retry
            </button>
          </div>
        ) : faculties.length === 0 ? (
          <div className="rounded-card border border-line bg-card p-12 text-center shadow-card">
            <p className="font-display text-lg font-semibold text-ink">No professors matched "{debouncedSearchTerm}"</p>
            <p className="mt-1.5 text-sm text-muted">Try another spelling, or add them if they aren't listed yet.</p>
            {debouncedSearchTerm && (
              <button
                onClick={handleClearSearch}
                className="mt-5 rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-obsidian hover:text-white"
              >
                Reset search
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {faculties.map((f) => (
              <FacultyCard key={f._id} faculty={f} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 sm:flex-row">
            <p className="text-xs font-medium text-muted">
              Page <span className="font-bold text-ink">{currentPage}</span> of{' '}
              <span className="font-bold text-ink">{totalPages}</span>
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)} className={pageButton}>
                First
              </button>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className={pageButton}
              >
                Prev
              </button>

              {pageNumbers.map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  aria-current={pageNum === currentPage ? 'page' : undefined}
                  className={`rounded-md border px-3.5 py-1.5 text-sm font-semibold tabular-nums transition-colors ${
                    pageNum === currentPage
                      ? 'border-obsidian bg-obsidian text-white'
                      : 'border-line bg-card text-ink hover:border-ink'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className={pageButton}
              >
                Next
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                className={pageButton}
              >
                Last
              </button>
            </nav>
          </div>
        )}
      </main>
    </div>
  );
};

export default FacultyList;
