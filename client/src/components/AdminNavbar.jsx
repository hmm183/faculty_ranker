// src/components/AdminNavbar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminNavbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-terra text-white' : 'text-gray-300 hover:bg-gray-800'
    }`;

  return (
    <nav className="bg-gray-900 text-gray-200 p-4 flex items-center justify-between shadow-lg">
      <div className="flex space-x-3">
        <NavLink to="/admin" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/faculty-management" className={linkClass}>
          Faculty Approval
        </NavLink>
        <NavLink to="/users" className={linkClass}>
          User Management
        </NavLink>
      </div>
      <button
        onClick={() => { logout(); navigate('/login'); }}
        className="px-3 py-1.5 bg-score-low hover:bg-red-700 text-white rounded-md text-sm font-medium transition-colors"
      >
        Logout
      </button>
    </nav>
  );
}
