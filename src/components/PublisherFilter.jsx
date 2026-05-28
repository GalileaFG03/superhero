const PUBLISHERS = ['All', 'Marvel Comics', 'DC Comics', 'Others'];

const PublisherFilter = ({ active, onChange }) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by publisher">
    {PUBLISHERS.map((pub) => (
      <button
        key={pub}
        onClick={() => onChange(pub === 'All' ? null : pub)}
        aria-pressed={active === pub || (pub === 'All' && !active)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
          (pub === 'All' && !active) || active === pub
            ? 'bg-accent text-white border-accent'
            : 'bg-transparent text-secondary border-theme hover:border-accent hover:text-accent'
        }`}
      >
        {pub}
      </button>
    ))}
  </div>
);

export default PublisherFilter;
