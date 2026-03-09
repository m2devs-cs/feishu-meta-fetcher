import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const url = typeof req.query.url === 'string' ? req.query.url : '';
  if (!url) {
    res.status(400).json({ error: 'missing url' });
    return;
  }
  try {
    const r = await fetch(url);
    const html = await r.text();
    if (!r.ok || !html) {
      res.status(502).json({ error: 'fetch error' });
      return;
    }
    const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = m ? m[1].trim() : '';
    res.status(200).json({ title });
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
}
