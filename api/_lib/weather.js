export function sendJson(res, status, data) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': 'Weatherly Serverless App',
      'Accept': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export function normalizePlace(place, latitude, longitude) {
  const name =
    place?.name ||
    place?.city ||
    place?.town ||
    place?.village ||
    place?.admin2 ||
    place?.admin1 ||
    'Текущее местоположение';

  return {
    name,
    country: place?.country || null,
    admin1: place?.admin1 || null,
    latitude: Number(place?.latitude ?? latitude),
    longitude: Number(place?.longitude ?? longitude),
  };
}

export async function searchLocationsByName(name, count = 1) {
  const params = new URLSearchParams({
    name,
    count: String(count),
    language: 'ru',
    format: 'json',
  });

  const data = await fetchJson(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
  return data || { results: [] };
}

export async function reverseGeocode(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    language: 'ru',
    format: 'json',
  });

  const data = await fetchJson(`https://geocoding-api.open-meteo.com/v1/reverse?${params.toString()}`);

  if (data?.results?.[0]) {
    return normalizePlace(data.results[0], latitude, longitude);
  }

  return reverseGeocodeWithNominatim(latitude, longitude);
}

async function reverseGeocodeWithNominatim(latitude, longitude) {
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    format: 'jsonv2',
    zoom: '10',
    addressdetails: '1',
  });

  const data = await fetchJson(`https://nominatim.openstreetmap.org/reverse?${params.toString()}`, {
    headers: {
      'Accept-Language': 'ru',
      'User-Agent': 'Weatherly Serverless App',
    },
  });

  const address = data?.address || {};
  const name =
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.county ||
    address.state_district ||
    data?.name ||
    'Текущее местоположение';

  return {
    name,
    country: address.country || null,
    admin1: address.state || address.region || null,
    latitude,
    longitude,
  };
}

export async function fetchForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,visibility,wind_speed_10m,weather_code,is_day',
    hourly: 'temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,visibility,wind_speed_10m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '14',
    forecast_hours: '336',
  });

  return fetchJson(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
}

export function buildWeatherResponse(latitude, longitude, place, weather) {
  return {
    city: {
      name: place?.name || 'Текущее местоположение',
      country: place?.country || null,
      admin1: place?.admin1 || null,
      latitude,
      longitude,
    },
    weather,
  };
}
