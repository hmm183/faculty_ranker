import React from 'react';
import { Link } from 'react-router-dom';

const NotAllowed = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-5">
      <div className="w-full max-w-md rounded-card border border-line bg-card p-8 text-center shadow-card">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terra">
          Access Restricted
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-score-low">403 — Access Denied</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Only students with a <strong className="text-ink">@vitapstudent.ac.in</strong> email address can sign up or log in.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-lg bg-terra px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terra-dark"
        >
          Go back to login
        </Link>
      </div>
    </div>
  );
};

export default NotAllowed;
