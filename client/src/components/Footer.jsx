// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-gray-800 bg-gray-900 px-4 py-10 text-gray-400 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="text-base font-semibold text-white">
            Faculty<span className="text-blue-400">Ranker</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Student ratings for professors at VIT-AP University: teaching, paper correction and
            attendance.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-300">Browse</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/facultyList" className="hover:text-white">Search faculty</Link>
            </li>
            <li>
              <Link to="/directory" className="hover:text-white">Faculty directory</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">About the team</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-300">Contribute</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Missing a professor? Log in with your VIT-AP student email to add them or rate the ones
            you have studied under.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-gray-800 pt-6 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} VIT-AP Faculty Ranker. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
