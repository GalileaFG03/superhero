import { createContext, useContext, useState } from 'react';
import { getFavorites, saveFavorites } from '../utils/localStorage';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => getFavorites());

  const addFavorite = (hero) => {
    setFavorites((prev) => {
      if (prev.find((h) => h.id === hero.id)) return prev;
      const updated = [...prev, hero];
      saveFavorites(updated);
      return updated;
    });
  };

  const removeFavorite = (heroId) => {
    setFavorites((prev) => {
      const updated = prev.filter((h) => h.id !== heroId);
      saveFavorites(updated);
      return updated;
    });
  };

  const isFavorite = (heroId) => favorites.some((h) => h.id === heroId);

  const toggleFavorite = (hero) => {
    if (isFavorite(hero.id)) {
      removeFavorite(hero.id);
    } else {
      addFavorite(hero);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};
