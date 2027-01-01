// Read-only viewer page. /n/abc1234 is rewritten to /api/n?id=abc1234 (see vercel.json).
export default function handler(req, res) {
  const id = String(req.query.id || '');
  if (!/^[a-z0-9]{6,12}$/.test(id)) return res.status(404).send('Notice not found');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Official Notification</title><meta property="og:image" content="/api/img?id=${id}">
<style>body{margin:0;background:#06120c;color:#eef3ec;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:16px;padding:16px}
img{max-width:min(100%,900px);height:auto;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.6);-webkit-user-drag:none;user-select:none}
a{background:#d9bb74;color:#1a1405;font-weight:700;padding:11px 20px;border-radius:12px;text-decoration:none}</style></head>
<body><img id="im" src="/api/img?id=${id}" alt="Official notification" draggable="false" oncontextmenu="return false" onerror="document.body.textContent='Notice not found'">
<a href="/api/img?id=${id}&download=1">Download image</a></body></html>`);
}
