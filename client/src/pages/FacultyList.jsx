// src/pages/FacultyList.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import FacultyCard from '../components/FacultyCard';
import Navbar from '../components/Navbar';
import Seo from '../components/Seo';
import { getFacultyPage } from '../services/facultyService';

const pageButton =
  'rounded-md border border-line bg-card px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line';

const FacultyList = () => {
  const [faculties, setFaculties] = useState([]);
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
  const facultiesPerPage = 20;

  useEffect(() => {
    const fetchFaculties = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getFacultyPage(currentPage, facultiesPerPage, debouncedSearchTerm);
        setFaculties(data.faculty);
        setTotalPages(data.totalPages);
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
        // Suggestions are optional
      } finally {
        setSuggestionLoading(false);
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => { setCurrentPage(1); }, [debouncedSearchTerm]);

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
        {/* Page heading */}
        <header className="mb-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Find your professor
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Honest student ratings on teaching, paper correction, and attendance — so you know before you pick a slot.
          </p>
        </header>

        {/* Search + Add */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-start" ref={searchContainerRef}>
          <div className="relative flex-1">
            <div className="flex items-center rounded-card border border-line bg-card shadow-card transition-shadow focus-within:border-ink focus-within:shadow-card-hover">
              <Search className="ml-3.5 h-4 w-4 shrink-0 text-subtle" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search by professor name"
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
                  className="px-3 text-xs font-medium text-muted transition-colors hover:text-ink"
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
              <button
                onClick={handleSearch}
                disabled={loading}
                className="mr-1.5 rounded-md bg-terra px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-terra-dark disabled:opacity-50"
              >
                Search
              </button>
            </div>

            {/* Suggestions dropdown */}
            {suggestionLoading && searchTerm.trim() && (
              <div className="absolute left-0 top-full z-20 mt-1 w-full rounded-card border border-line bg-card px-4 py-3 text-sm text-muted shadow-lg">
                Searching…
              </div>
            )}

            {showSuggestions && !suggestionLoading && (
              <ul
                className="absolute left-0 top-full z-20 mt-1 max-h-80 w-full overflow-auto rounded-card border border-line bg-card shadow-lg"
                role="listbox"
              >
                {searchSuggestions.length ? (
                  searchSuggestions.map((f) => (
                    <li key={f._id} role="option" aria-selected="false" className="border-b border-line/60 last:border-b-0">
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-paper"
                        onClick={() => handleSuggestionClick(f.name)}
                      >
                        {f.image_url ? (
                          <img
                            src={f.image_url}
                            alt=""
                            className="h-10 w-10 rounded-full border border-line object-cover object-top"
                          />
                        ) : (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-subtle" aria-hidden="true">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                          </span>
                        )}
                        <span>
                          <span className="block text-sm font-semibold text-ink">{f.name}</span>
                          <span className="block text-[13px] text-muted">{f.department || 'Department not listed'}</span>
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-3 text-sm text-muted">No faculty found</li>
                )}
              </ul>
            )}
          </div>

          <Link
            to="/add-faculty"
            className="flex items-center justify-center gap-2 rounded-card border border-line bg-card px-5 py-3 text-sm font-semibold text-ink shadow-card transition-all hover:border-ink hover:shadow-card-hover"
          >
            <Plus className="h-4 w-4" />
            Add a professor
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-busy="true"
            aria-label="Loading faculty"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="animate-pulse rounded-card border border-line bg-card">
                <div className="aspect-[4/5] bg-stone-100 rounded-t-card" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-3/4 rounded bg-stone-100" />
                  <div className="h-3 w-1/2 rounded bg-stone-100" />
                  <div className="h-px bg-line mt-2" />
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="h-6 rounded bg-stone-100" />
                    <div className="h-6 rounded bg-stone-100" />
                    <div className="h-6 rounded bg-stone-100" />
                  </div>
                </div>
              </div>
            ))}
          </div>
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
        ) : faculties.length === 0 ? (
          <div className="rounded-card border border-line bg-card p-10 text-center text-muted shadow-card">
            No faculty matched your search.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {faculties.map((f) => (
              <FacultyCard key={f._id} faculty={f} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-12 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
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
                className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                  pageNum === currentPage
                    ? 'border-ink bg-ink text-paper'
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
        )}
      </main>
    </div>
  );
};

export default FacultyList;
