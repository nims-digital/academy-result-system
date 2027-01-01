import { put } from '@vercel/blob';

// Saves a finished notice image to a PRIVATE Blob store.
// Needs env vars ADMIN_KEY and BLOB_READ_WRITE_TOKEN.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.ADMIN_KEY || req.headers['x-key'] !== process.env.ADMIN_KEY)
    return res.status(401).json({ error: 'key' });

  const { id, image } = req.body || {};
  const m = /^data:image\/jpeg;base64,(.+)$/.exec(image || '');
  if (!/^[a-z0-9]{6,12}$/.test(id || '') || !m) return res.status(400).json({ error: 'bad' });

  try {
    // Overwriting is off by default, so a published notice can never be replaced.
    await put(`notices/${id}.jpg`, Buffer.from(m[1], 'base64'), {
      access: 'public',
      contentType: 'image/jpeg',
      addRandomSuffix: false,
    });
    res.json({ id });
  } catch (e) {
    console.error(e);
    res.status(/exist/i.test(String(e.message)) ? 409 : 500).json({ error: 'save', detail: String(e.message).slice(0, 200) });
  }
}
