import type { CountryCode, CrmSettings, Lead, PipelineStage, WebsiteStatus } from './convexApi';

export const PIPELINE_STAGES: {
  key: PipelineStage;
  label: string;
  shortLabel: string;
  accent: string;
}[] = [
  { key: 'new', label: 'New', shortLabel: 'New', accent: '#ffbc00' },
  { key: 'building_sample', label: 'Building Sample', shortLabel: 'Building', accent: '#60a5fa' },
  { key: 'outreach_sent', label: 'Outreach Sent', shortLabel: 'Outreach', accent: '#c084fc' },
  { key: 'chatting', label: 'Chatting', shortLabel: 'Chatting', accent: '#34d399' },
  { key: 'zoom_booked', label: 'Zoom Booked', shortLabel: 'Zoom', accent: '#38bdf8' },
  { key: 'claimed_paid', label: 'Claimed / Paid', shortLabel: 'Claimed', accent: '#4ade80' },
  { key: 'archived', label: 'Archived', shortLabel: 'Archived', accent: '#74777f' },
];

export const WEBSITE_STATUS_META: Record<
  WebsiteStatus,
  { label: string; color: string; bg: string }
> = {
  none: {
    label: 'No Website',
    color: '#ffbc00',
    bg: 'rgba(255, 188, 0, 0.14)',
  },
  social_only: {
    label: 'Social-Only',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.14)',
  },
  weak: {
    label: 'Needs Better Site',
    color: '#fb923c',
    bg: 'rgba(251, 146, 60, 0.14)',
  },
  ok: {
    label: 'Site OK',
    color: '#74777f',
    bg: 'rgba(116, 119, 127, 0.14)',
  },
};

export function getStageMeta(stage: PipelineStage) {
  return PIPELINE_STAGES.find((s) => s.key === stage) ?? PIPELINE_STAGES[0];
}

