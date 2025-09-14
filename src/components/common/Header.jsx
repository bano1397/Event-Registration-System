import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import './Header.css'; // custom gradient styles

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActiveLink = (path) => location.pathname === path;

  return (
    <header className="animated-header text-white shadow-lg relative z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <Link
            to="/user/home"
            className="flex items-center space-x-3 hover:opacity-90 transition-opacity"
          >
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3a4 4 0 118 0v4m-4 12v-2m-6 2h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">Event Registration</h1>
              <p className="text-xs text-gray-200">Student Portal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/user/home"
              className={`nav-link ${
                isActiveLink('/user/home') ? 'active-link' : ''
              }`}
            >
              Home
            </Link>

            <Link
              to="/user/events"
              className={`nav-link ${
                isActiveLink('/user/events') ? 'active-link' : ''
              }`}
            >
              Browse Events
            </Link>

            <Link to="/" className="nav-link">
              Switch Role
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white hover:bg-opacity-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white border-opacity-30">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/user/home"
                className={`mobile-link ${
                  isActiveLink('/user/home') ? 'active-link' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              <Link
                to="/user/events"
                className={`mobile-link ${
                  isActiveLink('/user/events') ? 'active-link' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Browse Events
              </Link>

              <Link
                to="/"
                className="mobile-link"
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
