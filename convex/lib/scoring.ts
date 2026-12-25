export type WebsiteStatus = 'none' | 'social_only' | 'weak' | 'ok';

export function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function generatePreviewSlug(businessName: string): string {
  const base = businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'preview';

  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const randBytes = new Uint8Array(6);
  crypto.getRandomValues(randBytes);
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[randBytes[i] % chars.length];
  }
  return `${base}-${suffix}`;
}

const SOCIAL_DOMAINS = [
  'facebook.com',
  'fb.com',
  'instagram.com',
  'linktr.ee',
  'bio.link',
  'wa.me',
  'tiktok.com',
  'yelp.com',
];

export function detectSocialDomain(url: string): {
  isSocialOnly: boolean;
  socialUrls: { instagram?: string; facebook?: string; tiktok?: string };
} {
  const socialUrls: { instagram?: string; facebook?: string; tiktok?: string } = {};
  if (!url) return { isSocialOnly: false, socialUrls };

  try {
    const normalized = url.startsWith('http') ? url : `https://${url}`;
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const isSocialOnly = SOCIAL_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));

    if (host.includes('instagram.com')) socialUrls.instagram = normalized;
    if (host.includes('facebook.com') || host.includes('fb.com')) socialUrls.facebook = normalized;
    if (host.includes('tiktok.com')) socialUrls.tiktok = normalized;

    return { isSocialOnly, socialUrls };
  } catch {
    return { isSocialOnly: false, socialUrls };
  }
}

export function computeLeadScore(params: {
  websiteStatus: WebsiteStatus;
  rating?: number;
  reviewCount?: number;
  auditIssuesCount?: number;
}): number {
  let score = 0;

  // Website opportunity weight (up to 55 pts)
  switch (params.websiteStatus) {
    case 'none':
      score += 55;
      break;
    case 'social_only':
      score += 50;
      break;
    case 'weak':
      score += 42 + Math.min(10, (params.auditIssuesCount ?? 0) * 3);
      break;
    case 'ok':
      score += 12;
      break;
  }

  // Business health via rating (up to 22 pts)
  if (typeof params.rating === 'number') {
    if (params.rating >= 4.5) score += 22;
    else if (params.rating >= 4.0) score += 18;
    else if (params.rating >= 3.5) score += 10;
    else score += 4;
  } else {
    score += 8;
  }

  // Active local business via review count sweet spot 5–200 (up to 23 pts)
  const reviews = params.reviewCount ?? 0;
  if (reviews >= 10 && reviews <= 150) score += 23;
  else if (reviews >= 5 && reviews <= 250) score += 18;
  else if (reviews > 250) score += 12;
  else if (reviews >= 1) score += 10;
  else score += 4;

  return Math.max(0, Math.min(100, Math.round(score)));
}
