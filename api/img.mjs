import { get } from '@vercel/blob';
import { Readable } from 'node:stream';

// Streams a private notice image. /api/img?id=abc1234  (add &download=1 to save it)
export default async function handler(req, res) {
  const id = String(req.query.id || '');
  if (!/^[a-z0-9]{6,12}$/.test(id)) return res.status(404).send('Not found');
  try {
    const r = await get(`notices/${id}.jpg`, { access: 'public' });
    if (!r) return res.status(404).send('Not found');
    res.setHeader('Content-Type', r.blob?.contentType || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.query.download) res.setHeader('Content-Disposition', `attachment; filename="notification-${id}.jpg"`);
    Readable.fromWeb(r.stream).pipe(res);
  } catch (e) {
    console.error(e);
    res.status(500).send('Could not load the notice');
  }
}
