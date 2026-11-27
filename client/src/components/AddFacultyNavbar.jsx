// src/components/AddFacultyNavbar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function AddFacultyNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-5 sm:px-6">
        <button
          onClick={() => navigate('/facultyList')}
          className="mr-3 flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-muted transition-colors hover:bg-line/50 hover:text-ink"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <h1 className="font-display text-lg font-semibold text-ink">Add New Faculty</h1>
      </div>
    </nav>
  );
}
