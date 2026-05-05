export default async function handler(req, res) {
  try {
    const { z, x, y, path } = req.query;

    if (!z || !x || !y || !path) {
      res.status(404).end('');
      return;
    }

    const url = `https://tilecache.rainviewer.com${path}/256/${z}/${x}/${y}/2/1_1.png`;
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
    res.setHeader('Cache-Control', 'public, max-age=600');
    res.end(buffer);
  } catch (error) {
    res.status(500).end('');
  }
}
