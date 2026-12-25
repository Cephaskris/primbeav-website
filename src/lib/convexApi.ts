import { makeFunctionReference } from 'convex/server';

export type CountryCode = 'US' | 'UK';
export type WebsiteStatus = 'none' | 'social_only' | 'weak' | 'ok';
export type PipelineStage =
  | 'new'
  | 'building_sample'
  | 'outreach_sent'
  | 'chatting'
  | 'zoom_booked'
  | 'claimed_paid'
  | 'archived';
export type SampleType = 'none' | 'html' | 'url';

export interface Lead {
  _id: string;
  businessName: string;
  niche: string;
  city: string;
  country: CountryCode;
  address: string;
  phone?: string;
  googlePlaceId: string;
  googleMapsUrl?: string;
  rating?: number;
  reviewCount?: number;
  websiteUrl?: string;
  websiteStatus: WebsiteStatus;
  socialUrls: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  auditScore?: number;
  auditIssues: string[];
  leadScore: number;
  pipelineStage: PipelineStage;
  sampleType: SampleType;
  sampleHtml?: string;
  sampleUrl?: string;
  offerPrice?: string;
  offerNotes?: string;
  previewSlug: string;
  followUpAt?: number;
  lastContactedAt?: number;
  notes?: string;
  createdAt: number;
  updatedAt: number;
  unreadCount?: number;
}

export interface DashboardStats {
  newLeadsToday: number;
  followUpsDue: number;
  activeChats: number;
  unreadCount: number;
  zoomBooked: number;
  claimedPaid: number;
  placesUsedToday: number;
  dailyPlacesLimit: number;
}

export interface LeadMessage {
  _id: string;
  leadId?: string;
  sender: 'owner' | 'client' | 'system';
  type: 'text' | 'zoom_invite';
  body: string;
  zoomUrl?: string;
  zoomLabel?: string;
  readByOwner?: boolean;
  createdAt: number;
}

export interface InboxThread {
  leadId: string;
  businessName: string;
  city: string;
  country: CountryCode;
  niche: string;
  pipelineStage: PipelineStage;
  previewSlug: string;
  offerPrice?: string;
  unreadCount: number;
  totalMessages: number;
  latestMessage: {
    body: string;
    sender: 'owner' | 'client' | 'system';
    type: 'text' | 'zoom_invite';
    createdAt: number;
  };
}

export interface SearchJob {
  _id: string;
  niche: string;
  city: string;
  country: CountryCode;
  active: boolean;
  lastRunAt?: number;
  lastResultCount?: number;
}

export interface CrmSettings {
  _id?: string;
  brandName: string;
  ownerName: string;
  defaultPriceUS: string;
  defaultPriceUK: string;
  defaultZoomUrl: string;
  dailyPlacesLimit: number;
  outreachTemplates: {
    no_website: string;
    social_only: string;
    weak_website: string;
  };
}

export interface DailyUsage {
  dateKey: string;
  placesRequests: number;
  dailyPlacesLimit: number;
}

export interface PublicPreview {
  businessName: string;
  niche: string;
  city: string;
  country: CountryCode;
  sampleType: SampleType;
  sampleHtml?: string;
  sampleUrl?: string;
  offerPrice: string;
  offerNotes?: string;
  previewSlug: string;
  brandName: string;
  ownerName: string;
  defaultZoomUrl: string;
}

