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
  `relative py-1 text-sm font-medium tracking-wide transition-colors duration-150 ${
    isActive
      ? 'text-white after:absolute after:inset-x-0 after:-bottom-[18px] after:h-[2px] after:bg-terra-bright'
      : 'text-[#B5AFA4] hover:text-white'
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
    <header className="sticky top-0 z-50 border-b border-[#292622] bg-obsidian text-[#F5F2EB]">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6"
        aria-label="Main"
      >
        <Link to="/facultyList" className="group flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md bg-terra font-display text-sm font-bold text-white transition-colors group-hover:bg-terra-bright"
            aria-hidden="true"
          >
            FR
          </span>
          <span className="flex items-baseline gap-2.5">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Faculty Ranker
            </span>
            <span className="hidden rounded border border-[#38342E] bg-obsidian-light px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#D6D0C4] sm:inline">
              VIT-AP
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}

          <span className="h-4 w-px bg-[#322E29]" aria-hidden="true" />

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="rounded-md border border-[#38342E] px-3.5 py-1.5 text-sm font-medium text-[#E5DFD3] transition-colors hover:border-white hover:text-white"
            >
              Log out
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-medium text-[#D6D0C4] transition-colors hover:text-white"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-md bg-terra px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-terra-bright"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-[#E5DFD3] transition-colors hover:bg-obsidian-light hover:text-white md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#292622] bg-obsidian md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-6">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-[#292622] py-3 text-sm font-medium ${
                    isActive ? 'text-terra-bright' : 'text-[#E5DFD3]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="py-3 text-left text-sm font-medium text-[#D6D0C4]"
              >
                Log out
              </button>
            ) : (
              <div className="flex items-center gap-3 py-3">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-md border border-[#38342E] py-2 text-center text-sm font-medium text-[#E5DFD3]"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-md bg-terra py-2 text-center text-sm font-semibold text-white"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
