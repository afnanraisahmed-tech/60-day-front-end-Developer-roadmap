// API integration module: REST Countries, Open-Meteo Geocoding, and Open-Meteo Weather

import {
  buildCityDescription,
  buildCityId,
  getCityImageUrl
} from './helpers.js';

const REST_COUNTRIES_URL = 'https://restcountries.com/v3.1/all';
const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

const FEATURED_SEED_CITIES = [
  'Tokyo',
  'London',
  'Paris',
  'New York',
  'Karachi',
  'Sydney'
];

/**
 * Fetches all countries from REST Countries API and indexes them by CCA2 & CCA3 codes.
 * Includes a fallback query parameter in case strict field selection is required.
 */
export async function fetchCountriesMap() {
  const endpoints = [
    `${REST_COUNTRIES_URL}?fields=name,cca2,cca3,flags,region`,
    REST_COUNTRIES_URL
  ];

  for (const url of endpoints) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        continue;
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        continue;
      }

      const mapByCode = new Map();
      for (const country of data) {
        const commonName = country?.name?.common ?? 'Unknown Country';
        const flagUrl = country?.flags?.svg || country?.flags?.png || '';
        const flagAlt = country?.flags?.alt || `Flag of ${commonName}`;
        const region = country?.region ?? '';

        const entry = {
          name: commonName,
          cca2: country?.cca2 ?? '',
          cca3: country?.cca3 ?? '',
          flagUrl,
          flagAlt,
          region
        };

        if (country?.cca2) mapByCode.set(country.cca2.toUpperCase(), entry);
        if (country?.cca3) mapByCode.set(country.cca3.toUpperCase(), entry);
      }

      return mapByCode;
    } catch (error) {
      console.warn('REST Countries endpoint attempt failed:', error);
    }
  }

  console.warn('Could not load REST Countries directory; continuing with geocoding country names.');
  return new Map();
}

/**
 * Searches cities using Open-Meteo Geocoding API and enriches them with country metadata.
 * @param {string} cityQuery
 * @param {Map<string, Object>} countriesMap
 * @param {number} count
 * @returns {Promise<Array<Object>>}
 */
export async function searchCities(cityQuery, countriesMap = new Map(), count = 12) {
  const trimmed = String(cityQuery ?? '').trim();
  if (!trimmed) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmed,
    count: String(count),
    language: 'en',
    format: 'json'
  });

  const url = `${GEOCODING_BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding request failed with status ${response.status}`);
    }

    const payload = await response.json();
    const rawResults = Array.isArray(payload?.results) ? payload.results : [];

    return rawResults.map((item) => {
      const code = String(item.country_code ?? '').toUpperCase();
      const countryMeta = countriesMap.get(code);
      const countryName = item.country || countryMeta?.name || 'Unknown Country';

      const cityObj = {
        name: item.name || 'Unnamed City',
        country: countryName,
        countryCode: code || 'UN',
        flagUrl: countryMeta?.flagUrl || '',
        flagAlt: countryMeta?.flagAlt || `Flag of ${countryName}`,
        region: countryMeta?.region || '',
        admin1: item.admin1 || '',
        population: typeof item.population === 'number' ? item.population : null,
        latitude: typeof item.latitude === 'number' ? item.latitude : null,
        longitude: typeof item.longitude === 'number' ? item.longitude : null,
        timezone: item.timezone || '',
        imageUrl: getCityImageUrl(item.name)
      };

      cityObj.id = buildCityId(cityObj);
      cityObj.description = buildCityDescription(cityObj);
      return cityObj;
    });
  } catch (error) {
    console.error('Error searching cities:', error);
    throw new Error('Failed to fetch city data from Open-Meteo Geocoding API.');
  }
}

/**
 * Loads an initial set of popular cities from across the globe.
 * @param {Map<string, Object>} countriesMap
 * @returns {Promise<Array<Object>>}
 */
export async function fetchFeaturedCities(countriesMap = new Map()) {
  try {
    const responses = await Promise.all(
      FEATURED_SEED_CITIES.map((name) => searchCities(name, countriesMap, 1))
    );

    const uniqueCities = [];
    const seenIds = new Set();

    for (const list of responses) {
      const first = list[0];
      if (first && !seenIds.has(first.id)) {
        seenIds.add(first.id);
        uniqueCities.push(first);
      }
    }

    if (uniqueCities.length === 0) {
      throw new Error('No featured cities returned.');
    }

    return uniqueCities;
  } catch (error) {
    console.error('Error loading featured cities:', error);
    throw new Error('Could not load featured cities. Please check your connection and try again.');
  }
}

/**
 * Fetches current weather data from Open-Meteo Forecast API for given coordinates.
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<Object|null>}
 */
export async function fetchCityWeather(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return null;
  }

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m'
  });

  const url = `${WEATHER_BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather request failed with status ${response.status}`);
    }

    const data = await response.json();
    const current = data?.current;
    if (!current) {
      return null;
    }

    return {
      temperature: current.temperature_2m,
      apparentTemperature: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      weatherCode: current.weather_code
    };
  } catch (error) {
    console.warn('Error fetching city weather:', error);
    return null;
  }
}

export default {
  fetchCountriesMap,
  searchCities,
  fetchFeaturedCities,
  fetchCityWeather
};