export const convexApi = {
  leads: {
    listLeads: makeFunctionReference<
      'query',
      { token: string },
      { leads: Lead[]; stats: DashboardStats }
    >('leads:listLeads'),
    getLead: makeFunctionReference<'query', { token: string; leadId: string }, Lead | null>(
      'leads:getLead'
    ),
    createManualLead: makeFunctionReference<
      'mutation',
      {
        token: string;
        businessName: string;
        niche: string;
        city: string;
        country: CountryCode;
        address?: string;
        phone?: string;
        websiteUrl?: string;
        instagramUrl?: string;
        facebookUrl?: string;
        notes?: string;
      },
      string
    >('leads:createManualLead'),
    updateLead: makeFunctionReference<
      'mutation',
      {
        token: string;
        leadId: string;
        pipelineStage?: PipelineStage;
        sampleType?: SampleType;
        sampleHtml?: string;
        sampleUrl?: string;
        offerPrice?: string;
        offerNotes?: string;
        followUpAt?: number | null;
        lastContactedAt?: number;
        notes?: string;
        phone?: string;
        websiteUrl?: string;
        socialUrls?: { instagram?: string; facebook?: string; tiktok?: string };
      },
      string
    >('leads:updateLead'),
    markOutreachSent: makeFunctionReference<
      'mutation',
      { token: string; leadId: string; followUpDays?: number },
      null
    >('leads:markOutreachSent'),
    deleteLead: makeFunctionReference<'mutation', { token: string; leadId: string }, null>(
      'leads:deleteLead'
    ),
    getLeadBySlugPublic: makeFunctionReference<
      'query',
      { previewSlug: string },
      PublicPreview | null
    >('leads:getLeadBySlugPublic'),
  },
  messages: {
    listInboxThreads: makeFunctionReference<'query', { token: string }, InboxThread[]>(
      'messages:listInboxThreads'
    ),
    listLeadMessages: makeFunctionReference<
      'query',
      { token: string; leadId: string },
      LeadMessage[]
    >('messages:listLeadMessages'),
    sendOwnerMessage: makeFunctionReference<
      'mutation',
      {
        token: string;
        leadId: string;
        type: 'text' | 'zoom_invite';
        body: string;
        zoomUrl?: string;
        zoomLabel?: string;
      },
      string
    >('messages:sendOwnerMessage'),
    markThreadRead: makeFunctionReference<'mutation', { token: string; leadId: string }, null>(
      'messages:markThreadRead'
    ),
    listPublicMessages: makeFunctionReference<
      'query',
      { previewSlug: string },
      LeadMessage[]
    >('messages:listPublicMessages'),
    sendClientMessage: makeFunctionReference<
      'mutation',
      { previewSlug: string; body: string },
      string
    >('messages:sendClientMessage'),
  },
  finder: {
    listSearchJobs: makeFunctionReference<'query', { token: string }, SearchJob[]>(
      'finder:listSearchJobs'
    ),
    createSearchJob: makeFunctionReference<
      'mutation',
      { token: string; niche: string; city: string; country: CountryCode },
      string
    >('finder:createSearchJob'),
    toggleSearchJob: makeFunctionReference<
      'mutation',
      { token: string; jobId: string; active: boolean },
      null
    >('finder:toggleSearchJob'),
    deleteSearchJob: makeFunctionReference<'mutation', { token: string; jobId: string }, null>(
      'finder:deleteSearchJob'
    ),
    runSearchNow: makeFunctionReference<
      'action',
      { token: string; niche: string; city: string; country: CountryCode; jobId?: string },
      {
        discovered: number;
        inserted: number;
        skippedDuplicates: number;
        placesUsedToday: number;
        dailyPlacesLimit: number;
      }
    >('finder:runSearchNow'),
    auditLeadWebsite: makeFunctionReference<
      'action',
      {
        token: string;
        leadId: string;
        websiteUrl?: string;
        rating?: number;
        reviewCount?: number;
      },
      {
        websiteStatus: WebsiteStatus;
        auditScore: number;
        auditIssues: string[];
        leadScore: number;
      }
    >('finder:auditLeadWebsite'),
  },
  settings: {
    getSettings: makeFunctionReference<'query', { token: string }, CrmSettings>(
      'settings:getSettings'
    ),
    updateSettings: makeFunctionReference<
      'mutation',
      {
        token: string;
        brandName: string;
        ownerName: string;
        defaultPriceUS: string;
        defaultPriceUK: string;
        defaultZoomUrl: string;
        dailyPlacesLimit: number;
        outreachTemplates: {
          no_website: string;
          social_only: string;
          weak_website: string;
        };
      },
      string
    >('settings:updateSettings'),
    getDailyUsage: makeFunctionReference<'query', { token: string }, DailyUsage>(
      'settings:getDailyUsage'
    ),
    loadDemoData: makeFunctionReference<'mutation', { token: string }, { insertedLeads: number }>(
      'settings:loadDemoData'
    ),
  },
};
