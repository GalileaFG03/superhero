import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';
import SearchHistory from './SearchHistory';

const SearchBar = ({ value, onChange, placeholder = 'Search superheroes…', autoFocus = false }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [focused, setFocused] = useState(false);
  const { commitSearch } = useSearch();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Close history on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    commitSearch(value.trim());
    setShowHistory(false);
    navigate(`/search?q=${encodeURIComponent(value.trim())}`);
  };

  const handleSelect = (term) => {
    onChange(term);
    commitSearch(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search">
        <div
          className={`flex items-center gap-2 bg-secondary border rounded-full px-4 py-2.5 transition-all duration-200 ${
            focused ? 'border-accent shadow-lg shadow-accent/20' : 'border-theme'
          }`}
        >
          {/* Search icon */}
          <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          <input
            ref={inputRef}
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => { setFocused(true); setShowHistory(true); }}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            autoFocus={autoFocus}
            autoComplete="off"
            className="flex-1 bg-transparent text-primary placeholder:text-secondary outline-none text-sm"
            aria-label="Search superheroes"
          />

          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="text-secondary hover:text-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <button
            type="submit"
            className="bg-accent hover-accent text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {showHistory && (
        <SearchHistory onSelect={handleSelect} onClose={() => setShowHistory(false)} />
      )}
    </div>
  );
};

export default SearchBar;