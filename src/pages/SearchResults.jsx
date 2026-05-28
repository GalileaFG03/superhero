import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useHeroes from '../hooks/useHeroes';
import useFilteredHeroes from '../hooks/useFilteredHeroes';
import useDebounce from '../hooks/useDebounce';
import { useSearch } from '../context/SearchContext';
import HeroCard from '../components/HeroCard';
import SearchBar from '../components/SearchBar';
import PublisherFilter from '../components/PublisherFilter';
import Pagination from '../components/Pagination';
import { SkeletonGrid } from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [publisher, setPublisher] = useState(null);
  const debouncedQuery = useDebounce(query, 300);
  const { commitSearch } = useSearch();
  const { heroes, loading, error } = useHeroes();

  // Sync URL param → local state
  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
  }, [searchParams]);

  const handleSearch = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() });
      commitSearch(val.trim());
    } else {
      setSearchParams({});
    }
  };

  const { paginatedItems, page, totalPages, goToPage, hasNext, hasPrev, filtered } =
    useFilteredHeroes(heroes, debouncedQuery, publisher);

  if (error) return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <ErrorMessage message={error} />
    </main>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-primary mb-6">
        {debouncedQuery ? (
          <>Results for <span className="text-accent">"{debouncedQuery}"</span></>
        ) : (
          'Search Superheroes'
        )}
      </h1>

      <div className="max-w-2xl mb-6">
        <SearchBar value={query} onChange={handleSearch} autoFocus placeholder="Search by name or publisher…" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <PublisherFilter active={publisher} onChange={setPublisher} />
        {!loading && (
          <p className="text-secondary text-sm">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {loading ? (
        <SkeletonGrid count={20} />
      ) : paginatedItems.length === 0 ? (
        <EmptyState
          title="No results found"
          message={
            debouncedQuery
              ? `No heroes match "${debouncedQuery}". Try a different name.`
              : 'Start typing to search for heroes.'
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {paginatedItems.map((hero) => (
            <HeroCard key={hero.id} hero={hero} />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPage={goToPage}
        hasNext={hasNext}
        hasPrev={hasPrev}
      />
    </main>
  );
};

export default SearchResults;
