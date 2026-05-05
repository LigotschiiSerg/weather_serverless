import {
  buildWeatherResponse,
  fetchForecast,
  normalizePlace,
  searchLocationsByName,
  sendJson,
} from './_lib/weather.js';

export default async function handler(req, res) {
  try {
    const city = String(req.query.city || '').trim();

    if (!city) {
      return sendJson(res, 422, { error: 'Введите название города' });
    }

    const geoData = await searchLocationsByName(city, 1);
    const place = geoData.results?.[0];

    if (!place) {
      return sendJson(res, 404, { error: 'Город не найден' });
    }

    const latitude = Number(place.latitude);
    const longitude = Number(place.longitude);
    const weather = await fetchForecast(latitude, longitude);

    if (!weather) {
      return sendJson(res, 500, { error: 'Не удалось получить прогноз погоды' });
    }

    return sendJson(res, 200, buildWeatherResponse(latitude, longitude, normalizePlace(place, latitude, longitude), weather));
  } catch (error) {
    return sendJson(res, 500, { error: 'Ошибка serverless функции weather' });
  }
}
