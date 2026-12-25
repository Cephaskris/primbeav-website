import { mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { requireAdmin } from './lib/auth';

export const listInboxThreads = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);

    const allMessages = await ctx.db
      .query('messages')
      .withIndex('by_createdAt')
      .order('desc')
      .collect();

    const byLead = new Map<
      string,
      {
        latestMessage: (typeof allMessages)[number];
        unreadCount: number;
        totalMessages: number;
      }
    >();

    for (const msg of allMessages) {
      const key = String(msg.leadId);
      const existing = byLead.get(key);
      if (!existing) {
        byLead.set(key, {
          latestMessage: msg,
          unreadCount: msg.sender === 'client' && !msg.readByOwner ? 1 : 0,
          totalMessages: 1,
        });
      } else {
        existing.totalMessages++;
        if (msg.sender === 'client' && !msg.readByOwner) {
          existing.unreadCount++;
        }
      }
    }

    const threads = [];
    for (const [, info] of byLead.entries()) {
      const lead = await ctx.db.get(info.latestMessage.leadId);
      if (!lead) continue;
      threads.push({
        leadId: lead._id,
        businessName: lead.businessName,
        city: lead.city,
        country: lead.country,
        niche: lead.niche,
        pipelineStage: lead.pipelineStage,
        previewSlug: lead.previewSlug,
        offerPrice: lead.offerPrice,
        unreadCount: info.unreadCount,
        totalMessages: info.totalMessages,
        latestMessage: {
          body: info.latestMessage.body,
          sender: info.latestMessage.sender,
          type: info.latestMessage.type,
          createdAt: info.latestMessage.createdAt,
        },
      });
    }

    return threads;
  },
});

export const listLeadMessages = query({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    return await ctx.db
      .query('messages')
      .withIndex('by_leadId_createdAt', (q) => q.eq('leadId', args.leadId))
      .order('asc')
      .collect();
  },
});

export const sendOwnerMessage = mutation({
  args: {
    token: v.string(),
    leadId: v.id('leads'),
    type: v.union(v.literal('text'), v.literal('zoom_invite')),
    body: v.string(),
    zoomUrl: v.optional(v.string()),
    zoomLabel: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(args.token);
    const trimmed = args.body.trim();
    if (!trimmed) throw new Error('Message cannot be empty.');

    const lead = await ctx.db.get(args.leadId);
    if (!lead) throw new Error('Lead not found.');

    const now = Date.now();

    // Mark any unread client messages in this thread as read
    const msgs = await ctx.db
      .query('messages')
      .withIndex('by_leadId_createdAt', (q) => q.eq('leadId', args.leadId))
      .collect();
    for (const msg of msgs) {
      if (msg.sender === 'client' && !msg.readByOwner) {
        await ctx.db.patch(msg._id, { readByOwner: true });
      }
    }

    const msgId = await ctx.db.insert('messages', {
      leadId: args.leadId,
      sender: 'owner',
      type: args.type,
      body: trimmed,
      zoomUrl: args.type === 'zoom_invite' ? args.zoomUrl?.trim() : undefined,
      zoomLabel:
        args.type === 'zoom_invite'
          ? args.zoomLabel?.trim() || '15-min Website Walkthrough on Zoom'
          : undefined,
      readByOwner: true,
      createdAt: now,
    });

    await ctx.db.patch(args.leadId, {
      lastContactedAt: now,
      updatedAt: now,
    });

    return msgId;
  },
});

export const markThreadRead = mutation({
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
      if (msg.sender === 'client' && !msg.readByOwner) {
        await ctx.db.patch(msg._id, { readByOwner: true });
      }
    }
  },
});

/**
 * Public query strictly scoped to a single previewSlug.
 */
export const listPublicMessages = query({
  args: { previewSlug: v.string() },
  handler: async (ctx, args) => {
    const slug = args.previewSlug.trim();
    if (!slug) return [];

    const lead = await ctx.db
      .query('leads')
      .withIndex('by_previewSlug', (q) => q.eq('previewSlug', slug))
      .first();

    if (!lead || lead.pipelineStage === 'archived') {
      return [];
    }

    const msgs = await ctx.db
      .query('messages')
      .withIndex('by_leadId_createdAt', (q) => q.eq('leadId', lead._id))
      .order('asc')
      .collect();

    return msgs.map((m) => ({
      _id: m._id,
      sender: m.sender,
      type: m.type,
      body: m.body,
      zoomUrl: m.zoomUrl,
      zoomLabel: m.zoomLabel,
      createdAt: m.createdAt,
    }));
  },
});

/**
 * Public mutation strictly scoped to a single previewSlug.
 * Automatically moves lead stage to "chatting" on first client reply.
 */
export const sendClientMessage = mutation({
  args: {
    previewSlug: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const slug = args.previewSlug.trim();
    const body = args.body.trim();
    if (!slug || !body) {
      throw new Error('Message cannot be empty.');
    }
    if (body.length > 2000) {
      throw new Error('Message is too long (max 2000 characters).');
    }

    const lead = await ctx.db
      .query('leads')
      .withIndex('by_previewSlug', (q) => q.eq('previewSlug', slug))
      .first();

    if (!lead || lead.pipelineStage === 'archived') {
      throw new Error('Preview not found.');
    }

    const now = Date.now();
    const id = await ctx.db.insert('messages', {
      leadId: lead._id,
      sender: 'client',
      type: 'text',
      body,
      readByOwner: false,
      createdAt: now,
    });

    const stageNeedsAdvance =
      lead.pipelineStage === 'new' ||
      lead.pipelineStage === 'building_sample' ||
      lead.pipelineStage === 'outreach_sent';

    await ctx.db.patch(lead._id, {
      ...(stageNeedsAdvance ? { pipelineStage: 'chatting' as const } : {}),
      updatedAt: now,
    });

    return id;
  },
});
