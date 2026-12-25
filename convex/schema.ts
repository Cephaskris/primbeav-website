import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  leads: defineTable({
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
    websiteStatus: v.union(
      v.literal('none'),
      v.literal('social_only'),
      v.literal('weak'),
      v.literal('ok')
    ),
    socialUrls: v.object({
      instagram: v.optional(v.string()),
      facebook: v.optional(v.string()),
      tiktok: v.optional(v.string()),
    }),
    auditScore: v.optional(v.number()),
    auditIssues: v.array(v.string()),
    leadScore: v.number(),
    pipelineStage: v.union(
      v.literal('new'),
      v.literal('building_sample'),
      v.literal('outreach_sent'),
      v.literal('chatting'),
      v.literal('zoom_booked'),
      v.literal('claimed_paid'),
      v.literal('archived')
    ),
    sampleType: v.union(v.literal('none'), v.literal('html'), v.literal('url')),
    sampleHtml: v.optional(v.string()),
    sampleUrl: v.optional(v.string()),
    offerPrice: v.optional(v.string()),
    offerNotes: v.optional(v.string()),
    previewSlug: v.string(),
    followUpAt: v.optional(v.number()),
    lastContactedAt: v.optional(v.number()),
    notes: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_googlePlaceId', ['googlePlaceId'])
    .index('by_previewSlug', ['previewSlug'])
    .index('by_pipelineStage', ['pipelineStage'])
    .index('by_createdAt', ['createdAt']),

  messages: defineTable({
    leadId: v.id('leads'),
    sender: v.union(v.literal('owner'), v.literal('client'), v.literal('system')),
    type: v.union(v.literal('text'), v.literal('zoom_invite')),
    body: v.string(),
    zoomUrl: v.optional(v.string()),
    zoomLabel: v.optional(v.string()),
    readByOwner: v.boolean(),
    createdAt: v.number(),
  })
    .index('by_leadId_createdAt', ['leadId', 'createdAt'])
    .index('by_createdAt', ['createdAt'])
    .index('by_unread', ['readByOwner', 'sender']),

  searchJobs: defineTable({
    niche: v.string(),
    city: v.string(),
    country: v.union(v.literal('US'), v.literal('UK')),
    active: v.boolean(),
    lastRunAt: v.optional(v.number()),
    lastResultCount: v.optional(v.number()),
  }),

  apiUsage: defineTable({
    dateKey: v.string(),
    placesRequests: v.number(),
  }).index('by_dateKey', ['dateKey']),

  settings: defineTable({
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
  }),
});
