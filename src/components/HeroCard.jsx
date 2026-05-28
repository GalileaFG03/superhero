import { useState } from 'react';
import { Link } from 'react-router-dom';
import FavoritesButton from './FavoritesButton';
import { getAlignmentColor, truncate } from '../utils/helpers';

const HeroCard = ({ hero }) => {
  const [imgError, setImgError] = useState(false);
  const alignment = hero.biography?.alignment;
  const publisher = hero.biography?.publisher || 'Unknown';

  return (
    <Link
      to={`/hero/${hero.id}`}
      className="group relative bg-card rounded-2xl overflow-hidden border border-theme card-hover block fade-in"
      aria-label={`View details for ${hero.name}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56 bg-secondary">
        {!imgError ? (
          <img
            src={hero.images?.sm || hero.images?.md}
            alt={hero.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-secondary">
            🦸
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Alignment badge */}
        {alignment && alignment !== '-' && (
          <span
            className={`absolute top-2 left-2 text-xs font-bold text-white px-2 py-0.5 rounded-full capitalize ${getAlignmentColor(alignment)}`}
          >
            {alignment}
          </span>
        )}

        {/* Favorites button */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <FavoritesButton
            hero={hero}
            className="bg-black/50 backdrop-blur-sm rounded-full p-1.5 text-white"
          />
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-bold text-primary text-sm truncate">{hero.name}</h3>
        <p className="text-secondary text-xs mt-0.5 truncate">{truncate(publisher, 30)}</p>
        {hero.biography?.fullName && hero.biography.fullName !== '-' && (
          <p className="text-secondary text-xs mt-0.5 truncate opacity-70">
            {truncate(hero.biography.fullName, 28)}
          </p>
        )}
      </div>
    </Link>
  );
};

export default HeroCard;
