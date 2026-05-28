import { createContext, useContext, useState } from 'react';
import {
  getSearchHistory,
  addToSearchHistory,
  clearSearchHistory,
} from '../utils/localStorage';

const SearchContext = createContext(null);

export const SearchProvider = ({ children }) => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState(() => getSearchHistory());

  const updateQuery = (term) => {
    setQuery(term);
  };

  const commitSearch = (term) => {
    if (!term.trim()) return;
    addToSearchHistory(term);
    setHistory(getSearchHistory());
  };

  const clearHistory = () => {
    clearSearchHistory();
    setHistory([]);
  };

  return (
    <SearchContext.Provider value={{ query, updateQuery, commitSearch, history, clearHistory }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
};
