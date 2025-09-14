// src/components/common/Header.jsx - Updated with role switcher
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <Link to="/user/home" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M8 7V3a4 4 0 118 0v4m-4 12v-2m-6 2h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">Event Registration</h1>
              <p className="text-xs text-blue-200">Student Portal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/user/home"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                isActiveLink('/user/home')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Home</span>
              </div>
            </Link>

            <Link
              to="/user/events"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                isActiveLink('/user/events')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M8 7V3a4 4 0 118 0v4m-4 12v-2m-6 2h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
                <span>Browse Events</span>
              </div>
            </Link>

            {/* Admin Access */}
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span>Switch Role</span>
              </div>
            </Link>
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
          <div className="md:hidden py-4 border-t border-blue-500">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/user/home"
                className={`px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActiveLink('/user/home')
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              <Link
                to="/user/events"
                className={`px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActiveLink('/user/events')
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Browse Events
              </Link>
              
              <Link
                to="/"
                className="px-4 py-3 rounded-lg text-blue-200 hover:text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Switch Role
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;