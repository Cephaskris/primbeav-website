import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  parseCookieHeader,
  safeEqual,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifySessionToken,
} from './api/_lib/auth.ts';

function localAdminAuthPlugin(): Plugin {
  return {
    name: 'local-admin-auth-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/admin/')) {
          return next();
        }

        const adminEmail = env.ADMIN_EMAIL || process.env.ADMIN_EMAIL || '';
        const adminPassword = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '';
        const sessionSecret = env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET || '';

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');

        if (req.url === '/api/admin/session' && req.method === 'GET') {
          if (!sessionSecret) {
            res.statusCode = 200;
            res.end(JSON.stringify({ authenticated: false, misconfigured: true }));
            return;
          }
          const cookies = parseCookieHeader(req.headers.cookie);
          const token = cookies[SESSION_COOKIE_NAME];
          const check = verifySessionToken(token, sessionSecret, adminEmail || undefined);
          if (!check.valid || !check.email || !token) {
            res.statusCode = 200;
            res.end(JSON.stringify({ authenticated: false }));
            return;
          }
          res.statusCode = 200;
          res.end(JSON.stringify({ authenticated: true, email: check.email, token }));
          return;
        }

        if (req.url === '/api/admin/login' && req.method === 'POST') {
          if (!adminEmail || !adminPassword || !sessionSecret) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                error:
                  'Owner authentication env vars (ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET) are not configured in .env.local.',
              })
            );
            return;
          }
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
          }
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}') as {
              email?: string;
              password?: string;
            };
            const emailOk = safeEqual(
              (body.email ?? '').trim().toLowerCase(),
              adminEmail.trim().toLowerCase()
            );
            const passOk = safeEqual(body.password ?? '', adminPassword);
            if (!emailOk || !passOk) {
              res.statusCode = 401;
              res.end(JSON.stringify({ error: 'Invalid email or password.' }));
              return;
            }
            const token = signSessionToken(adminEmail.trim(), sessionSecret);
            res.setHeader('Set-Cookie', buildSessionCookie(token, false));
            res.statusCode = 200;
            res.end(JSON.stringify({ authenticated: true, email: adminEmail.trim(), token }));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid request payload.' }));
          }
          return;
        }

        if (req.url === '/api/admin/logout' && req.method === 'POST') {
          res.setHeader('Set-Cookie', buildClearSessionCookie(false));
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true }));
          return;
        }

        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localAdminAuthPlugin()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
});
