import { internalMutation, mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { requireAdmin } from './lib/auth';
import {
  computeLeadScore,
  detectSocialDomain,
  generatePreviewSlug,
  getTodayDateKey,
  WebsiteStatus,
} from './lib/scoring';
import { DEFAULT_SETTINGS } from './settings';

const pipelineStageValidator = v.union(
  v.literal('new'),
  v.literal('building_sample'),
  v.literal('outreach_sent'),
  v.literal('chatting'),
  v.literal('zoom_booked'),
  v.literal('claimed_paid'),
  v.literal('archived')
);

const websiteStatusValidator = v.union(
  v.literal('none'),
  v.literal('social_only'),
  v.literal('weak'),
  v.literal('ok')
);

export const listLeads = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);

    const leads = await ctx.db.query('leads').withIndex('by_createdAt').order('desc').collect();
    const allMessages = await ctx.db.query('messages').collect();

    const unreadByLead: Record<string, number> = {};
    const leadsWithMessages = new Set<string>();
    let totalUnread = 0;

    for (const msg of allMessages) {
      const key = String(msg.leadId);
      leadsWithMessages.add(key);
      if (msg.sender === 'client' && !msg.readByOwner) {
        unreadByLead[key] = (unreadByLead[key] ?? 0) + 1;
        totalUnread++;
      }
    }

    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setUTCHours(0, 0, 0, 0);
    const todayTs = startOfToday.getTime();

    let newLeadsToday = 0;
    let followUpsDue = 0;
    let zoomBooked = 0;
    let claimedPaid = 0;

    for (const lead of leads) {
      if (lead.createdAt >= todayTs) newLeadsToday++;
      if (
        lead.followUpAt &&
        lead.followUpAt <= now &&
        lead.pipelineStage !== 'claimed_paid' &&
        lead.pipelineStage !== 'archived'
      ) {
        followUpsDue++;
      }
      if (lead.pipelineStage === 'zoom_booked') zoomBooked++;
      if (lead.pipelineStage === 'claimed_paid') claimedPaid++;
    }

    const dateKey = getTodayDateKey();
    const usage = await ctx.db
      .query('apiUsage')
      .withIndex('by_dateKey', (q) => q.eq('dateKey', dateKey))
      .first();
    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;

    const enrichedLeads = leads.map((lead) => ({
      ...lead,
      unreadCount: unreadByLead[String(lead._id)] ?? 0,
    }));

    return {
      leads: enrichedLeads,
      stats: {
        newLeadsToday,
        followUpsDue,
        activeChats: leadsWithMessages.size,
        unreadCount: totalUnread,
        zoomBooked,
        claimedPaid,
        placesUsedToday: usage?.placesRequests ?? 0,
        dailyPlacesLimit: settings.dailyPlacesLimit,
      },
    };
  },
});

export const getLead = query({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    return await ctx.db.get(args.leadId);
  },
});

