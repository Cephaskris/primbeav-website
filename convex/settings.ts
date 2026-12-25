import { internalMutation, internalQuery, mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { requireAdmin } from './lib/auth';
import { getTodayDateKey } from './lib/scoring';

export const DEFAULT_SETTINGS = {
  brandName: 'Primbeav Services',
  ownerName: 'Cephas Chris',
  defaultPriceUS: '$499',
  defaultPriceUK: '£399',
  defaultZoomUrl: 'https://zoom.us/j/primbeav-walkthrough',
  dailyPlacesLimit: 100,
  outreachTemplates: {
    no_website:
      "Hi {{businessName}} team — I'm {{ownerName}} from {{brandName}}. I noticed {{businessName}} in {{city}} has great reviews on Google but no dedicated website yet, so I went ahead and built a custom preview site for you to see what it could look like:\n\n{{previewLink}}\n\nYou can test it on mobile & desktop and reply right inside the page chat if you'd like any tweaks. If you love it, you can claim it live for {{offerPrice}}.",
    social_only:
      "Hi {{businessName}} team — I'm {{ownerName}} from {{brandName}}. I saw you're sending Google customers in {{city}} straight to a social page instead of your own website. I put together a clean, fast sample website specifically for {{businessName}} so you can convert more local searches:\n\n{{previewLink}}\n\nTake a look and drop me a quick note right inside the preview chat (no login needed). You can claim the full site for {{offerPrice}}.",
    weak_website:
      "Hi {{businessName}} team — I'm {{ownerName}} from {{brandName}}. While looking at local {{niche}} businesses in {{city}}, I noticed a few quick things holding your current site back ({{auditSummary}}).\n\nI built a modern, mobile-ready redesign preview for {{businessName}} so you can compare side by side:\n\n{{previewLink}}\n\nReply directly in the live chat on that page if you want any adjustments — you can claim it ready-to-launch for {{offerPrice}}.",
  },
};

export const getSettingsInternal = internalQuery({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query('settings').first();
    if (!existing) {
      return DEFAULT_SETTINGS;
    }
    return existing;
  },
});

export const getSettings = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const existing = await ctx.db.query('settings').first();
    if (!existing) {
      return DEFAULT_SETTINGS;
    }
    return existing;
  },
});

export const updateSettings = mutation({
  args: {
    token: v.string(),
    brandName: v.string(),
    ownerName: v.string(),
    defaultPriceUS: v.string(),
    defaultPriceUK: v.string(),
    defaultZoomUrl: v.string(),
    dailyPlacesLimit: v.number(),
    outreachTemplates: v.object({
      no_website: v.string(),
      social_only: v.string(),
      weak_website: v.string(),
    }),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const { token: _token, ...patch } = args;
    const clampedLimit = Math.max(1, Math.min(1000, Math.round(patch.dailyPlacesLimit)));
    const existing = await ctx.db.query('settings').first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        ...patch,
        dailyPlacesLimit: clampedLimit,
      });
      return existing._id;
    }
    return await ctx.db.insert('settings', {
      ...patch,
      dailyPlacesLimit: clampedLimit,
    });
  },
});

export const getDailyUsage = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const dateKey = getTodayDateKey();
    const usage = await ctx.db
      .query('apiUsage')
      .withIndex('by_dateKey', (q) => q.eq('dateKey', dateKey))
      .first();
    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;
    return {
      dateKey,
      placesRequests: usage?.placesRequests ?? 0,
      dailyPlacesLimit: settings.dailyPlacesLimit,
    };
  },
});

export const getDailyUsageInternal = internalQuery({
  args: {},
  handler: async (ctx) => {
    const dateKey = getTodayDateKey();
    const usage = await ctx.db
      .query('apiUsage')
      .withIndex('by_dateKey', (q) => q.eq('dateKey', dateKey))
      .first();
    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;
    return {
      dateKey,
      placesRequests: usage?.placesRequests ?? 0,
      dailyPlacesLimit: settings.dailyPlacesLimit,
    };
  },
});

export const incrementPlacesUsage = internalMutation({
  args: { count: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const dateKey = getTodayDateKey();
    const increment = args.count ?? 1;
    const existing = await ctx.db
      .query('apiUsage')
      .withIndex('by_dateKey', (q) => q.eq('dateKey', dateKey))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        placesRequests: existing.placesRequests + increment,
      });
      return existing.placesRequests + increment;
    }
    await ctx.db.insert('apiUsage', {
      dateKey,
      placesRequests: increment,
    });
    return increment;
  },
});

