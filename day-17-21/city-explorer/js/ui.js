// DOM rendering module for cards, weather pills, filters, states, modal, and theme

import {
  describeWeatherCode,
  formatCoordinate,
  formatPopulation
} from './helpers.js';

const elements = {
  citiesGrid: document.getElementById('citiesGrid'),
  favoritesGrid: document.getElementById('favoritesGrid'),
  favoritesEmptyState: document.getElementById('favoritesEmptyState'),
  clearFavoritesBtn: document.getElementById('clearFavoritesBtn'),
  favoritesCount: document.getElementById('favoritesCount'),
  countryFilter: document.getElementById('countryFilter'),
  resultsSummary: document.getElementById('resultsSummary'),
  loadingState: document.getElementById('loadingState'),
  errorState: document.getElementById('errorState'),
  errorMessage: document.getElementById('errorMessage'),
  emptyState: document.getElementById('emptyState'),
  emptyMessage: document.getElementById('emptyMessage'),
  cityModal: document.getElementById('cityModal'),
  modalBody: document.getElementById('modalBody'),
  toast: document.getElementById('toast'),
  navToggle: document.getElementById('navToggle'),
  primaryNav: document.getElementById('primaryNav'),
  themeIcon: document.getElementById('themeIcon'),
  themeLabel: document.getElementById('themeLabel'),
  recentStrip: document.getElementById('recentStrip'),
  recentPills: document.getElementById('recentPills')
};

let toastTimer = null;

export function applyThemeUI(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (elements.themeIcon) elements.themeIcon.textContent = isDark ? '☀️' : '🌙';
  if (elements.themeLabel) elements.themeLabel.textContent = isDark ? 'Light' : 'Dark';
}

export function setExploreViewState(state, message = '') {
  elements.loadingState.classList.toggle('hidden', state !== 'loading');
  elements.errorState.classList.toggle('hidden', state !== 'error');
  elements.emptyState.classList.toggle('hidden', state !== 'empty');
  elements.citiesGrid.classList.toggle('hidden', state !== 'results');

  if (state === 'error' && message) {
    elements.errorMessage.textContent = message;
  }
  if (state === 'empty' && message) {
    elements.emptyMessage.textContent = message;
  }
}

export function updateResultsSummary(text) {
  elements.resultsSummary.textContent = text;
}

export function populateCountryFilter(cities, selectedCountry = 'ALL') {
  const uniqueCountries = [...new Set(cities.map((c) => c.country).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  elements.countryFilter.innerHTML = '<option value="ALL">All Countries</option>';

  for (const country of uniqueCountries) {
    const option = document.createElement('option');
    option.value = country;
    option.textContent = country;
    if (country === selectedCountry) {
      option.selected = true;
    }
    elements.countryFilter.appendChild(option);
  }
}

function createCityCard(city, isSaved) {
  const article = document.createElement('article');
  article.className = 'city-card';
  article.dataset.cityId = city.id;

  const mediaDiv = document.createElement('div');
  mediaDiv.className = 'city-card-media';

  const img = document.createElement('img');
  img.src = city.imageUrl;
  img.alt = `${city.name}, ${city.country}`;
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.src = 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=75';
  });
  mediaDiv.appendChild(img);

  const weatherPill = document.createElement('span');
  weatherPill.className = 'card-weather-pill';
  weatherPill.dataset.weatherFor = city.id;
  weatherPill.textContent = '🌡️ --°C';
  mediaDiv.appendChild(weatherPill);

  const bodyDiv = document.createElement('div');
  bodyDiv.className = 'city-card-body';

  const topRow = document.createElement('div');
  topRow.className = 'city-card-top';

  const titleEl = document.createElement('h3');
  titleEl.className = 'city-name';
  titleEl.textContent = city.name;

  const countrySpan = document.createElement('span');
  countrySpan.className = 'country-badge';

  if (city.flagUrl) {
    const flagImg = document.createElement('img');
    flagImg.src = city.flagUrl;
    flagImg.alt = city.flagAlt || `${city.country} flag`;
    flagImg.className = 'country-flag';
    countrySpan.appendChild(flagImg);
  }

  const countryText = document.createElement('span');
  countryText.textContent = city.country;
  countrySpan.appendChild(countryText);

  topRow.append(titleEl, countrySpan);

  const popEl = document.createElement('p');
  popEl.className = 'city-population';
  const formattedPop = formatPopulation(city.population);
  popEl.textContent =
    formattedPop === 'Population unavailable'
      ? 'Population: Unavailable'
      : `Population: ${formattedPop}`;

  const descEl = document.createElement('p');
  descEl.className = 'city-desc';
  descEl.textContent = city.description;

  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'city-card-actions';

  const detailsBtn = document.createElement('button');
  detailsBtn.type = 'button';
  detailsBtn.className = 'btn btn-primary btn-sm view-details-btn';
  detailsBtn.dataset.cityId = city.id;
  detailsBtn.textContent = 'View Details';

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = `btn btn-sm toggle-fav-btn ${isSaved ? 'btn-favorited' : 'btn-secondary'}`;
  favBtn.dataset.cityId = city.id;
  favBtn.textContent = isSaved ? '★ Favorited' : '☆ Favorite';

  actionsDiv.append(detailsBtn, favBtn);
  bodyDiv.append(topRow, popEl, descEl, actionsDiv);
  article.append(mediaDiv, bodyDiv);

  return article;
}