export const createManualLead = mutation({
  args: {
    token: v.string(),
    businessName: v.string(),
    niche: v.string(),
    city: v.string(),
    country: v.union(v.literal('US'), v.literal('UK')),
    address: v.optional(v.string()),
    phone: v.optional(v.string()),
    websiteUrl: v.optional(v.string()),
    instagramUrl: v.optional(v.string()),
    facebookUrl: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;
    const now = Date.now();

    const cleanWebsite = args.websiteUrl?.trim() || undefined;
    let websiteStatus: WebsiteStatus = 'none';
    const socialUrls: { instagram?: string; facebook?: string; tiktok?: string } = {};

    if (args.instagramUrl?.trim()) socialUrls.instagram = args.instagramUrl.trim();
    if (args.facebookUrl?.trim()) socialUrls.facebook = args.facebookUrl.trim();

    if (cleanWebsite) {
      const detected = detectSocialDomain(cleanWebsite);
      if (detected.isSocialOnly) {
        websiteStatus = 'social_only';
        if (detected.socialUrls.instagram && !socialUrls.instagram) {
          socialUrls.instagram = detected.socialUrls.instagram;
        }
        if (detected.socialUrls.facebook && !socialUrls.facebook) {
          socialUrls.facebook = detected.socialUrls.facebook;
        }
        if (detected.socialUrls.tiktok) {
          socialUrls.tiktok = detected.socialUrls.tiktok;
        }
      } else {
        websiteStatus = 'weak';
      }
    }

    const auditIssues =
      websiteStatus === 'none'
        ? ['No website listed']
        : websiteStatus === 'social_only'
          ? ['Uses social media link instead of a dedicated website']
          : [];

    const leadScore = computeLeadScore({
      websiteStatus,
      auditIssuesCount: auditIssues.length,
    });

    const slug = generatePreviewSlug(args.businessName);
    const manualPlaceId = `manual-${slug}-${now}`;

    const id = await ctx.db.insert('leads', {
      businessName: args.businessName.trim(),
      niche: args.niche.trim(),
      city: args.city.trim(),
      country: args.country,
      address: args.address?.trim() || `${args.city.trim()}, ${args.country}`,
      phone: args.phone?.trim() || undefined,
      googlePlaceId: manualPlaceId,
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${args.businessName.trim()} ${args.city.trim()}`
      )}`,
      rating: undefined,
      reviewCount: undefined,
      websiteUrl: cleanWebsite,
      websiteStatus,
      socialUrls,
      auditScore: websiteStatus === 'none' ? 0 : websiteStatus === 'social_only' ? 25 : undefined,
      auditIssues,
      leadScore,
      pipelineStage: 'new',
      sampleType: 'none',
      sampleHtml: undefined,
      sampleUrl: undefined,
      offerPrice: args.country === 'UK' ? settings.defaultPriceUK : settings.defaultPriceUS,
      offerNotes:
        'Custom mobile-ready website, domain setup, contact/call buttons, and 14 days of free edits.',
      previewSlug: slug,
      followUpAt: undefined,
      lastContactedAt: undefined,
      notes: args.notes?.trim() || undefined,
      createdAt: now,
      updatedAt: now,
    });

    return id;
  },
});

export const updateLead = mutation({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
    pipelineStage: v.optional(pipelineStageValidator),
    sampleType: v.optional(v.union(v.literal('none'), v.literal('html'), v.literal('url'))),
    sampleHtml: v.optional(v.string()),
    sampleUrl: v.optional(v.string()),
    offerPrice: v.optional(v.string()),
    offerNotes: v.optional(v.string()),
    followUpAt: v.optional(v.union(v.number(), v.null())),
    lastContactedAt: v.optional(v.number()),
    notes: v.optional(v.string()),
    phone: v.optional(v.string()),
    websiteUrl: v.optional(v.string()),
    socialUrls: v.optional(
      v.object({
        instagram: v.optional(v.string()),
        facebook: v.optional(v.string()),
        tiktok: v.optional(v.string()),
      })
    ),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const existing = await ctx.db.get(args.leadId);
    if (!existing) throw new Error('Lead not found.');

    const patch: Record<string, unknown> = { updatedAt: Date.now() };
    if (args.pipelineStage !== undefined) patch.pipelineStage = args.pipelineStage;
    if (args.sampleType !== undefined) patch.sampleType = args.sampleType;
    if (args.sampleHtml !== undefined) patch.sampleHtml = args.sampleHtml;
    if (args.sampleUrl !== undefined) patch.sampleUrl = args.sampleUrl;
    if (args.offerPrice !== undefined) patch.offerPrice = args.offerPrice;
    if (args.offerNotes !== undefined) patch.offerNotes = args.offerNotes;
    if (args.followUpAt !== undefined) {
      patch.followUpAt = args.followUpAt === null ? undefined : args.followUpAt;
    }
    if (args.lastContactedAt !== undefined) patch.lastContactedAt = args.lastContactedAt;
    if (args.notes !== undefined) patch.notes = args.notes;
    if (args.phone !== undefined) patch.phone = args.phone;
    if (args.websiteUrl !== undefined) patch.websiteUrl = args.websiteUrl;
    if (args.socialUrls !== undefined) patch.socialUrls = args.socialUrls;

    await ctx.db.patch(args.leadId, patch);
    return args.leadId;
  },
});

export const markOutreachSent = mutation({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
    followUpDays: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const now = Date.now();
    const days = args.followUpDays ?? 2;
    await ctx.db.patch(args.leadId, {
      pipelineStage: 'outreach_sent',
      lastContactedAt: now,
      followUpAt: now + days * 24 * 60 * 60 * 1000,
      updatedAt: now,
    });
  },
});

