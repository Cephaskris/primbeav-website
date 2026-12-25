import { action, internalAction, internalMutation, internalQuery, mutation, query } from './_generated/server';
import { internal } from './_generated/api';
import { ConvexError, v } from 'convex/values';
import { requireAdmin } from './lib/auth';
import { computeLeadScore, detectSocialDomain, WebsiteStatus } from './lib/scoring';

const PLACES_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.nationalPhoneNumber',
  'places.websiteUri',
  'places.rating',
  'places.userRatingCount',
  'places.googleMapsUri',
].join(',');

interface GooglePlaceResult {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
}

interface AuditResult {
  websiteStatus: WebsiteStatus;
  auditScore: number;
  auditIssues: string[];
  socialUrls: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
}

function extractSocialLinksFromHtml(html: string): {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
} {
  const result: { instagram?: string; facebook?: string; tiktok?: string } = {};

  const igMatch = html.match(/https?:\/\/(?:www\.)?instagram\.com\/([a-zA-Z0-9._-]+)/i);
  if (igMatch && !['p', 'reel', 'explore', 'accounts', 'share'].includes(igMatch[1].toLowerCase())) {
    result.instagram = `https://instagram.com/${igMatch[1]}`;
  }

  const fbMatch = html.match(/https?:\/\/(?:www\.)?(?:facebook|fb)\.com\/([a-zA-Z0-9._-]+)/i);
  if (fbMatch && !['sharer', 'sharer.php', 'dialog', 'tr', 'plugins'].includes(fbMatch[1].toLowerCase())) {
    result.facebook = `https://facebook.com/${fbMatch[1]}`;
  }

  const ttMatch = html.match(/https?:\/\/(?:www\.)?tiktok\.com\/(@[a-zA-Z0-9._-]+)/i);
  if (ttMatch) {
    result.tiktok = `https://tiktok.com/${ttMatch[1]}`;
  }

  return result;
}

async function auditWebsiteUrl(rawUrl: string | undefined): Promise<AuditResult> {
  if (!rawUrl || !rawUrl.trim()) {
    return {
      websiteStatus: 'none',
      auditScore: 0,
      auditIssues: ['No website listed on Google Business Profile'],
      socialUrls: {},
    };
  }

  const trimmed = rawUrl.trim();
  const socialCheck = detectSocialDomain(trimmed);
  if (socialCheck.isSocialOnly) {
    return {
      websiteStatus: 'social_only',
      auditScore: 22,
      auditIssues: ['Links to a social profile instead of a dedicated business website'],
      socialUrls: socialCheck.socialUrls,
    };
  }

  const issues: string[] = [];
  let score = 100;
  let extractedSocials: { instagram?: string; facebook?: string; tiktok?: string } = {};

  const normalizedUrl = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
  const isHttps = normalizedUrl.toLowerCase().startsWith('https://');
  if (!isHttps) {
    issues.push('Website is not secure (no HTTPS)');
    score -= 25;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);
  const startMs = Date.now();

  try {
    const res = await fetch(normalizedUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PrimbeavAuditBot/1.0)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    const elapsedMs = Date.now() - startMs;
    clearTimeout(timeoutId);

    if (res.url && !res.url.toLowerCase().startsWith('https://') && isHttps) {
      issues.push('Website redirects to an insecure (HTTP) connection');
      score -= 20;
    }

    if (!res.ok) {
      issues.push(`Website returned an error (HTTP ${res.status})`);
      return {
        websiteStatus: 'weak',
        auditScore: 15,
        auditIssues: issues.slice(0, 3),
        socialUrls: extractedSocials,
      };
    }

    if (elapsedMs > 3000) {
      const secs = (elapsedMs / 1000).toFixed(1);
      issues.push(`Slow load time (${secs}s)`);
      score -= 20;
    }

    const html = (await res.text()).slice(0, 180_000);
    extractedSocials = extractSocialLinksFromHtml(html);

    // Viewport / mobile friendliness
    const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
    if (!hasViewport) {
      issues.push('Not mobile-friendly (missing viewport meta tag)');
      score -= 25;
    }

    // Outdated copyright year (<= 2022)
    const copyrightMatches = [...html.matchAll(/(?:©|&copy;|copyright)[^0-9]{0,20}(20[0-2][0-9])/gi)];
    if (copyrightMatches.length > 0) {
      const latestYear = Math.max(...copyrightMatches.map((m) => Number(m[1])));
      if (latestYear <= 2022) {
        issues.push(`Outdated copyright year (${latestYear})`);
        score -= 18;
      }
    }

    // Basic CTA signal check
    const hasTel = /href=["']tel:/i.test(html);
    const hasForm = /<form[\s>]/i.test(html);
    const hasCtaText = /(book\s+now|free\s+quote|get\s+a\s+quote|request\s+a\s+quote|contact\s+us|schedule|call\s+now|appointment)/i.test(
      html
    );
    if (!hasTel && !hasForm && !hasCtaText) {
      issues.push('No clear call or booking button');
      score -= 18;
    }

    const finalScore = Math.max(5, Math.min(100, score));
    const trimmedIssues = issues.slice(0, 3);
    const websiteStatus: WebsiteStatus = trimmedIssues.length >= 2 ? 'weak' : 'ok';

    return {
      websiteStatus,
      auditScore: finalScore,
      auditIssues: trimmedIssues,
      socialUrls: extractedSocials,
    };
  } catch {
    clearTimeout(timeoutId);
    issues.unshift('Website is unreachable or timed out');
    return {
      websiteStatus: 'weak',
      auditScore: 10,
      auditIssues: issues.slice(0, 3),
      socialUrls: extractedSocials,
    };
  }
}

export const listSearchJobs = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    return await ctx.db.query('searchJobs').collect();
  },
});

