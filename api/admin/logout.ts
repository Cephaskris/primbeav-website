import type { IncomingMessage, ServerResponse } from 'node:http';
import { buildClearSessionCookie } from '../_lib/auth.js';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const proto = req.headers['x-forwarded-proto'];
  const isSecure = proto === 'https' || process.env.NODE_ENV === 'production';
  res.setHeader('Set-Cookie', buildClearSessionCookie(isSecure));
  res.statusCode = 200;
  res.end(JSON.stringify({ ok: true }));
}
