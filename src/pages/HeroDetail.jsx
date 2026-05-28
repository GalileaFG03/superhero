import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getHeroById } from '../services/api';
import FavoritesButton from '../components/FavoritesButton';
import { Spinner } from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { normalizeStat, getStatColor, formatAliases, getAlignmentColor, truncate } from '../utils/helpers';

const StatBar = ({ label, value }) => {
  const normalized = normalizeStat(value);
  const color = getStatColor(normalized);

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-secondary capitalize">{label}</span>
        <span className="font-bold text-primary">{normalized}</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${normalized}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => {
  if (!value || value === '-' || value === 'null') return null;
  return (
    <div className="flex gap-2 text-sm">
      <span className="text-secondary min-w-[120px] flex-shrink-0">{label}</span>
      <span className="text-primary font-medium">{value}</span>
    </div>
  );
};

const HeroDetail = () => {
  const { id } = useParams();
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getHeroById(id)
      .then(setHero)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <ErrorMessage message={error} />
    </main>
  );
  if (!hero) return null;

  const { powerstats, biography, appearance, work, connections, images } = hero;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 fade-in">
      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-secondary hover:text-accent text-sm mb-6 transition-colors"
      >
        ← Back to heroes
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {/* Image */}
        <div className="flex-shrink-0">
          <div className="relative w-48 h-64 mx-auto md:mx-0 rounded-2xl overflow-hidden border border-theme shadow-2xl">
            {!imgError ? (
              <img
                src={images?.lg || images?.md}
                alt={hero.name}
                className="w-full h-full object-cover object-top"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl bg-secondary">
                🦸
              </div>
            )}
          </div>
        </div>

        {/* Basic info */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary">{hero.name}</h1>
            <FavoritesButton
              hero={hero}
              className="text-secondary hover:text-accent mt-1"
            />
          </div>

          {biography?.fullName && biography.fullName !== '-' && (
            <p className="text-secondary text-lg mb-3">{biography.fullName}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-4">
            {biography?.alignment && biography.alignment !== '-' && (
              <span className={`text-xs font-bold text-white px-3 py-1 rounded-full capitalize ${getAlignmentColor(biography.alignment)}`}>
                {biography.alignment}
              </span>
            )}
            {biography?.publisher && biography.publisher !== '-' && (
              <span className="text-xs font-semibold bg-secondary border border-theme text-secondary px-3 py-1 rounded-full">
                {biography.publisher}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <InfoRow label="Real Name" value={biography?.fullName} />
            <InfoRow label="Alter Egos" value={biography?.alterEgos} />
            <InfoRow label="Place of Birth" value={biography?.placeOfBirth} />
            <InfoRow label="First Appearance" value={biography?.firstAppearance} />
          </div>
        </div>
      </div>

      {/* Content grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Power Stats */}
        <section className="bg-card border border-theme rounded-2xl p-6">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            ⚡ Power Statistics
          </h2>
          <div className="space-y-4">
            {powerstats && Object.entries(powerstats).map(([key, val]) => (
              <StatBar key={key} label={key} value={val} />
            ))}
          </div>
        </section>

        {/* Appearance */}
        <section className="bg-card border border-theme rounded-2xl p-6">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            👤 Appearance
          </h2>
          <div className="space-y-2">
            <InfoRow label="Gender" value={appearance?.gender} />
            <InfoRow label="Race" value={appearance?.race} />
            <InfoRow label="Height" value={appearance?.height?.join(' / ')} />
            <InfoRow label="Weight" value={appearance?.weight?.join(' / ')} />
            <InfoRow label="Eye Color" value={appearance?.eyeColor} />
            <InfoRow label="Hair Color" value={appearance?.hairColor} />
          </div>
        </section>

        {/* Biography */}
        <section className="bg-card border border-theme rounded-2xl p-6">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            📖 Biography
          </h2>
          <div className="space-y-2">
            <InfoRow label="Publisher" value={biography?.publisher} />
            <InfoRow label="Alignment" value={biography?.alignment} />
            <InfoRow label="First Appearance" value={biography?.firstAppearance} />
            <div className="text-sm mt-3">
              <span className="text-secondary block mb-1">Aliases</span>
              <span className="text-primary font-medium">
                {formatAliases(biography?.aliases)}
              </span>
            </div>
          </div>
        </section>

        {/* Work & Connections */}
        <section className="bg-card border border-theme rounded-2xl p-6">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            🔗 Work & Connections
          </h2>
          <div className="space-y-3">
            {work?.occupation && work.occupation !== '-' && (
              <div className="text-sm">
                <span className="text-secondary block mb-1">Occupation</span>
                <span className="text-primary font-medium">{work.occupation}</span>
              </div>
            )}
            {work?.base && work.base !== '-' && (
              <div className="text-sm">
                <span className="text-secondary block mb-1">Base</span>
                <span className="text-primary font-medium">{work.base}</span>
              </div>
            )}
            {connections?.groupAffiliation && connections.groupAffiliation !== '-' && (
              <div className="text-sm">
                <span className="text-secondary block mb-1">Group Affiliation</span>
                <span className="text-primary font-medium">{truncate(connections.groupAffiliation, 120)}</span>
              </div>
            )}
            {connections?.relatives && connections.relatives !== '-' && (
              <div className="text-sm">
                <span className="text-secondary block mb-1">Relatives</span>
                <span className="text-primary font-medium">{truncate(connections.relatives, 120)}</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default HeroDetail;
