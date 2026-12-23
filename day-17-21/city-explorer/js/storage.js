// localStorage module for favorite cities, theme mode, and recently viewed cities

const FAVORITES_KEY = 'city_explorer_favorites_v1';
const THEME_KEY = 'city_explorer_theme_v1';
const RECENT_KEY = 'city_explorer_recent_v1';

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to read favorites:', error);
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Failed to save favorites:', error);
  }
}

export function isFavorite(cityId) {
  return getFavorites().some((item) => item.id === cityId);
}

export function addFavorite(city) {
  const favorites = getFavorites();
  if (favorites.some((item) => item.id === city.id)) {
    return { added: false, favorites };
  }
  const updated = [city, ...favorites];
  saveFavorites(updated);
  return { added: true, favorites: updated };
}

export function removeFavorite(cityId) {
  const favorites = getFavorites();
  const updated = favorites.filter((item) => item.id !== cityId);
  saveFavorites(updated);
  return { removed: updated.length !== favorites.length, favorites: updated };
}

export function clearAllFavorites() {
  saveFavorites([]);
  return [];
}

export function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme === 'dark' ? 'dark' : 'light');
  } catch {
    // Ignore storage quota errors
  }
}

export function getRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addRecentCity(city) {
  try {
    const current = getRecentCities().filter((item) => item.id !== city.id);
    const updated = [
      { id: city.id, name: city.name, country: city.country },
      ...current
    ].slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function clearRecentCities() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {
    // Ignore
  }
  return [];
}

export default {
  getFavorites,
  saveFavorites,
  isFavorite,
  addFavorite,
  removeFavorite,
  clearAllFavorites,
  getSavedTheme,
  saveTheme,
  getRecentCities,
  addRecentCity,
  clearRecentCities
};