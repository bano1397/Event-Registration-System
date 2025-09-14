// src/components/admin/AdminHeader.jsx
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

const AdminHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    // Clear admin session (you'll implement this with Firebase Auth later)
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <Link to="/admin/dashboard" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0V9a2 2 0 012-2h4a2 2 0 012 2v12M7 7h6m-6 4h6m-6 4h6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Panel</h1>
              <p className="text-xs text-indigo-200">Event Management System</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/admin/dashboard"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                isActiveLink('/admin/dashboard')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10" />
                </svg>
                <span>Dashboard</span>
              </div>
            </Link>

            <Link
              to="/admin/registrations"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                isActiveLink('/admin/registrations')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Registrations</span>
              </div>
            </Link>

            {/* User Role Switcher */}
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span>Switch Role</span>
              </div>
            </Link>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white hover:bg-opacity-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-indigo-500">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/admin/dashboard"
                className={`px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActiveLink('/admin/dashboard')
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              
              <Link
                to="/admin/registrations"
                className={`px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActiveLink('/admin/registrations')
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Registrations
              </Link>
              
              <Link
                to="/"
                className="px-4 py-3 rounded-lg text-indigo-200 hover:text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Switch Role
              </Link>
              
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="px-4 py-3 bg-red-500 hover:bg-red-600 rounded-lg transition-colors duration-200 text-left"
              >
                Logout
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default AdminHeader;