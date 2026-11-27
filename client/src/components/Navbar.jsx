// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/facultyList', label: 'Faculty' },
  { to: '/directory', label: 'Directory' },
  { to: '/about', label: 'About' },
];

const linkClass = ({ isActive }) =>
  `text-sm tracking-wide transition-colors duration-150 ${
    isActive
      ? 'font-semibold text-ink'
      : 'text-muted hover:text-ink'
  }`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6"
        aria-label="Main"
      >
        {/* Logo */}
        <Link to="/facultyList" className="flex items-center gap-2.5">
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Faculty Ranker
          </span>
          <span className="hidden rounded-full bg-terra-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-terra sm:inline">
            VIT-AP
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}

          <span className="h-4 w-px bg-line" aria-hidden="true" />

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              Log out
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-full border border-ink bg-ink px-4 py-1.5 text-sm font-medium text-paper transition-all hover:bg-transparent hover:text-ink"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded-md p-1.5 text-ink transition-colors hover:bg-line/50 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-paper md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-1 sm:px-6">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-line/60 py-3 text-sm ${
                    isActive ? 'font-semibold text-terra' : 'text-ink'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="py-3 text-left text-sm text-muted"
              >
                Log out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-line/60 py-3 text-sm text-ink"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 text-sm font-semibold text-terra"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
