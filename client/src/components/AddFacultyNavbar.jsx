// src/components/AddFacultyNavbar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function AddFacultyNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 border-b border-[#292622] bg-obsidian text-[#F5F2EB]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/facultyList')}
            className="inline-flex items-center gap-1 rounded-md border border-[#38342E] px-3 py-1.5 text-sm font-medium text-[#E5DFD3] transition-colors hover:border-white hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
          <h1 className="font-display text-lg font-bold text-white">Add New Faculty</h1>
        </div>
      </div>
    </nav>
  );
}
