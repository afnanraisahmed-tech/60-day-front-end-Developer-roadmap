// Reusable helper functions for formatting, validation, weather mapping, and city visuals

const CURATED_CITY_IMAGES = {
  london: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=75',
  tokyo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=75',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=75',
  'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=75',
  karachi: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=75',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=75',
  sydney: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=75',
  rome: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=75',
  istanbul: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=75',
  singapore: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=75',
  cairo: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=75',
  toronto: 'https://images.unsplash.com/photo-1517090504586-fde19ea6062f?auto=format&fit=crop&w=900&q=75'
};

const FALLBACK_CITY_IMAGE =
  'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=75';

/**
 * Validates and cleans a city search query.
 * Returns { valid: boolean, value: string, error: string }
 */
export function validateSearchQuery(rawInput) {
  const cleaned = String(rawInput ?? '').trim().replace(/\s+/g, ' ');

  if (!cleaned) {
    return { valid: false, value: '', error: 'Please enter a city name to search.' };
  }
  if (cleaned.length < 2) {
    return { valid: false, value: cleaned, error: 'City name must be at least 2 characters long.' };
  }
  if (cleaned.length > 80) {
    return { valid: false, value: cleaned, error: 'City name is too long.' };
  }
  if (!/^[a-zA-Z\u00C0-\u024F\s.'-]+$/.test(cleaned)) {
    return {
      valid: false,
      value: cleaned,
      error: 'Please use letters, spaces, hyphens, or apostrophes only.'
    };
  }

  return { valid: true, value: cleaned, error: '' };
}

/**
 * Formats population numbers cleanly or returns a graceful fallback.
 */
export function formatPopulation(population) {
  if (typeof population !== 'number' || Number.isNaN(population) || population <= 0) {
    return 'Population unavailable';
  }
  return `${new Intl.NumberFormat('en-US').format(population)}`;
}

/**
 * Formats latitude/longitude coordinates.
 */
export function formatCoordinate(coord, type) {
  if (typeof coord !== 'number' || Number.isNaN(coord)) {
    return 'N/A';
  }
  const suffix = type === 'lat' ? (coord >= 0 ? '° N' : '° S') : coord >= 0 ? '° E' : '° W';
  return `${Math.abs(coord).toFixed(4)}${suffix}`;
}

/**
 * Returns a reliable photograph URL for a city.
 */
export function getCityImageUrl(cityName) {
  const key = String(cityName ?? '').trim().toLowerCase();
  return CURATED_CITY_IMAGES[key] || FALLBACK_CITY_IMAGE;
}

/**
 * Generates a unique, predictable ID for a city entry.
 */
export function buildCityId(city) {
  const namePart = String(city.name ?? 'city').trim().toLowerCase().replace(/\s+/g, '-');
  const codePart = String(city.countryCode ?? city.country ?? 'xx').trim().toLowerCase();
  const latPart = typeof city.latitude === 'number' ? city.latitude.toFixed(2) : '0';
  const lonPart = typeof city.longitude === 'number' ? city.longitude.toFixed(2) : '0';
  return `${namePart}-${codePart}-${latPart}-${lonPart}`;
}

/**
 * Translates Open-Meteo WMO weather codes into human-readable conditions.
 */
export function describeWeatherCode(code) {
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    80: 'Rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return map[code] ?? 'Weather condition available';
}

/**
 * Builds a concise description for a city card.
 */
export function buildCityDescription(city) {
  const parts = [];
  if (city.admin1) parts.push(city.admin1);
  if (city.country) parts.push(city.country);
  const locationText = parts.length ? parts.join(', ') : 'around the world';

  if (city.timezone) {
    return `Explore ${city.name} in ${locationText} (${city.timezone.replace('_', ' ')}).`;
  }
  return `Explore ${city.name} in ${locationText} and inspect local weather and map coordinates.`;
}

export default {
  validateSearchQuery,
  formatPopulation,
  formatCoordinate,
  getCityImageUrl,
  buildCityId,
  describeWeatherCode,
  buildCityDescription
};