export function updateCardWeatherBadge(cityId, weather) {
  const pills = document.querySelectorAll(`[data-weather-for="${CSS.escape(cityId)}"]`);
  if (!pills.length) return;

  if (!weather || typeof weather.temperature !== 'number') {
    pills.forEach((pill) => {
      pill.textContent = '🌡️ Weather N/A';
    });
    return;
  }

  const shortCond = describeWeatherCode(weather.weatherCode).split(' ')[0];
  pills.forEach((pill) => {
    pill.textContent = `🌡️ ${Math.round(weather.temperature)}°C · ${shortCond}`;
  });
}

export function renderCities(cities, favoriteIdsSet) {
  elements.citiesGrid.innerHTML = '';

  if (!Array.isArray(cities) || cities.length === 0) {
    setExploreViewState('empty');
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const city of cities) {
    fragment.appendChild(createCityCard(city, favoriteIdsSet.has(city.id)));
  }

  elements.citiesGrid.appendChild(fragment);
  setExploreViewState('results');
}

export function renderFavorites(favorites) {
  const count = Array.isArray(favorites) ? favorites.length : 0;
  elements.favoritesCount.textContent = String(count);
  elements.clearFavoritesBtn.classList.toggle('hidden', count === 0);
  elements.favoritesEmptyState.classList.toggle('hidden', count > 0);
  elements.favoritesGrid.innerHTML = '';

  if (count === 0) return;

  const favSet = new Set(favorites.map((item) => item.id));
  const fragment = document.createDocumentFragment();

  for (const city of favorites) {
    fragment.appendChild(createCityCard(city, favSet.has(city.id)));
  }

  elements.favoritesGrid.appendChild(fragment);
}

export function renderRecentCities(recentList) {
  if (!elements.recentStrip || !elements.recentPills) return;

  if (!Array.isArray(recentList) || recentList.length === 0) {
    elements.recentStrip.classList.add('hidden');
    elements.recentPills.innerHTML = '';
    return;
  }

  elements.recentStrip.classList.remove('hidden');
  elements.recentPills.innerHTML = '';

  for (const item of recentList) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'recent-pill';
    btn.dataset.recentName = item.name;
    btn.textContent = `🕘 ${item.name}${item.country ? ` · ${item.country}` : ''}`;
    elements.recentPills.appendChild(btn);
  }
}

