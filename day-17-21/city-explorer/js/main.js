// Application entry point: coordinates state, events, search, weather badges, theme, and favorites

import {
  fetchCityWeather,
  fetchCountriesMap,
  fetchFeaturedCities,
  searchCities
} from './api.js';
import { validateSearchQuery } from './helpers.js';
import {
  addFavorite,
  addRecentCity,
  clearAllFavorites,
  clearRecentCities,
  getFavorites,
  getRecentCities,
  getSavedTheme,
  isFavorite,
  removeFavorite,
  saveTheme
} from './storage.js';
import {
  applyThemeUI,
  closeCityModal,
  openCityModal,
  populateCountryFilter,
  renderCities,
  renderFavorites,
  renderModalWeather,
  renderRecentCities,
  setExploreViewState,
  showToast,
  toggleMobileNav,
  updateCardWeatherBadge,
  updateResultsSummary
} from './ui.js';

const state = {
  countriesMap: new Map(),
  allFetchedCities: [],
  filteredCities: [],
  favorites: [],
  recentCities: [],
  weatherCache: new Map(),
  theme: 'light',
  searchQuery: '',
  selectedCountry: 'ALL',
  sortBy: 'name-asc',
  activeModalCity: null
};

const dom = {
  searchForm: document.getElementById('searchForm'),
  searchBtn: document.getElementById('searchSubmitBtn'),
  citySearchInput: document.getElementById('citySearchInput'),
  searchFeedback: document.getElementById('searchFeedback'),
  quickChips: document.getElementById('quickChips'),
  countryFilter: document.getElementById('countryFilter'),
  sortSelect: document.getElementById('sortSelect'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  retryBtn: document.getElementById('retryBtn'),
  clearEmptyBtn: document.getElementById('clearEmptyBtn'),
  clearFavoritesBtn: document.getElementById('clearFavoritesBtn'),
  clearRecentBtn: document.getElementById('clearRecentBtn'),
  recentPills: document.getElementById('recentPills'),
  citiesGrid: document.getElementById('citiesGrid'),
  favoritesGrid: document.getElementById('favoritesGrid'),
  cityModal: document.getElementById('cityModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  navToggle: document.getElementById('navToggle'),
  primaryNav: document.getElementById('primaryNav'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  currentYear: document.getElementById('currentYear')
};

/**
 * Fetches and caches current weather for visible city cards.
 */
async function hydrateVisibleCardWeather(cities) {
  if (!Array.isArray(cities) || cities.length === 0) return;

  await Promise.all(
    cities.slice(0, 9).map(async (city) => {
      if (state.weatherCache.has(city.id)) {
        updateCardWeatherBadge(city.id, state.weatherCache.get(city.id));
        return;
      }
      const weather = await fetchCityWeather(city.latitude, city.longitude);
      state.weatherCache.set(city.id, weather);
      updateCardWeatherBadge(city.id, weather);
    })
  );
}

function applyFiltersAndSort() {
  const byNameSearch = state.searchQuery
    ? state.allFetchedCities.filter((city) =>
        city.name.toLowerCase().includes(state.searchQuery.toLowerCase())
      )
    : [...state.allFetchedCities];

  const byCountry =
    state.selectedCountry === 'ALL'
      ? byNameSearch
      : byNameSearch.filter((city) => city.country === state.selectedCountry);

  const sorted = [...byCountry].sort((a, b) => {
    if (state.sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    if (state.sortBy === 'population-desc') {
      return (b.population ?? -1) - (a.population ?? -1);
    }
    return a.name.localeCompare(b.name);
  });

  state.filteredCities = sorted;

  const favIds = new Set(state.favorites.map((item) => item.id));
  renderCities(state.filteredCities, favIds);
  hydrateVisibleCardWeather(state.filteredCities);

  if (state.filteredCities.length === 0) {
    const reason = state.searchQuery
      ? `No cities matched "${state.searchQuery}"${state.selectedCountry !== 'ALL' ? ` in ${state.selectedCountry}` : ''}.`
      : 'No cities match the active filter.';
    setExploreViewState('empty', reason);
    updateResultsSummary('0 cities found');
    return;
  }

  const label = state.searchQuery
    ? `Showing ${state.filteredCities.length} result(s) for "${state.searchQuery}"`
    : `Showing ${state.filteredCities.length} explored cities`;
  updateResultsSummary(label);
}

async function loadInitialCities() {
  setExploreViewState('loading');
  dom.searchFeedback.textContent = '';

  try {
    const cities = await fetchFeaturedCities(state.countriesMap);
    state.allFetchedCities = cities;
    state.selectedCountry = 'ALL';
    populateCountryFilter(cities, 'ALL');
    applyFiltersAndSort();
  } catch (error) {
    setExploreViewState('error', error.message);
    updateResultsSummary('Unable to load cities');
  }
}

async function performCitySearch(query) {
  setExploreViewState('loading');
  updateResultsSummary(`Searching for "${query}"...`);

  try {
    const results = await searchCities(query, state.countriesMap, 12);
    state.allFetchedCities = results;
    state.searchQuery = query;
    state.selectedCountry = 'ALL';
    populateCountryFilter(results, 'ALL');
    applyFiltersAndSort();

    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    setExploreViewState('error', error.message);
    updateResultsSummary('Search failed');
  }
}

function handleToggleFavorite(cityId) {
  const city =
    state.allFetchedCities.find((c) => c.id === cityId) ||
    state.favorites.find((c) => c.id === cityId) ||
    (state.activeModalCity?.id === cityId ? state.activeModalCity : null);

  if (!city) return;

  if (isFavorite(city.id)) {
    const res = removeFavorite(city.id);
    state.favorites = res.favorites;
    showToast(`Removed ${city.name} from favorites.`);
  } else {
    const res = addFavorite(city);
    state.favorites = res.favorites;
    showToast(res.added ? `Added ${city.name} to favorites!` : `${city.name} is already in favorites.`);
  }

  renderFavorites(state.favorites);
  applyFiltersAndSort();

  const modalFavBtn = document.getElementById('modalFavoriteBtn');
  if (modalFavBtn && modalFavBtn.dataset.cityId === city.id) {
    const nowSaved = isFavorite(city.id);
    modalFavBtn.className = `btn ${nowSaved ? 'btn-favorited' : 'btn-accent'}`;
    modalFavBtn.textContent = nowSaved ? '★ Saved in Favorites' : '☆ Add to Favorites';
  }
}

async function handleViewDetails(cityId) {
  const city =
    state.allFetchedCities.find((c) => c.id === cityId) ||
    state.favorites.find((c) => c.id === cityId);

  if (!city) return;

  state.recentCities = addRecentCity(city);
  renderRecentCities(state.recentCities);

  state.activeModalCity = city;
  openCityModal(city, isFavorite(city.id));

  let weather = state.weatherCache.get(city.id);
  if (!weather) {
    weather = await fetchCityWeather(city.latitude, city.longitude);
    state.weatherCache.set(city.id, weather);
    updateCardWeatherBadge(city.id, weather);
  }

  if (state.activeModalCity?.id === city.id) {
    renderModalWeather(weather);
  }
}

function triggerSearchFromInput(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const rawValue = dom.citySearchInput ? dom.citySearchInput.value : '';
  const validation = validateSearchQuery(rawValue);

  if (!validation.valid) {
    if (dom.searchFeedback) dom.searchFeedback.textContent = validation.error;
    dom.citySearchInput?.focus();
    return false;
  }

  if (dom.searchFeedback) dom.searchFeedback.textContent = '';
  performCitySearch(validation.value);
  return false;
}

function bindEvents() {
  dom.searchForm?.addEventListener('submit', triggerSearchFromInput);

  dom.searchBtn?.addEventListener('click', (event) => {
    if (!dom.searchForm) triggerSearchFromInput(event);
  });

  dom.quickChips?.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip-btn');
    if (!chip) return;
    const cityName = chip.dataset.city;
    if (cityName && dom.citySearchInput) {
      dom.citySearchInput.value = cityName;
      dom.searchFeedback.textContent = '';
      performCitySearch(cityName);
    }
  });

  dom.recentPills?.addEventListener('click', (event) => {
    const pill = event.target.closest('.recent-pill');
    if (!pill) return;
    const cityName = pill.dataset.recentName;
    if (cityName && dom.citySearchInput) {
      dom.citySearchInput.value = cityName;
      performCitySearch(cityName);
    }
  });

  dom.clearRecentBtn?.addEventListener('click', () => {
    state.recentCities = clearRecentCities();
    renderRecentCities(state.recentCities);
    showToast('Cleared recently inspected history.');
  });

  dom.themeToggleBtn?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveTheme(state.theme);
    applyThemeUI(state.theme);
    showToast(`Switched to ${state.theme} mode.`);
  });

  dom.citySearchInput?.addEventListener('input', () => {
    const raw = dom.citySearchInput.value.trim();
    if (dom.searchFeedback) dom.searchFeedback.textContent = '';
    if (raw.length === 0 && state.searchQuery) {
      state.searchQuery = '';
      applyFiltersAndSort();
    }
  });

  dom.countryFilter?.addEventListener('change', (event) => {
    state.selectedCountry = event.target.value;
    applyFiltersAndSort();
  });

  dom.sortSelect?.addEventListener('change', (event) => {
    state.sortBy = event.target.value;
    applyFiltersAndSort();
  });

  dom.resetFiltersBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    state.selectedCountry = 'ALL';
    state.sortBy = 'name-asc';
    if (dom.citySearchInput) dom.citySearchInput.value = '';
    if (dom.searchFeedback) dom.searchFeedback.textContent = '';
    if (dom.sortSelect) dom.sortSelect.value = 'name-asc';
    loadInitialCities();
  });

  dom.retryBtn?.addEventListener('click', () => {
    if (state.searchQuery) performCitySearch(state.searchQuery);
    else loadInitialCities();
  });

  dom.clearEmptyBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    state.selectedCountry = 'ALL';
    if (dom.citySearchInput) dom.citySearchInput.value = '';
    loadInitialCities();
  });

  const handleGridClick = (event) => {
    const detailsBtn = event.target.closest('.view-details-btn');
    if (detailsBtn) {
      handleViewDetails(detailsBtn.dataset.cityId);
      return;
    }

    const favBtn = event.target.closest('.toggle-fav-btn');
    if (favBtn) {
      handleToggleFavorite(favBtn.dataset.cityId);
    }
  };

  dom.citiesGrid?.addEventListener('click', handleGridClick);
  dom.favoritesGrid?.addEventListener('click', handleGridClick);

  dom.clearFavoritesBtn?.addEventListener('click', () => {
    state.favorites = clearAllFavorites();
    renderFavorites(state.favorites);
    applyFiltersAndSort();
    showToast('Cleared all saved favorites.');
  });

  dom.modalCloseBtn?.addEventListener('click', closeCityModal);

  dom.cityModal?.addEventListener('click', (event) => {
    if (event.target === dom.cityModal) {
      closeCityModal();
      return;
    }
    const favBtn = event.target.closest('#modalFavoriteBtn');
    if (favBtn) {
      handleToggleFavorite(favBtn.dataset.cityId);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dom.cityModal && !dom.cityModal.classList.contains('hidden')) {
      closeCityModal();
    }
  });

  dom.navToggle?.addEventListener('click', () => toggleMobileNav());
  dom.primaryNav?.addEventListener('click', (event) => {
    if (event.target.closest('.nav-link')) {
      toggleMobileNav(true);
    }
  });
}

async function init() {
  if (dom.currentYear) {
    dom.currentYear.textContent = String(new Date().getFullYear());
  }

  state.theme = getSavedTheme();
  applyThemeUI(state.theme);

  state.favorites = getFavorites();
  renderFavorites(state.favorites);

  state.recentCities = getRecentCities();
  renderRecentCities(state.recentCities);

  bindEvents();

  setExploreViewState('loading');
  state.countriesMap = await fetchCountriesMap();
  await loadInitialCities();
}

init();