// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-line bg-paper px-5 py-10 text-sm text-muted sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display font-bold text-ink">Faculty Ranker</span>
          {' '}· student ratings for VIT-AP professors
        </p>
        <nav aria-label="Footer" className="flex gap-6">
          <Link to="/facultyList" className="transition-colors hover:text-ink">Faculty</Link>
          <Link to="/directory" className="transition-colors hover:text-ink">Directory</Link>
          <Link to="/about" className="transition-colors hover:text-ink">About</Link>
        </nav>
      </div>
      <p className="mx-auto mt-5 max-w-6xl text-xs text-subtle">
        &copy; {new Date().getFullYear()} VIT-AP Faculty Ranker. Ratings are opinions of individual students.
      </p>
    </footer>
  );
};

export default Footer;
