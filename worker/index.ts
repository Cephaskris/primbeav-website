interface Env {
  ASSETS: {
    fetch(input: Request | string, init?: RequestInit): Promise<Response>;
  };
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
}

const SESSION_COOKIE_NAME = 'primbeav_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const encoder = new TextEncoder();

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function hmacSign(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return base64UrlEncode(new Uint8Array(sig));
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function signSessionToken(email: string, secret: string): Promise<string> {
  const payload = JSON.stringify({
    email,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  });
  const payloadB64 = base64UrlEncode(encoder.encode(payload));
  const sigB64 = await hmacSign(payloadB64, secret);
  return `${payloadB64}.${sigB64}`;
}

async function verifySessionToken(
  token: string | undefined,
  secret: string,
  expectedEmail?: string
): Promise<{ valid: boolean; email?: string }> {
  if (!token || !secret) return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payloadB64, sigB64] = parts;
  const expectedSig = await hmacSign(payloadB64, secret);
  if (!constantTimeEqual(sigB64, expectedSig)) return { valid: false };

  try {
    const parsed = JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadB64))) as {
      email?: string;
      exp?: number;
    };
    if (!parsed.email || !parsed.exp || Date.now() > parsed.exp) {
      return { valid: false };
    }
    if (expectedEmail && parsed.email.toLowerCase() !== expectedEmail.toLowerCase()) {
      return { valid: false };
    }
    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

function parseCookies(cookieHeader: string | null): Record<string, string> {
  const map: Record<string, string> = {};
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) map[key] = decodeURIComponent(val);
  }
  return map;
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const isHttps = url.protocol === 'https:';

    // Handle /api/admin/* owner auth endpoints
    if (url.pathname === '/api/admin/session') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: 'Method not allowed' }, 405);
      }
      if (!env.ADMIN_SESSION_SECRET) {
        return jsonResponse({ authenticated: false, misconfigured: true }, 200);
      }
      const cookies = parseCookies(request.headers.get('Cookie'));
      const token = cookies[SESSION_COOKIE_NAME];
      const check = await verifySessionToken(token, env.ADMIN_SESSION_SECRET, env.ADMIN_EMAIL);
      if (!check.valid || !check.email || !token) {
        return jsonResponse({ authenticated: false }, 200);
      }
      return jsonResponse({ authenticated: true, email: check.email, token }, 200);
    }

    if (url.pathname === '/api/admin/login') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405);
      }
      if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) {
        return jsonResponse(
          {
            error:
              'Owner authentication secrets (ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET) are not configured in Cloudflare Worker settings.',
          },
          500
        );
      }
      try {
        const body = (await request.json()) as { email?: string; password?: string };
        const emailOk = constantTimeEqual(
          (body.email ?? '').trim().toLowerCase(),
          env.ADMIN_EMAIL.trim().toLowerCase()
        );
        const passOk = constantTimeEqual(body.password ?? '', env.ADMIN_PASSWORD);
        if (!emailOk || !passOk) {
          return jsonResponse({ error: 'Invalid email or password.' }, 401);
        }
        const token = await signSessionToken(env.ADMIN_EMAIL.trim(), env.ADMIN_SESSION_SECRET);
        const cookieParts = [
          `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
          'HttpOnly',
          'Path=/',
          'SameSite=Lax',
          `Max-Age=${SESSION_TTL_SECONDS}`,
        ];
        if (isHttps) cookieParts.push('Secure');

        return jsonResponse(
          { authenticated: true, email: env.ADMIN_EMAIL.trim(), token },
          200,
          { 'Set-Cookie': cookieParts.join('; ') }
        );
      } catch {
        return jsonResponse({ error: 'Invalid request payload.' }, 400);
      }
    }

    if (url.pathname === '/api/admin/logout') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405);
      }
      const cookieParts = [
        `${SESSION_COOKIE_NAME}=`,
        'HttpOnly',
        'Path=/',
        'SameSite=Lax',
        'Max-Age=0',
      ];
      if (isHttps) cookieParts.push('Secure');
      return jsonResponse({ ok: true }, 200, { 'Set-Cookie': cookieParts.join('; ') });
    }

    // Serve Vite SPA assets
    const assetResponse = await env.ASSETS.fetch(request);

    // Add X-Robots-Tag: noindex, nofollow on private /admin and /p routes
    if (
      url.pathname === '/admin' ||
      url.pathname.startsWith('/admin/') ||
      url.pathname === '/p' ||
      url.pathname.startsWith('/p/')
    ) {
      const headers = new Headers(assetResponse.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
};
