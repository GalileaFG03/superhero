import { useSearch } from '../context/SearchContext';

const SearchHistory = ({ onSelect, onClose }) => {
  const { history, clearHistory } = useSearch();

  if (!history.length) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-secondary border border-theme rounded-xl shadow-2xl z-50 overflow-hidden slide-in">
      <div className="flex items-center justify-between px-4 py-2 border-b border-theme">
        <span className="text-xs font-semibold text-secondary uppercase tracking-wide">
          Recent Searches
        </span>
        <button
          onClick={clearHistory}
          className="text-xs text-accent hover:underline"
        >
          Clear all
        </button>
      </div>
      <ul>
        {history.map((term, i) => (
          <li key={i}>
            <button
              onClick={() => {
                onSelect(term);
                onClose?.();
              }}
              className="w-full text-left px-4 py-2.5 text-sm text-primary hover:bg-card transition-colors flex items-center gap-2"
            >
              <span className="text-secondary">🕐</span>
              {term}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchHistory;