import http from 'node:http';
import { URL } from 'node:url';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT || 3000);

const vite = await createViteServer({
  server: {
    middlewareMode: true,
  },
  appType: 'spa',
});

const routes = [
  [/^\/api\/cities$/, './api/cities.js'],
  [/^\/api\/weather$/, './api/weather.js'],
  [/^\/api\/weather-by-coordinates$/, './api/weather-by-coordinates.js'],
  [/^\/api\/maps\/radar-frames$/, './api/maps/radar-frames.js'],
  [/^\/api\/maps\/radar-tile$/, './api/maps/radar-tile.js'],
  [/^\/api\/maps\/base-tile$/, './api/maps/base-tile.js'],
];

function attachHelpers(req, res) {
  const fullUrl = new URL(req.url, `http://${req.headers.host || `localhost:${PORT}`}`);

  req.query = Object.fromEntries(fullUrl.searchParams.entries());

  const originalSetHeader = res.setHeader.bind(res);

  res.status = (code) => {
    res.statusCode = code;
    return res;
  };

  res.setHeader = (name, value) => {
    originalSetHeader(name, value);
    return res;
  };

  return fullUrl;
}

async function handleApi(req, res, pathname) {
  const match = routes.find(([pattern]) => pattern.test(pathname));

  if (!match) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'API route not found' }));
    return;
  }

  attachHelpers(req, res);

  try {
    const module = await import(`${match[1]}?t=${Date.now()}`);
    await module.default(req, res);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    res.end(JSON.stringify({ error: 'Local serverless function error' }));
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || `localhost:${PORT}`}`);

  if (url.pathname.startsWith('/api/')) {
    await handleApi(req, res, url.pathname);
    return;
  }

  vite.middlewares(req, res, () => {
    res.statusCode = 404;
    res.end('Not found');
  });
});

server.listen(PORT, () => {
  console.log(`\nWeather serverless local dev is running:`);
  console.log(`  Site: http://localhost:${PORT}`);
  console.log(`  API:  http://localhost:${PORT}/api/cities?query=balti\n`);
});
