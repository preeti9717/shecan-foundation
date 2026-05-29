import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white text-sm">
            🌸
          </div>
          <span className="font-serif text-lg text-gray-900">
            She<span className="text-rose-500">Can</span> Foundation
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/' ? 'text-rose-500' : 'text-gray-500 hover:text-rose-500'
            }`}
          >
            Contact
          </Link>
          <Link
            to="/admin"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/admin' ? 'text-rose-500' : 'text-gray-500 hover:text-rose-500'
            }`}
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}
