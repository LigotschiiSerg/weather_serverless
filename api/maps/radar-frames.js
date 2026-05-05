import { sendJson } from '../_lib/weather.js';

export default async function handler(req, res) {
  try {
    const response = await fetch('https://api.rainviewer.com/public/weather-maps.json', {
      headers: {
        'User-Agent': 'Weatherly Serverless App',
      },
    });

    if (!response.ok) {
      return sendJson(res, 500, { error: 'Не удалось получить список радарных кадров' });
    }

    const data = await response.json();
    const past = data?.radar?.past || [];
    const nowcast = data?.radar?.nowcast || [];
    const frames = [...past, ...nowcast].map((frame) => ({
      time: frame.time || null,
      path: frame.path || null,
    }));

    return sendJson(res, 200, { frames });
  } catch (error) {
    return sendJson(res, 500, { error: 'Ошибка serverless функции radar-frames' });
  }
}
