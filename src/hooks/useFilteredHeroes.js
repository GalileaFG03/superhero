import { useMemo, useEffect } from 'react';
import { getPublisherCategory } from '../utils/helpers';
import usePagination from './usePagination';

const useFilteredHeroes = (heroes, query, publisher) => {
  const filtered = useMemo(() => {
    let result = heroes;

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter((h) =>
        h.name.toLowerCase().includes(q) ||
        h.biography?.publisher?.toLowerCase().includes(q)
      );
    }

    if (publisher && publisher !== 'All') {
      result = result.filter(
        (h) => getPublisherCategory(h.biography?.publisher) === publisher
      );
    }

    return result;
  }, [heroes, query, publisher]);

  const pagination = usePagination(filtered, 20);

  // Reset pagination when filters change
  useEffect(() => {
    pagination.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, publisher]);

  return { filtered, ...pagination };
};

export default useFilteredHeroes;