const SAMPLE_ROOFING_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Apex Peak Roofing — Austin, TX</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #0c0e12; color: #f4f5f7; line-height: 1.5; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 20px 6%; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .brand { font-weight: 700; letter-spacing: -0.02em; font-size: 18px; }
    .brand span { color: #f59e0b; }
    .cta { background: #f59e0b; color: #0c0e12; padding: 10px 18px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 14px; }
    .hero { padding: 72px 6% 64px; max-width: 1120px; margin: 0 auto; display: grid; gap: 24px; }
    .badge { display: inline-block; padding: 6px 12px; border-radius: 999px; background: rgba(245,158,11,0.14); color: #fbbf24; font-size: 12px; font-weight: 600; width: fit-content; }
    h1 { font-size: clamp(34px, 5vw, 58px); line-height: 1.05; letter-spacing: -0.03em; max-width: 760px; }
    p.sub { color: #9ca3af; max-width: 560px; font-size: 17px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
    .ghost { border: 1px solid rgba(255,255,255,0.18); color: #fff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 500; font-size: 14px; }
    .grid { max-width: 1120px; margin: 0 auto; padding: 0 6% 72px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .card { background: #14171f; border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 24px; }
    .card h3 { font-size: 18px; margin-bottom: 8px; }
    .card p { color: #9ca3af; font-size: 14px; }
    footer { text-align: center; padding: 28px 6%; border-top: 1px solid rgba(255,255,255,0.08); color: #6b7280; font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <div class="brand">APEX PEAK <span>ROOFING</span></div>
    <a class="cta" href="tel:+15125550194">Call (512) 555-0194</a>
  </header>
  <section class="hero">
    <div class="badge">★ 4.9 Rated on Google · 84 Austin Homeowners</div>
    <h1>Storm-Ready Roof Repairs &amp; Full Replacements in Austin.</h1>
    <p class="sub">Licensed, insured, and backed by a 15-year workmanship warranty. Free same-week drone inspections with transparent written quotes.</p>
    <div class="actions">
      <a class="cta" href="tel:+15125550194">Book Free Roof Inspection</a>
      <a class="ghost" href="#services">View Services</a>
    </div>
  </section>
  <section id="services" class="grid">
    <div class="card"><h3>Emergency Leak Repair</h3><p>Rapid 24-hour tarp &amp; shingle repair after Texas hail and wind storms.</p></div>
    <div class="card"><h3>Full Roof Replacement</h3><p>Architectural shingle &amp; standing-seam metal roofs built for Austin heat.</p></div>
    <div class="card"><h3>Insurance Claim Help</h3><p>Photo documentation and adjuster walk-throughs handled start to finish.</p></div>
  </section>
  <footer>© 2026 Apex Peak Roofing · Austin, TX · Sample Preview by Primbeav Services</footer>
</body>
</html>`;

export const loadDemoData = mutation({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const now = Date.now();
    const hour = 3600 * 1000;
    const day = 24 * hour;

    const existingSettings = await ctx.db.query('settings').first();
    if (!existingSettings) {
      await ctx.db.insert('settings', DEFAULT_SETTINGS);
    }

    const demoLeads = [
      {
        businessName: 'Apex Peak Roofing',
        niche: 'Roofing Contractor',
        city: 'Austin, TX',
        country: 'US' as const,
        address: '4120 S Congress Ave, Austin, TX 78745',
        phone: '(512) 555-0194',
        googlePlaceId: 'demo-apex-peak-roofing-austin',
        googleMapsUrl: 'https://maps.google.com/?q=Apex+Peak+Roofing+Austin+TX',
        rating: 4.9,
        reviewCount: 84,
        websiteUrl: undefined,
        websiteStatus: 'none' as const,
        socialUrls: {
          instagram: 'https://instagram.com/apexpeakroofingtx',
        },
        auditScore: 0,
        auditIssues: ['No website listed on Google Business Profile'],
        leadScore: 98,
        pipelineStage: 'chatting' as const,
        sampleType: 'html' as const,
        sampleHtml: SAMPLE_ROOFING_HTML,
        sampleUrl: undefined,
        offerPrice: '$499',
        offerNotes: 'Custom mobile-first website, domain connection, contact/call buttons, Google Maps SEO setup, and 14 days of free edits.',
        previewSlug: 'apex-peak-roofing-k9x4m2',
        followUpAt: now + day,
        lastContactedAt: now - 6 * hour,
        notes: 'Owner Joe replied quickly on Instagram and opened the preview twice.',
        createdAt: now - 2 * hour,
        updatedAt: now - 15 * 60 * 1000,
      },
      {
        businessName: 'Mayfair Glow Aesthetics',
        niche: 'Med Spa & Skincare',
        city: 'London',
        country: 'UK' as const,
        address: '28 South Molton St, London W1K 5RF',
        phone: '+44 20 7946 0821',
        googlePlaceId: 'demo-mayfair-glow-london',
        googleMapsUrl: 'https://maps.google.com/?q=Mayfair+Glow+Aesthetics+London',
        rating: 4.8,
        reviewCount: 62,
        websiteUrl: 'https://instagram.com/mayfairglowclinic',
        websiteStatus: 'social_only' as const,
        socialUrls: {
          instagram: 'https://instagram.com/mayfairglowclinic',
        },
        auditScore: 25,
        auditIssues: ['Google profile links only to Instagram instead of a dedicated website'],
        leadScore: 95,
        pipelineStage: 'building_sample' as const,
        sampleType: 'none' as const,
        sampleHtml: undefined,
        sampleUrl: undefined,
        offerPrice: '£399',
        offerNotes: 'Luxury booking-ready website with treatment menu, before/after gallery, and WhatsApp booking button.',
        previewSlug: 'mayfair-glow-aesthetics-r4t8p2',
        followUpAt: undefined,
        lastContactedAt: undefined,
        notes: 'Strong IG aesthetic — easy win with a clean booking site.',
        createdAt: now - 4 * hour,
        updatedAt: now - 3 * hour,
      },
      {
        businessName: 'Harbor Plumbing & Heating',
        niche: 'Plumber',
        city: 'Manchester',
        country: 'UK' as const,
        address: '14 Deansgate Mews, Manchester M3 4EN',
        phone: '+44 161 496 0412',
        googlePlaceId: 'demo-harbor-plumbing-manchester',
        googleMapsUrl: 'https://maps.google.com/?q=Harbor+Plumbing+Manchester',
        rating: 4.6,
        reviewCount: 118,
        websiteUrl: 'http://harborplumbing-mcr.co.uk',
        websiteStatus: 'weak' as const,
        socialUrls: {
          facebook: 'https://facebook.com/harborplumbingmcr',
        },
        auditScore: 34,
        auditIssues: [
          'Website is not secure (no HTTPS)',
          'Not mobile-friendly (missing viewport tag)',
          'Outdated copyright year (2019)',
        ],
        leadScore: 91,
        pipelineStage: 'outreach_sent' as const,
        sampleType: 'none' as const,
        sampleHtml: undefined,
        sampleUrl: undefined,
        offerPrice: '£399',
        offerNotes: 'Fast SSL-secured site with emergency callout button and quote request form.',
        previewSlug: 'harbor-plumbing-heating-v7n3q8',
        followUpAt: now - 2 * hour,
        lastContactedAt: now - 2 * day,
        notes: 'Sent WhatsApp message with audit issues — follow-up due now.',
        createdAt: now - 2 * day,
        updatedAt: now - 2 * day,
      },
      {
        businessName: 'Bluebonnet Auto Detailing',
        niche: 'Auto Detailing',
        city: 'Dallas, TX',
        country: 'US' as const,
        address: '1908 Greenville Ave, Dallas, TX 75206',
        phone: '(214) 555-0148',
        googlePlaceId: 'demo-bluebonnet-detailing-dallas',
        googleMapsUrl: 'https://maps.google.com/?q=Bluebonnet+Auto+Detailing+Dallas',
        rating: 4.9,
        reviewCount: 47,
        websiteUrl: 'https://linktr.ee/bluebonnetdetailing',
        websiteStatus: 'social_only' as const,
        socialUrls: {
          instagram: 'https://instagram.com/bluebonnetdetailing',
          tiktok: 'https://tiktok.com/@bluebonnetdetailing',
        },
        auditScore: 20,
        auditIssues: ['Google profile links only to Linktree instead of a dedicated website'],
        leadScore: 95,
        pipelineStage: 'new' as const,
        sampleType: 'none' as const,
        sampleHtml: undefined,
        sampleUrl: undefined,
        offerPrice: '$499',
        offerNotes: 'Ceramic coating & detailing packages page with instant quote form.',
        previewSlug: 'bluebonnet-auto-detailing-m2w9c5',
        followUpAt: undefined,
        lastContactedAt: undefined,
        notes: undefined,
        createdAt: now - 30 * 60 * 1000,
        updatedAt: now - 30 * 60 * 1000,
      },
      {
        businessName: 'Crown Dental Studio',
        niche: 'Dentist',
        city: 'Miami, FL',
        country: 'US' as const,
        address: '801 Brickell Ave, Miami, FL 33131',
        phone: '(305) 555-0177',
        googlePlaceId: 'demo-crown-dental-miami',
        googleMapsUrl: 'https://maps.google.com/?q=Crown+Dental+Studio+Miami',
        rating: 4.7,
        reviewCount: 132,
        websiteUrl: 'https://crowndentalmiami-old.example.com',
        websiteStatus: 'weak' as const,
        socialUrls: {
          instagram: 'https://instagram.com/crowndentalmiami',
        },
        auditScore: 42,
        auditIssues: [
          'Slow load time (4.8s)',
          'No clear call or booking button',
          'Outdated copyright year (2020)',
        ],
        leadScore: 89,
        pipelineStage: 'zoom_booked' as const,
        sampleType: 'none' as const,
        sampleHtml: undefined,
        sampleUrl: undefined,
        offerPrice: '$499',
        offerNotes: 'Modern patient-booking dental website with insurance section and mobile tap-to-call.',
        previewSlug: 'crown-dental-studio-h6k8j4',
        followUpAt: now + day,
        lastContactedAt: now - day,
        notes: 'Zoom walkthrough scheduled for tomorrow at 2pm EST.',
        createdAt: now - 3 * day,
        updatedAt: now - 5 * hour,
      },
    ];

    let insertedLeads = 0;
    let apexLeadId = null;

    for (const lead of demoLeads) {
      const existing = await ctx.db
        .query('leads')
        .withIndex('by_googlePlaceId', (q) => q.eq('googlePlaceId', lead.googlePlaceId))
        .first();
      if (!existing) {
        const id = await ctx.db.insert('leads', lead);
        insertedLeads++;
        if (lead.googlePlaceId === 'demo-apex-peak-roofing-austin') {
          apexLeadId = id;
        }
      } else if (lead.googlePlaceId === 'demo-apex-peak-roofing-austin') {
        apexLeadId = existing._id;
      }
    }

    // Seed sample chat messages on Apex Peak Roofing if empty
    if (apexLeadId) {
      const existingMsgs = await ctx.db
        .query('messages')
        .withIndex('by_leadId_createdAt', (q) => q.eq('leadId', apexLeadId))
        .first();
      if (!existingMsgs) {
        await ctx.db.insert('messages', {
          leadId: apexLeadId,
          sender: 'owner',
          type: 'text',
          body: 'Hey Joe! Built this sample site for Apex Peak Roofing — let me know what you think of the layout and if you want your own project photos added.',
          readByOwner: true,
          createdAt: now - 2 * hour,
        });
        await ctx.db.insert('messages', {
          leadId: apexLeadId,
          sender: 'client',
          type: 'text',
          body: 'Whoa this looks way cleaner than anything we had before! Can we add a section for metal roofing and connect our domain apexpeakroofing.com?',
          readByOwner: false,
          createdAt: now - 25 * 60 * 1000,
        });
        await ctx.db.insert('messages', {
          leadId: apexLeadId,
          sender: 'owner',
          type: 'zoom_invite',
          body: '100% — both are included in the $499 package. Want to hop on a quick 15-min Zoom to walk through the edits and launch it this week?',
          zoomUrl: existingSettings?.defaultZoomUrl ?? DEFAULT_SETTINGS.defaultZoomUrl,
          zoomLabel: '15-min Website Walkthrough on Zoom',
          readByOwner: true,
          createdAt: now - 15 * 60 * 1000,
        });
      }
    }

    // Seed 2 sample search jobs if none exist
    const existingJobs = await ctx.db.query('searchJobs').first();
    if (!existingJobs) {
      await ctx.db.insert('searchJobs', {
        niche: 'Roofing Contractor',
        city: 'Austin, TX',
        country: 'US',
        active: true,
        lastRunAt: now - 5 * hour,
        lastResultCount: 12,
      });
      await ctx.db.insert('searchJobs', {
        niche: 'Plumber',
        city: 'Manchester',
        country: 'UK',
        active: true,
        lastRunAt: now - 5 * hour,
        lastResultCount: 9,
      });
    }

    return { insertedLeads };
  },
});