export const listActiveSearchJobsInternal = internalQuery({
  args: {},
  handler: async (ctx) => {
    const jobs = await ctx.db.query('searchJobs').collect();
    return jobs.filter((j) => j.active);
  },
});

export const createSearchJob = mutation({
  args: {
    token: v.string(),
    niche: v.string(),
    city: v.string(),
    country: v.union(v.literal('US'), v.literal('UK')),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    return await ctx.db.insert('searchJobs', {
      niche: args.niche.trim(),
      city: args.city.trim(),
      country: args.country,
      active: true,
    });
  },
});

export const toggleSearchJob = mutation({
  args: {
    token: v.string(),
    jobId: v.id('searchJobs'),
    active: v.boolean(),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    await ctx.db.patch(args.jobId, { active: args.active });
  },
});

export const deleteSearchJob = mutation({
  args: {
    token: v.string(),
    jobId: v.id('searchJobs'),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    await ctx.db.delete(args.jobId);
  },
});

export const recordSearchJobRunInternal = internalMutation({
  args: {
    jobId: v.id('searchJobs'),
    resultCount: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.jobId, {
      lastRunAt: Date.now(),
      lastResultCount: args.resultCount,
    });
  },
});

async function executePlacesSearch(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ctx: any,
  params: {
    niche: string;
    city: string;
    country: 'US' | 'UK';
    jobId?: string;
  }
): Promise<{
  discovered: number;
  inserted: number;
  skippedDuplicates: number;
  placesUsedToday: number;
  dailyPlacesLimit: number;
}> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    throw new ConvexError(
      'GOOGLE_PLACES_API_KEY is not configured in Convex Production environment variables. Add it in the Convex Dashboard (Settings → Environment Variables) or run: npx convex env set --prod GOOGLE_PLACES_API_KEY "YOUR_KEY"'
    );
  }

  const usage = await ctx.runQuery(internal.settings.getDailyUsageInternal, {});
  if (usage.placesRequests >= usage.dailyPlacesLimit) {
    throw new ConvexError(
      `Daily Google Places quota reached (${usage.placesRequests}/${usage.dailyPlacesLimit}). Increase limit in Settings or wait until tomorrow UTC.`
    );
  }

  const countryName = params.country === 'UK' ? 'United Kingdom' : 'United States';
  const textQuery = `${params.niche} in ${params.city}, ${countryName}`;

  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': PLACES_FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery,
      maxResultCount: 15,
      regionCode: params.country === 'UK' ? 'GB' : 'US',
    }),
  });

  const newUsageCount = await ctx.runMutation(internal.settings.incrementPlacesUsage, { count: 1 });

  if (!response.ok) {
    const errText = await response.text();
    throw new ConvexError(`Google Places API error (${response.status}): ${errText.slice(0, 240)}`);
  }

  const data = (await response.json()) as { places?: GooglePlaceResult[] };
  const places = data.places ?? [];

  let inserted = 0;
  let skippedDuplicates = 0;

  for (const place of places) {
    if (!place.id || !place.displayName?.text) continue;

    const audit = await auditWebsiteUrl(place.websiteUri);
    const leadScore = computeLeadScore({
      websiteStatus: audit.websiteStatus,
      rating: place.rating,
      reviewCount: place.userRatingCount,
      auditIssuesCount: audit.auditIssues.length,
    });

    const res = await ctx.runMutation(internal.leads.upsertDiscoveredLead, {
      businessName: place.displayName.text,
      niche: params.niche,
      city: params.city,
      country: params.country,
      address: place.formattedAddress ?? `${params.city}, ${params.country}`,
      phone: place.nationalPhoneNumber,
      googlePlaceId: place.id,
      googleMapsUrl: place.googleMapsUri,
      rating: place.rating,
      reviewCount: place.userRatingCount,
      websiteUrl: place.websiteUri,
      websiteStatus: audit.websiteStatus,
      socialUrls: audit.socialUrls,
      auditScore: audit.auditScore,
      auditIssues: audit.auditIssues,
      leadScore,
    });

    if (res.inserted) inserted++;
    else skippedDuplicates++;
  }

  if (params.jobId) {
    await ctx.runMutation(internal.finder.recordSearchJobRunInternal, {
      jobId: params.jobId,
      resultCount: inserted,
    });
  }

  return {
    discovered: places.length,
    inserted,
    skippedDuplicates,
    placesUsedToday: newUsageCount,
    dailyPlacesLimit: usage.dailyPlacesLimit,
  };
}

