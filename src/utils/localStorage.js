// Generic localStorage helpers
export const getItem = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable
  }
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // Unavailable
  }
};

// Favorites
export const FAVORITES_KEY = 'superhero_favorites';
export const getFavorites = () => getItem(FAVORITES_KEY, []);
export const saveFavorites = (favorites) => setItem(FAVORITES_KEY, favorites);

// Search history
export const HISTORY_KEY = 'superhero_search_history';
export const MAX_HISTORY = 8;
export const getSearchHistory = () => getItem(HISTORY_KEY, []);
export const addToSearchHistory = (term) => {
  if (!term.trim()) return;
  const history = getSearchHistory();
  const filtered = history.filter((h) => h.toLowerCase() !== term.toLowerCase());
  const updated = [term, ...filtered].slice(0, MAX_HISTORY);
  setItem(HISTORY_KEY, updated);
};
export const clearSearchHistory = () => removeItem(HISTORY_KEY);

// Auth
export const AUTH_KEY = 'superhero_auth';
export const getAuthUser = () => getItem(AUTH_KEY, null);
export const saveAuthUser = (user) => setItem(AUTH_KEY, user);
export const clearAuthUser = () => removeItem(AUTH_KEY);

// Users store (simulated)
export const USERS_KEY = 'superhero_users';
export const getUsers = () => getItem(USERS_KEY, []);
export const saveUsers = (users) => setItem(USERS_KEY, users);

// Theme
export const THEME_KEY = 'superhero_theme';
export const getTheme = () => getItem(THEME_KEY, 'dark');
export const saveTheme = (theme) => setItem(THEME_KEY, theme);
