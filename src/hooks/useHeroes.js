import { useState, useEffect } from 'react';
import { getAllHeroes } from '../services/api';

let cachedHeroes = null;

const useHeroes = () => {
  const [heroes, setHeroes] = useState(cachedHeroes || []);
  const [loading, setLoading] = useState(!cachedHeroes);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedHeroes) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    getAllHeroes()
      .then((data) => {
        if (!cancelled) {
          cachedHeroes = data;
          setHeroes(data);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  return { heroes, loading, error };
};

export default useHeroes;
