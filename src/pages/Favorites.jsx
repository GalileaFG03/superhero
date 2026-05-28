import { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import HeroCard from '../components/HeroCard';
import EmptyState from '../components/EmptyState';
import PublisherFilter from '../components/PublisherFilter';
import { getPublisherCategory } from '../utils/helpers';

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { user } = useAuth();
  const [publisher, setPublisher] = useState(null);

  const filtered = publisher
    ? favorites.filter((h) => getPublisherCategory(h.biography?.publisher) === publisher)
    : favorites;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-primary">
            ❤️ My Favorites
          </h1>
          <p className="text-secondary mt-1">
            {user?.username}'s saved heroes · {favorites.length} total
          </p>
        </div>
        {favorites.length > 0 && (
          <button
            onClick={() => favorites.forEach((h) => removeFavorite(h.id))}
            className="text-sm text-secondary hover:text-accent transition-colors border border-theme px-4 py-2 rounded-full"
          >
            Clear all
          </button>
        )}
      </div>

      {favorites.length > 0 && (
        <div className="mb-6">
          <PublisherFilter active={publisher} onChange={setPublisher} />
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon="💔"
          title={favorites.length === 0 ? 'No favorites yet' : 'No heroes match this filter'}
          message={
            favorites.length === 0
              ? 'Browse heroes and click the heart icon to save your favorites.'
              : 'Try a different publisher filter.'
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((hero) => (
            <HeroCard key={hero.id} hero={hero} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Favorites;