export function getPreviewUrl(slug: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/p/${slug}`;
  }
  return `/p/${slug}`;
}

export function buildAntigravityBrief(lead: Lead): string {
  const folderSlug =
    lead.businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'client-site';

  const issuesText =
    lead.auditIssues.length > 0
      ? lead.auditIssues.map((i) => `- ${i}`).join('\n')
      : '- No existing website issues logged';

  return [
    `Build a standalone HTML, CSS, and JavaScript website for "${lead.businessName}" inside the folder \`build-templates/${folderSlug}/\`.`,
    '',
    'Business Details:',
    `- Business Name: ${lead.businessName}`,
    `- Industry / Niche: ${lead.niche}`,
    `- Location: ${lead.city} (${lead.country})`,
    `- Address: ${lead.address}`,
    lead.phone ? `- Phone: ${lead.phone}` : '- Phone: (include placeholder tap-to-call button)',
    lead.rating
      ? `- Google Rating: ${lead.rating}★ (${lead.reviewCount ?? 0} reviews)`
      : '- Google Rating: Trusted local business',
    `- Current Website Status: ${WEBSITE_STATUS_META[lead.websiteStatus].label}`,
    lead.websiteUrl ? `- Current URL: ${lead.websiteUrl}` : '',
    '',
    'Issues to Fix / Opportunity:',
    issuesText,
    '',
    'Folder & Output Requirements:',
    `- Create \`build-templates/${folderSlug}/index.html\`, \`build-templates/${folderSlug}/styles.css\`, and \`build-templates/${folderSlug}/script.js\` using relative paths (\`./styles.css\`, \`./script.js\`) so the folder can be extracted and hosted anywhere.`,
    `- After building, run \`npm run template:bundle -- ${folderSlug}\` to generate \`build-templates/${folderSlug}/_preview.html\` for uploading into the Primbeav CRM client preview portal.`,
    '- Mobile-first responsive layout with proper viewport meta tag, fast load, and clear tap-to-call + booking/quote CTA above the fold.',
    '- Tailored hero headline, trust bar highlighting their Google rating/reviews, 3-6 core services for their niche, customer review cards, service area section, and interactive contact/quote form.',
    '- Premium, modern aesthetic tailored to their local industry (not generic template copy).',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildOutreachMessage(lead: Lead, settings: CrmSettings | undefined): string {
  const brandName = settings?.brandName ?? 'Primbeav Services';
  const ownerName = settings?.ownerName ?? 'Cephas Chris';
  const offerPrice =
    lead.offerPrice ||
    (lead.country === 'UK'
      ? settings?.defaultPriceUK ?? '£399'
      : settings?.defaultPriceUS ?? '$499');
  const previewLink = getPreviewUrl(lead.previewSlug);
  const auditSummary =
    lead.auditIssues.length > 0
      ? lead.auditIssues.slice(0, 2).join(' and ').toLowerCase()
      : 'mobile usability and speed';

  const templateKey =
    lead.websiteStatus === 'none'
      ? 'no_website'
      : lead.websiteStatus === 'social_only'
        ? 'social_only'
        : 'weak_website';

  const template =
    settings?.outreachTemplates[templateKey] ??
    `Hi {{businessName}} team — I'm {{ownerName}} from {{brandName}}. I built a custom website preview for {{businessName}} in {{city}}:\n\n{{previewLink}}\n\nReply right inside the page chat if you'd like any edits. You can claim it live for {{offerPrice}}.`;

  return template
    .split('{{businessName}}').join(lead.businessName)
    .split('{{ownerName}}').join(ownerName)
    .split('{{brandName}}').join(brandName)
    .split('{{city}}').join(lead.city)
    .split('{{niche}}').join(lead.niche)
    .split('{{offerPrice}}').join(offerPrice)
    .split('{{previewLink}}').join(previewLink)
    .split('{{auditSummary}}').join(auditSummary);
}

export function formatInternationalPhone(
  phone: string | undefined,
  country: CountryCode
): string {
  if (!phone) return '';
  let cleaned = phone.trim();
  if (!cleaned) return '';

  // Remove optional "(0)" trunk prefix after country code, e.g. "+44 (0) 161 635 0446"
  cleaned = cleaned.replace(/\(\s*0\s*\)/g, '');

  // Convert leading "00" international prefix to "+"
  if (cleaned.startsWith('00')) {
    cleaned = `+${cleaned.slice(2)}`;
  }

  const hasPlus = cleaned.startsWith('+');
  const digits = cleaned.replace(/[^0-9]/g, '');
  if (!digits) return '';

  if (hasPlus) {
    return `+${digits}`;
  }

  if (country === 'UK') {
    if (digits.startsWith('44') && digits.length >= 11) {
      return `+${digits}`;
    }
    if (digits.startsWith('0')) {
      return `+44${digits.slice(1)}`;
    }
    return `+44${digits}`;
  }

  // US (+1)
  if (digits.startsWith('1') && digits.length === 11) {
    return `+${digits}`;
  }
  return `+1${digits}`;
}

export function cleanPhoneForWhatsApp(phone: string | undefined, country: CountryCode): string {
  const e164 = formatInternationalPhone(phone, country);
  return e164 ? e164.replace(/^\+/, '') : '';
}

export function formatRelativeTime(ts: number | undefined): string {
  if (!ts) return '—';
  const diff = Date.now() - ts;
  const abs = Math.abs(diff);
  const mins = Math.round(abs / 60000);
  const hours = Math.round(abs / 3600000);
  const days = Math.round(abs / 86400000);

  if (abs < 60000) return 'just now';
  if (mins < 60) return diff >= 0 ? `${mins}m ago` : `in ${mins}m`;
  if (hours < 24) return diff >= 0 ? `${hours}h ago` : `in ${hours}h`;
  return diff >= 0 ? `${days}d ago` : `in ${days}d`;
}

export function formatDateTimeInput(ts: number | undefined): string {
  if (!ts) return '';
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}
