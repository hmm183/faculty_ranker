// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#292622] bg-obsidian px-5 py-10 text-sm text-[#B5AFA4] sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span
            className="flex h-7 w-7 items-center justify-center rounded bg-terra font-display text-xs font-bold text-white"
            aria-hidden="true"
          >
            FR
          </span>
          <p className="text-[#E5DFD3]">
            <span className="font-display font-bold text-white">Faculty Ranker</span>
            <span className="text-[#9E978B]"> · Student ratings for VIT-AP professors</span>
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6 font-medium">
          <Link to="/facultyList" className="transition-colors hover:text-white">Faculty</Link>
          <Link to="/directory" className="transition-colors hover:text-white">Directory</Link>
          <Link to="/about" className="transition-colors hover:text-white">About</Link>
        </nav>
      </div>
      <div className="mx-auto mt-6 max-w-6xl border-t border-[#292622] pt-5 text-xs text-[#8E877B]">
        &copy; {new Date().getFullYear()} VIT-AP Faculty Ranker. Ratings reflect opinions of individual students.
      </div>
    </footer>
  );
};

export default Footer;
