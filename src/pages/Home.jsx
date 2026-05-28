import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useHeroes from '../hooks/useHeroes';
import useFilteredHeroes from '../hooks/useFilteredHeroes';
import useDebounce from '../hooks/useDebounce';
import HeroCard from '../components/HeroCard';
import SearchBar from '../components/SearchBar';
import PublisherFilter from '../components/PublisherFilter';
import Pagination from '../components/Pagination';
import { SkeletonGrid } from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const Home = () => {
  const { heroes, loading, error } = useHeroes();
  const [query, setQuery] = useState('');
  const [publisher, setPublisher] = useState(null);
  const debouncedQuery = useDebounce(query, 300);
  const navigate = useNavigate();

  const { paginatedItems, page, totalPages, goToPage, hasNext, hasPrev, filtered } =
    useFilteredHeroes(heroes, debouncedQuery, publisher);

  const handleSearch = (val) => {
    setQuery(val);
  };

  if (error) return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <ErrorMessage message={error} />
    </main>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero banner */}
      <section className="text-center mb-10 fade-in">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-3">
          Discover <span className="text-accent">Superheroes</span>
        </h1>
        <p className="text-secondary text-lg mb-6 max-w-xl mx-auto">
          Explore hundreds of heroes and villains from Marvel, DC, and beyond.
        </p>
        <div className="max-w-xl mx-auto">
          <SearchBar value={query} onChange={handleSearch} />
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <PublisherFilter active={publisher} onChange={setPublisher} />
        {!loading && (
          <p className="text-secondary text-sm">
            {filtered.length} hero{filtered.length !== 1 ? 'es' : ''} found
          </p>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <SkeletonGrid count={20} />
      ) : paginatedItems.length === 0 ? (
        <EmptyState
          title="No heroes found"
          message={`No results for "${debouncedQuery || publisher}". Try a different search.`}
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

export default Home;
