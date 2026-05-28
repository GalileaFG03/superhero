import { useState, useMemo } from 'react';

const usePagination = (items, pageSize = 20) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / pageSize);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  const goToPage = (p) => {
    setPage(Math.min(Math.max(1, p), totalPages || 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextPage = () => goToPage(page + 1);
  const prevPage = () => goToPage(page - 1);

  // Reset to page 1 when items change
  const reset = () => setPage(1);

  return {
    page,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage,
    prevPage,
    reset,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
};

export default usePagination;
