import { searchLocationsByName, sendJson } from './_lib/weather.js';

export default async function handler(req, res) {
  try {
    const query = String(req.query.query || '').trim();

    if (query.length < 2) {
      return sendJson(res, 200, { results: [] });
    }

    const data = await searchLocationsByName(query, 6);
    return sendJson(res, 200, { results: data.results || [] });
  } catch (error) {
    return sendJson(res, 500, { error: 'Не удалось получить список городов' });
  }
}
