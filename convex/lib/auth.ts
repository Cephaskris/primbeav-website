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

export async function verifyAdminToken(
  token: string | undefined
): Promise<{ valid: boolean; email?: string }> {
  if (!token) return { valid: false };
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error('Server misconfigured: ADMIN_SESSION_SECRET is not set in Convex environment.');
  }

  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payloadB64, sigB64] = parts;
  const expectedSig = await hmacSign(payloadB64, secret);
  if (!constantTimeEqual(sigB64, expectedSig)) {
    return { valid: false };
  }

  try {
    const payloadJson = new TextDecoder().decode(base64UrlDecode(payloadB64));
    const payload = JSON.parse(payloadJson) as { email?: string; exp?: number };
    if (!payload.email || !payload.exp || Date.now() > payload.exp) {
      return { valid: false };
    }
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail && payload.email.toLowerCase() !== adminEmail.toLowerCase()) {
      return { valid: false };
    }
    return { valid: true, email: payload.email };
  } catch {
    return { valid: false };
  }
}

export async function requireAdmin(token: string | undefined): Promise<{ email: string }> {
  const result = await verifyAdminToken(token);
  if (!result.valid || !result.email) {
    throw new Error('Unauthorized: valid owner session required.');
  }
  return { email: result.email };
}
