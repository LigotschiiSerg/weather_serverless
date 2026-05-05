import {
  buildWeatherResponse,
  fetchForecast,
  reverseGeocode,
  sendJson,
} from './_lib/weather.js';

export default async function handler(req, res) {
  try {
    const latitude = Number(req.query.latitude);
    const longitude = Number(req.query.longitude);

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      return sendJson(res, 422, { error: 'Некорректная latitude' });
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      return sendJson(res, 422, { error: 'Некорректная longitude' });
    }

    const place = await reverseGeocode(latitude, longitude);
    const weather = await fetchForecast(latitude, longitude);

    if (!weather) {
      return sendJson(res, 500, { error: 'Не удалось получить прогноз погоды' });
    }

    return sendJson(res, 200, buildWeatherResponse(latitude, longitude, place, weather));
  } catch (error) {
    return sendJson(res, 500, { error: 'Ошибка serverless функции weather-by-coordinates' });
  }
}
