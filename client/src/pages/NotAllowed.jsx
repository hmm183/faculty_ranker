import React from 'react';
import { Link } from 'react-router-dom';

const NotAllowed = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-5">
      <h1 className="font-display text-4xl font-bold text-score-low">403 — Access Denied</h1>
      <p className="mt-4 max-w-md text-center text-muted">
        Only users with a <strong className="text-ink">@vitapstudent.ac.in</strong> email can sign up or log in.
      </p>
      <Link
        to="/login"
        className="mt-8 rounded-md bg-terra px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terra-dark"
      >
        Go back to login
      </Link>
    </div>
  );
};

export default NotAllowed;
