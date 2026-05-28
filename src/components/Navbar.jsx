import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-accent' : 'text-secondary hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-secondary/90 backdrop-blur-md border-b border-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold text-lg text-primary hover:text-accent transition-colors flex-shrink-0"
        >
          <span className="text-2xl">⚡</span>
          <span className="hidden sm:inline">SuperHero Finder</span>
          <span className="sm:hidden">SHF</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/search" className={navLinkClass}>Search</NavLink>
          {isAuthenticated && (
            <NavLink to="/favorites" className={navLinkClass}>
              Favorites
              {favorites.length > 0 && (
                <span className="ml-1.5 bg-accent text-white text-xs rounded-full px-1.5 py-0.5">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          )}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-secondary">Hi, {user.username}</span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium text-secondary hover:text-accent transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-medium text-secondary hover:text-primary transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-accent hover-accent text-white text-sm font-semibold px-4 py-1.5 rounded-full transition-colors"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden text-secondary hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-secondary border-t border-theme px-4 py-4 space-y-3 slide-in">
          <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
            🏠 Home
          </NavLink>
          <NavLink to="/search" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            🔍 Search
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/favorites" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              ❤️ Favorites {favorites.length > 0 && `(${favorites.length})`}
            </NavLink>
          )}
          <div className="pt-2 border-t border-theme">
            {isAuthenticated ? (
              <>
                <p className="text-sm text-secondary mb-2">Logged in as {user.username}</p>
                <button onClick={handleLogout} className="text-sm text-accent font-medium">
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="text-sm text-secondary hover:text-primary" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="text-sm text-accent font-semibold" onClick={() => setMenuOpen(false)}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;