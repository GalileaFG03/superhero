const Pagination = ({ page, totalPages, onPage, hasPrev, hasNext }) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    const delta = 2;
    const left = Math.max(1, page - delta);
    const right = Math.min(totalPages, page + delta);

    if (left > 1) {
      pages.push(1);
      if (left > 2) pages.push('…');
    }
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages) {
      if (right < totalPages - 1) pages.push('…');
      pages.push(totalPages);
    }
    return pages;
  };

  const btnBase =
    'w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center';

  return (
    <nav
      className="flex items-center justify-center gap-1 mt-10 flex-wrap"
      aria-label="Pagination"
    >
      <button
        onClick={() => onPage(page - 1)}
        disabled={!hasPrev}
        aria-label="Previous page"
        className={`${btnBase} border border-theme text-secondary disabled:opacity-30 hover:border-accent hover:text-accent`}
      >
        ‹
      </button>

      {getPages().map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-secondary text-sm">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPage(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${btnBase} ${
              p === page
                ? 'bg-accent text-white border-accent border'
                : 'border border-theme text-secondary hover:border-accent hover:text-accent'
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPage(page + 1)}
        disabled={!hasNext}
        aria-label="Next page"
        className={`${btnBase} border border-theme text-secondary disabled:opacity-30 hover:border-accent hover:text-accent`}
      >
        ›
      </button>
    </nav>
  );
};

export default Pagination;
