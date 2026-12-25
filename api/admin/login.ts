import type { IncomingMessage, ServerResponse } from 'node:http';
import { buildSessionCookie, safeEqual, signSessionToken } from '../_lib/auth.js';

interface ReqWithBody extends IncomingMessage {
  body?: unknown;
}

async function readJsonBody(req: ReqWithBody): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

export default async function handler(req: ReqWithBody, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!adminEmail || !adminPassword || !sessionSecret) {
    res.statusCode = 500;
    res.end(
      JSON.stringify({
        error:
          'Owner authentication environment variables (ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET) are not configured.',
      })
    );
    return;
  }

  try {
    const body = await readJsonBody(req);
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const emailOk = safeEqual(email.toLowerCase(), adminEmail.trim().toLowerCase());
    const passOk = safeEqual(password, adminPassword);

    if (!emailOk || !passOk) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: 'Invalid email or password.' }));
      return;
    }

    const token = signSessionToken(adminEmail.trim(), sessionSecret);
    const proto = req.headers['x-forwarded-proto'];
    const isSecure = proto === 'https' || process.env.NODE_ENV === 'production';

    res.setHeader('Set-Cookie', buildSessionCookie(token, isSecure));
    res.statusCode = 200;
    res.end(JSON.stringify({ authenticated: true, email: adminEmail.trim(), token }));
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'Invalid request payload.' }));
  }
}
