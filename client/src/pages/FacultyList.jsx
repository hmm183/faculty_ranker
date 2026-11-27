// src/pages/FacultyList.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import FacultyCard from '../components/FacultyCard';
import Navbar from '../components/Navbar';
import Seo from '../components/Seo';
import { getFacultyPage } from '../services/facultyService';

const pageButton =
  'rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-300 transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent';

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
        // Suggestions are optional; the main list reports errors.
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
    <div className="min-h-screen bg-gray-900">
      <Seo
        title="VIT-AP Faculty Ranker - Find & Rate Best VIT AP Professors"
        description="Search VIT-AP professors, compare teaching, correction and attendance ratings from students, and add your own rating. Free faculty directory for VIT-AP University."
        path="/facultyList"
      />

      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <header className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            VIT-AP Faculty Ranker
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-400">
            Look up a professor and see how students rate their teaching, paper correction and
            attendance policy before you pick a slot.
          </p>
        </header>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start" ref={searchContainerRef}>
          <div className="relative flex-1">
            <div className="flex items-center rounded-md border border-gray-700 bg-gray-800 focus-within:border-blue-500">
              <Search className="ml-3 h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search faculty by name"
                aria-label="Search faculty by name"
                className="w-full border-0 bg-transparent px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => searchSuggestions.length > 0 && setShowSuggestions(true)}
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="mr-1 rounded p-1.5 text-gray-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={handleSearch}
                disabled={loading}
                className="m-1 rounded bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-60"
              >
                Search
              </button>
            </div>

            {suggestionLoading && searchTerm.trim() && (
              <div className="absolute left-0 top-full z-20 mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-400 shadow-lg">
                Searching...
              </div>
            )}

            {showSuggestions && !suggestionLoading && (
              <ul
                className="absolute left-0 top-full z-20 mt-1 max-h-72 w-full overflow-auto rounded-md border border-gray-700 bg-gray-800 shadow-lg"
                role="listbox"
              >
                {searchSuggestions.length ? (
                  searchSuggestions.map((f) => (
                    <li key={f._id} role="option" aria-selected="false">
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-gray-700"
                        onClick={() => handleSuggestionClick(f.name)}
                      >
                        {f.image_url ? (
                          <img
                            src={f.image_url}
                            alt=""
                            className="h-9 w-9 rounded-full object-cover object-top"
                          />
                        ) : (
                          <span className="h-9 w-9 rounded-full bg-gray-700" aria-hidden="true" />
                        )}
                        <span>
                          <span className="block text-sm font-medium text-white">{f.name}</span>
                          <span className="block text-xs text-gray-400">{f.department || 'N/A'}</span>
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-2 text-sm text-gray-400">No faculty found</li>
                )}
              </ul>
            )}
          </div>

          <Link
            to="/add-faculty"
            className="rounded-md border border-gray-700 px-4 py-2.5 text-center text-sm font-medium text-gray-200 hover:bg-gray-800"
          >
            Add faculty
          </Link>
        </div>

        {loading ? (
          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-busy="true"
            aria-label="Loading faculty"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-lg border border-gray-800 bg-gray-800/40" />
            ))}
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
        ) : faculties.length === 0 ? (
          <div className="rounded-lg border border-gray-800 bg-gray-800/40 p-8 text-center text-gray-400">
            No faculty matched your search.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {faculties.map((f) => (
              <FacultyCard key={f._id} faculty={f} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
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
                className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                  pageNum === currentPage
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-700 text-gray-300 hover:bg-gray-800'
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