export function openCityModal(city, isSaved) {
  elements.modalBody.innerHTML = '';

  const heroImg = document.createElement('img');
  heroImg.src = city.imageUrl;
  heroImg.alt = `${city.name}, ${city.country}`;
  heroImg.className = 'modal-hero-img';

  const content = document.createElement('div');
  content.className = 'modal-content';

  const headerRow = document.createElement('div');
  headerRow.className = 'modal-header-row';

  const title = document.createElement('h2');
  title.id = 'modalCityName';
  title.className = 'modal-title';
  title.textContent = city.name;

  const countryBadge = document.createElement('span');
  countryBadge.className = 'country-badge';
  if (city.flagUrl) {
    const flag = document.createElement('img');
    flag.src = city.flagUrl;
    flag.alt = city.flagAlt || `${city.country} flag`;
    flag.className = 'country-flag';
    countryBadge.appendChild(flag);
  }
  const countryLabel = document.createElement('span');
  countryLabel.textContent = city.country;
  countryBadge.appendChild(countryLabel);

  headerRow.append(title, countryBadge);

  const grid = document.createElement('div');
  grid.className = 'details-grid';

  const items = [
    { label: 'Country', value: city.country },
    { label: 'Population', value: formatPopulation(city.population) },
    { label: 'Latitude', value: formatCoordinate(city.latitude, 'lat') },
    { label: 'Longitude', value: formatCoordinate(city.longitude, 'lon') }
  ];

  for (const item of items) {
    const box = document.createElement('div');
    box.className = 'detail-box';

    const lbl = document.createElement('div');
    lbl.className = 'detail-label';
    lbl.textContent = item.label;

    const val = document.createElement('div');
    val.className = 'detail-value';
    val.textContent = item.value;

    box.append(lbl, val);
    grid.appendChild(box);
  }

  const weatherBox = document.createElement('div');
  weatherBox.className = 'weather-box';
  weatherBox.id = 'modalWeatherBox';
  weatherBox.innerHTML = '<h4>Current Weather</h4><p class="state-text" style="margin:0;">Loading live weather...</p>';

  const actions = document.createElement('div');
  actions.className = 'modal-actions';

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.id = 'modalFavoriteBtn';
  favBtn.className = `btn ${isSaved ? 'btn-favorited' : 'btn-accent'}`;
  favBtn.dataset.cityId = city.id;
  favBtn.textContent = isSaved ? '★ Saved in Favorites' : '☆ Add to Favorites';

  actions.appendChild(favBtn);
  content.append(headerRow, grid, weatherBox, actions);
  elements.modalBody.append(heroImg, content);

  elements.cityModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

export function renderModalWeather(weather) {
  const weatherBox = document.getElementById('modalWeatherBox');
  if (!weatherBox) return;

  if (!weather || typeof weather.temperature !== 'number') {
    weatherBox.innerHTML =
      '<h4>Current Weather</h4><p style="color: var(--color-text-muted);">Weather information is currently unavailable for this location.</p>';
    return;
  }

  const condition = describeWeatherCode(weather.weatherCode);
  weatherBox.innerHTML = `
    <h4>Current Weather — ${condition}</h4>
    <div class="weather-stats">
      <div><strong>Temperature:</strong> ${weather.temperature}°C</div>
      <div><strong>Feels Like:</strong> ${weather.apparentTemperature ?? weather.temperature}°C</div>
      <div><strong>Humidity:</strong> ${weather.humidity ?? 'N/A'}%</div>
      <div><strong>Wind:</strong> ${weather.windSpeed ?? 'N/A'} km/h</div>
    </div>
  `;
}

export function closeCityModal() {
  elements.cityModal.classList.add('hidden');
  elements.modalBody.innerHTML = '';
  document.body.style.overflow = '';
}

export function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.classList.add('hidden');
  }, 2600);
}

export function toggleMobileNav(forceClose = false) {
  const isOpen = elements.primaryNav.classList.contains('open');
  const nextState = forceClose ? false : !isOpen;
  elements.primaryNav.classList.toggle('open', nextState);
  elements.navToggle.setAttribute('aria-expanded', String(nextState));
}

export default {
  applyThemeUI,
  setExploreViewState,
  updateResultsSummary,
  populateCountryFilter,
  renderCities,
  updateCardWeatherBadge,
  renderFavorites,
  renderRecentCities,
  openCityModal,
  renderModalWeather,
  closeCityModal,
  showToast,
  toggleMobileNav
};