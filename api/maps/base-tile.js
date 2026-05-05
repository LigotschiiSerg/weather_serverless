export default async function handler(req, res) {
  try {
    const { z, x, y } = req.query;

    if (!z || !x || !y) {
      res.status(404).end('');
      return;
    }

    const url = `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Weatherly Serverless App',
      },
    });

    if (!response.ok) {
      res.status(404).end('');
      return;
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.status(200);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.end(buffer);
  } catch (error) {
    res.status(500).end('');
  }
}