export const runSearchNow = action({
  args: {
    token: v.string(),
    niche: v.string(),
    city: v.string(),
    country: v.union(v.literal('US'), v.literal('UK')),
    jobId: v.optional(v.id('searchJobs')),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    return await executePlacesSearch(ctx, {
      niche: args.niche.trim(),
      city: args.city.trim(),
      country: args.country,
      jobId: args.jobId,
    });
  },
});

export const auditLeadWebsite = action({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
    websiteUrl: v.optional(v.string()),
    rating: v.optional(v.number()),
    reviewCount: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const audit = await auditWebsiteUrl(args.websiteUrl);
    const leadScore = computeLeadScore({
      websiteStatus: audit.websiteStatus,
      rating: args.rating,
      reviewCount: args.reviewCount,
      auditIssuesCount: audit.auditIssues.length,
    });

    await ctx.runMutation(internal.leads.updateLeadAuditInternal, {
      leadId: args.leadId,
      websiteStatus: audit.websiteStatus,
      socialUrls: audit.socialUrls,
      auditScore: audit.auditScore,
      auditIssues: audit.auditIssues,
      leadScore,
    });

    return { ...audit, leadScore };
  },
});

export const runScheduledSearchJobs = internalAction({
  args: {},
  handler: async (ctx) => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) return { ran: 0, reason: 'GOOGLE_PLACES_API_KEY not set' };

    const activeJobs = await ctx.runQuery(internal.finder.listActiveSearchJobsInternal, {});
    let ran = 0;

    for (const job of activeJobs) {
      const usage = await ctx.runQuery(internal.settings.getDailyUsageInternal, {});
      if (usage.placesRequests >= usage.dailyPlacesLimit) {
        break;
      }
      try {
        await executePlacesSearch(ctx, {
          niche: job.niche,
          city: job.city,
          country: job.country,
          jobId: job._id,
        });
        ran++;
      } catch {
        // Continue to next job on transient error
      }
    }

    return { ran };
  },
});