export const deleteLead = mutation({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const msgs = await ctx.db
      .query('messages')
      .withIndex('by_leadId_createdAt', (q) => q.eq('leadId', args.leadId))
      .collect();
    for (const msg of msgs) {
      await ctx.db.delete(msg._id);
    }
    await ctx.db.delete(args.leadId);
  },
});

export const upsertDiscoveredLead = internalMutation({
  args: {
    businessName: v.string(),
    niche: v.string(),
    city: v.string(),
    country: v.union(v.literal('US'), v.literal('UK')),
    address: v.string(),
    phone: v.optional(v.string()),
    googlePlaceId: v.string(),
    googleMapsUrl: v.optional(v.string()),
    rating: v.optional(v.number()),
    reviewCount: v.optional(v.number()),
    websiteUrl: v.optional(v.string()),
    websiteStatus: websiteStatusValidator,
    socialUrls: v.object({
      instagram: v.optional(v.string()),
      facebook: v.optional(v.string()),
      tiktok: v.optional(v.string()),
    }),
    auditScore: v.optional(v.number()),
    auditIssues: v.array(v.string()),
    leadScore: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('leads')
      .withIndex('by_googlePlaceId', (q) => q.eq('googlePlaceId', args.googlePlaceId))
      .first();

    if (existing) {
      return { inserted: false, leadId: existing._id };
    }

    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;
    const now = Date.now();
    const previewSlug = generatePreviewSlug(args.businessName);

    const leadId = await ctx.db.insert('leads', {
      ...args,
      pipelineStage: 'new',
      sampleType: 'none',
      sampleHtml: undefined,
      sampleUrl: undefined,
      offerPrice: args.country === 'UK' ? settings.defaultPriceUK : settings.defaultPriceUS,
      offerNotes:
        'Custom mobile-ready website, domain connection, contact/call buttons, and 14 days of free edits.',
      previewSlug,
      followUpAt: undefined,
      lastContactedAt: undefined,
      notes: undefined,
      createdAt: now,
      updatedAt: now,
    });

    return { inserted: true, leadId };
  },
});

export const updateLeadAuditInternal = internalMutation({
  args: {
    leadId: v.id('leads'),
    websiteStatus: websiteStatusValidator,
    socialUrls: v.object({
      instagram: v.optional(v.string()),
      facebook: v.optional(v.string()),
      tiktok: v.optional(v.string()),
    }),
    auditScore: v.optional(v.number()),
    auditIssues: v.array(v.string()),
    leadScore: v.number(),
  },
  handler: async (ctx, args) => {
    const { leadId, ...rest } = args;
    await ctx.db.patch(leadId, {
      ...rest,
      updatedAt: Date.now(),
    });
  },
});

/**
 * Public query strictly scoped to an exact previewSlug.
 * Never returns internal CRM fields or other leads.
 */
export const getLeadBySlugPublic = query({
  args: { previewSlug: v.string() },
  handler: async (ctx, args) => {
    const slug = args.previewSlug.trim();
    if (!slug) return null;

    const lead = await ctx.db
      .query('leads')
      .withIndex('by_previewSlug', (q) => q.eq('previewSlug', slug))
      .first();

    if (!lead || lead.pipelineStage === 'archived') {
      return null;
    }

    const settings = (await ctx.db.query('settings').first()) ?? DEFAULT_SETTINGS;

    return {
      businessName: lead.businessName,
      niche: lead.niche,
      city: lead.city,
      country: lead.country,
      sampleType: lead.sampleType,
      sampleHtml: lead.sampleType === 'html' ? lead.sampleHtml : undefined,
      sampleUrl: lead.sampleType === 'url' ? lead.sampleUrl : undefined,
      offerPrice:
        lead.offerPrice ??
        (lead.country === 'UK' ? settings.defaultPriceUK : settings.defaultPriceUS),
      offerNotes: lead.offerNotes,
      previewSlug: lead.previewSlug,
      brandName: settings.brandName,
      ownerName: settings.ownerName,
      defaultZoomUrl: settings.defaultZoomUrl,
    };
  },
});
