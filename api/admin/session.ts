import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  parseCookieHeader,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from '../_lib/auth.js';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!sessionSecret) {
    res.statusCode = 200;
    res.end(
      JSON.stringify({
        authenticated: false,
        misconfigured: true,
      })
    );
    return;
  }

  const cookies = parseCookieHeader(req.headers.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  const check = verifySessionToken(token, sessionSecret, adminEmail);

  if (!check.valid || !check.email || !token) {
    res.statusCode = 200;
    res.end(JSON.stringify({ authenticated: false }));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify({ authenticated: true, email: check.email, token }));
}
