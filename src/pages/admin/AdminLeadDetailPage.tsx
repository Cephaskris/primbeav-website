import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAction, useMutation, useQuery } from 'convex/react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  AtSign,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  RefreshCw,
  Send,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { convexApi, PipelineStage, SampleType } from '../../lib/convexApi';
import {
  buildAntigravityBrief,
  buildOutreachMessage,
  cleanPhoneForWhatsApp,
  formatDateTimeInput,
  formatInternationalPhone,
  formatRelativeTime,
  getPreviewUrl,
  PIPELINE_STAGES,
  WEBSITE_STATUS_META,
} from '../../lib/crmHelpers';

export function AdminLeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAdminAuth();

  const lead = useQuery(
    convexApi.leads.getLead,
    token && id ? { token, leadId: id } : 'skip'
  );
  const settings = useQuery(
    convexApi.settings.getSettings,
    token ? { token } : 'skip'
  );

  const updateLead = useMutation(convexApi.leads.updateLead);
  const markOutreachSent = useMutation(convexApi.leads.markOutreachSent);
  const deleteLead = useMutation(convexApi.leads.deleteLead);
  const auditLeadWebsite = useAction(convexApi.finder.auditLeadWebsite);

  // Sample hosting & offer state
  const [sampleMode, setSampleMode] = useState<'html' | 'url'>('html');
  const [sampleHtml, setSampleHtml] = useState('');
  const [sampleUrl, setSampleUrl] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [offerNotes, setOfferNotes] = useState('');
  const [notes, setNotes] = useState('');
  const [followUpInput, setFollowUpInput] = useState('');
  const [instagramInput, setInstagramInput] = useState('');
  const [facebookInput, setFacebookInput] = useState('');

  const [outreachText, setOutreachText] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savingSample, setSavingSample] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);
  const [auditing, setAuditing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!lead) return;
    setSampleMode(lead.sampleType === 'url' ? 'url' : 'html');
    setSampleHtml(lead.sampleHtml ?? '');
    setSampleUrl(lead.sampleUrl ?? '');
    setOfferPrice(
      lead.offerPrice ??
        (lead.country === 'UK'
          ? settings?.defaultPriceUK ?? '£399'
          : settings?.defaultPriceUS ?? '$499')
    );
    setOfferNotes(lead.offerNotes ?? '');
    setNotes(lead.notes ?? '');
    setFollowUpInput(formatDateTimeInput(lead.followUpAt));
    setInstagramInput(lead.socialUrls.instagram ?? '');
    setFacebookInput(lead.socialUrls.facebook ?? '');
  }, [lead?._id, lead?.updatedAt, settings?.defaultPriceUK, settings?.defaultPriceUS]);

  const generatedOutreach = useMemo(() => {
    if (!lead) return '';
    return buildOutreachMessage(lead, settings);
  }, [lead, settings]);

  useEffect(() => {
    if (generatedOutreach) {
      setOutreachText(generatedOutreach);
    }
  }, [generatedOutreach]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const copyText = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(label);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      showToast('Copy failed — please copy manually.');
    }
  };

  if (lead === undefined) {
    return (
      <div style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
        <span className="eyebrow">Loading lead…</span>
      </div>
    );
  }

  if (lead === null) {
    return (
      <div className="hero-panel" style={{ padding: 36, display: 'grid', gap: 14 }}>
        <h1 className="type-h3">Lead not found</h1>
        <Link to="/admin" className="crm-btn" style={{ width: 'fit-content' }}>
          <ArrowLeft size={14} /> Back to Pipeline
        </Link>
      </div>
    );
  }

  const statusMeta = WEBSITE_STATUS_META[lead.websiteStatus];
  const previewLink = getPreviewUrl(lead.previewSlug);
  const intlPhone = formatInternationalPhone(lead.phone, lead.country);
  const waPhone = cleanPhoneForWhatsApp(lead.phone, lead.country);
  const countryDialCode = lead.country === 'UK' ? '+44' : '+1';
  const igSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `site:instagram.com "${lead.businessName}" ${lead.city}`
  )}`;
  const fbSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `site:facebook.com "${lead.businessName}" ${lead.city}`
  )}`;
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `"${lead.businessName}" ${lead.city}`
  )}`;

  const handleHtmlUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setSampleMode('html');
    setSampleHtml(text);
    showToast(`Loaded ${file.name}`);
  };

  const handleSaveSample = async () => {
    if (!token) return;
    setSavingSample(true);
    try {
      const nextSampleType: SampleType =
        sampleMode === 'html'
          ? sampleHtml.trim()
            ? 'html'
            : 'none'
          : sampleUrl.trim()
            ? 'url'
            : 'none';

      await updateLead({
        token,
        leadId: lead._id,
        sampleType: nextSampleType,
        sampleHtml: sampleMode === 'html' ? sampleHtml : lead.sampleHtml,
        sampleUrl: sampleMode === 'url' ? sampleUrl.trim() : lead.sampleUrl,
        offerPrice: offerPrice.trim(),
        offerNotes: offerNotes.trim(),
      });
      showToast('Sample preview & offer saved.');
    } finally {
      setSavingSample(false);
    }
  };

  const handleSaveMeta = async () => {
    if (!token) return;
    setSavingNotes(true);
    try {
      const followUpTs = followUpInput ? new Date(followUpInput).getTime() : null;
      await updateLead({
        token,
        leadId: lead._id,
        notes,
        followUpAt: Number.isNaN(followUpTs) ? null : followUpTs,
        socialUrls: {
          instagram: instagramInput.trim() || undefined,
          facebook: facebookInput.trim() || undefined,
          tiktok: lead.socialUrls.tiktok,
        },
      });
      showToast('Lead notes & follow-up saved.');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleStageChange = async (stage: PipelineStage) => {
    if (!token) return;
    await updateLead({ token, leadId: lead._id, pipelineStage: stage });
    showToast('Pipeline stage updated.');
  };

  const handleMarkOutreachSent = async () => {
    if (!token) return;
    await markOutreachSent({ token, leadId: lead._id, followUpDays: 2 });
    showToast('Marked Outreach Sent + scheduled 2-day follow-up.');
  };

  const handleReAudit = async () => {
    if (!token) return;
    setAuditing(true);
    try {
      await auditLeadWebsite({
        token,
        leadId: lead._id,
        websiteUrl: lead.websiteUrl,
        rating: lead.rating,
        reviewCount: lead.reviewCount,
      });
      showToast('Website audit refreshed.');
    } finally {
      setAuditing(false);
    }
  };

  const handleDelete = async () => {
    if (!token) return;
    if (!window.confirm(`Delete "${lead.businessName}" and all its chat messages?`)) return;
    await deleteLead({ token, leadId: lead._id });
    navigate('/admin', { replace: true });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <Link to="/admin" className="crm-btn crm-btn-sm">
          <ArrowLeft size={14} /> Back to Pipeline
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {toast && (
            <span
              className="crm-badge"
              style={{
                backgroundColor: 'rgba(52, 211, 153, 0.16)',
                color: '#34d399',
                border: '1px solid rgba(52, 211, 153, 0.3)',
              }}
            >
              <CheckCircle2 size={12} /> {toast}
            </span>
          )}
          <select
            className="crm-select"
            style={{ width: 170, padding: '8px 12px', fontSize: 12 }}
            value={lead.pipelineStage}
            onChange={(e) => void handleStageChange(e.target.value as PipelineStage)}
          >
            {PIPELINE_STAGES.map((s) => (
              <option key={s.key} value={s.key}>
                Stage: {s.label}
              </option>
            ))}
          </select>

          <Link to={`/admin/inbox?leadId=${lead._id}`} className="crm-btn crm-btn-sm">
            <MessageSquare size={14} /> Open Chat
          </Link>

          <button
            type="button"
            className="crm-btn crm-btn-sm crm-btn-danger"
            onClick={() => void handleDelete()}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Business Overview Panel */}
      <div className="hero-panel" style={{ padding: 'clamp(20px, 3vw, 28px)', display: 'grid', gap: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                className="crm-badge"
                style={{ backgroundColor: statusMeta.bg, color: statusMeta.color }}
              >
                {statusMeta.label}
              </span>
              <span
                className="crm-badge"
                style={{
                  backgroundColor: 'rgba(255, 188, 0, 0.14)',
                  color: 'var(--brand-yellow)',
                }}
              >
                Lead Score: {lead.leadScore}/100
              </span>
              {typeof lead.auditScore === 'number' && (
                <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                  Audit Score: {lead.auditScore}/100
                </span>
              )}
            </div>

            <h1 className="type-h2-md">{lead.businessName}</h1>
            <p className="type-small" style={{ color: 'var(--text-secondary)' }}>
              {lead.niche} · {lead.address} ({lead.country})
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="crm-btn crm-btn-primary"
              onClick={() =>
                void copyText(
                  'brief',
                  buildAntigravityBrief(lead),
                  'Antigravity Design Brief copied!'
                )
              }
            >
              {copiedKey === 'brief' ? <Check size={14} /> : <Sparkles size={14} />}
              Copy Antigravity Design Brief
            </button>
            <button
              type="button"
              className="crm-btn"
              disabled={auditing}
              onClick={() => void handleReAudit()}
            >
              <RefreshCw size={14} />
              {auditing ? 'Auditing…' : 'Run $0 Audit'}
            </button>
          </div>
        </div>

        {/* Contact & Links Row */}
        <div
          className="hairline-t"
          style={{
            paddingTop: 16,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            alignItems: 'center',
          }}
        >
          {lead.phone && (
            <a href={`tel:${intlPhone}`} className="crm-btn crm-btn-sm">
              <Phone size={13} /> {intlPhone || lead.phone}
            </a>
          )}
          {lead.rating && (
            <span className="crm-btn crm-btn-sm" style={{ cursor: 'default' }}>
              <Star size={13} fill="#ffbc00" color="#ffbc00" /> {lead.rating.toFixed(1)} (
              {lead.reviewCount ?? 0} reviews)
            </span>
          )}
          {lead.googleMapsUrl && (
            <a
              href={lead.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="crm-btn crm-btn-sm"
            >
              <MapPin size={13} /> Google Maps
            </a>
          )}
          {lead.websiteUrl && (
            <a
              href={
                lead.websiteUrl.startsWith('http')
                  ? lead.websiteUrl
                  : `https://${lead.websiteUrl}`
              }
              target="_blank"
              rel="noreferrer"
              className="crm-btn crm-btn-sm"
            >
              <Globe size={13} /> Current Site
            </a>
          )}
          {lead.socialUrls.instagram ? (
            <a
              href={lead.socialUrls.instagram}
              target="_blank"
              rel="noreferrer"
              className="crm-btn crm-btn-sm"
            >
              <AtSign size={13} /> Instagram
            </a>
          ) : (
            <a href={igSearchUrl} target="_blank" rel="noreferrer" className="crm-btn crm-btn-sm">
              <AtSign size={13} /> Find IG
            </a>
          )}
          {lead.socialUrls.facebook ? (
            <a
              href={lead.socialUrls.facebook}
              target="_blank"
              rel="noreferrer"
              className="crm-btn crm-btn-sm"
            >
              <ExternalLink size={13} /> Facebook
            </a>
          ) : (
            <a href={fbSearchUrl} target="_blank" rel="noreferrer" className="crm-btn crm-btn-sm">
              <ExternalLink size={13} /> Find FB
            </a>
          )}
          <a href={googleSearchUrl} target="_blank" rel="noreferrer" className="crm-btn crm-btn-sm">
            Google Search ↗
          </a>
        </div>

        {/* Audit Issues */}
        {lead.auditIssues.length > 0 && (
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              backgroundColor: 'var(--bg-obsidian)',
              border: '1px solid var(--border-hairline)',
              display: 'grid',
              gap: 8,
            }}
          >
            <span className="type-mono" style={{ color: '#fb923c', fontSize: 11 }}>
              Detected Website Issues
            </span>
            <ul style={{ paddingLeft: 18, display: 'grid', gap: 4, color: 'var(--text-secondary)', fontSize: 14 }}>
              {lead.auditIssues.map((issue, idx) => (
                <li key={idx}>{issue}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Main 2-Column Workspace */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Left: Dual Sample Hosting & Offer Panel */}
        <div className="crm-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="eyebrow">Sample Hosting</span>
              <h2 className="type-h4" style={{ marginTop: 4 }}>
                Client Preview &amp; Offer
              </h2>
            </div>

            <div
              style={{
                display: 'inline-flex',
                padding: 3,
                borderRadius: 10,
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-obsidian)',
              }}
            >
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                style={{
                  border: 'none',
                  backgroundColor: sampleMode === 'html' ? 'var(--brand-yellow)' : 'transparent',
                  color: sampleMode === 'html' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
                }}
                onClick={() => setSampleMode('html')}
              >
                <Code2 size={13} /> Paste HTML
              </button>
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                style={{
                  border: 'none',
                  backgroundColor: sampleMode === 'url' ? 'var(--brand-yellow)' : 'transparent',
                  color: sampleMode === 'url' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
                }}
                onClick={() => setSampleMode('url')}
              >
                <Globe size={13} /> Live URL
              </button>
            </div>
          </div>

          {sampleMode === 'html' ? (
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                  Complete HTML / CSS / JS
                </span>
                <label className="crm-btn crm-btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={12} /> Upload .html
                  <input
                    type="file"
                    accept=".html,.htm,text/html"
                    onChange={(e) => void handleHtmlUpload(e)}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
              <textarea
                className="crm-textarea crm-code-area"
                rows={12}
                placeholder="Paste the complete sample website HTML generated in Antigravity here..."
                value={sampleHtml}
                onChange={(e) => setSampleHtml(e.target.value)}
              />
            </div>
          ) : (
            <label style={{ display: 'grid', gap: 8 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                External Live Preview URL
              </span>
              <input
                className="crm-input"
                type="url"
                placeholder="https://sample-preview.vercel.app"
                value={sampleUrl}
                onChange={(e) => setSampleUrl(e.target.value)}
              />
            </label>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 12 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Offer Price
              </span>
              <input
                className="crm-input"
                placeholder={lead.country === 'UK' ? '£399' : '$499'}
                value={offerPrice}
                onChange={(e) => setOfferPrice(e.target.value)}
              />
            </label>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                What&apos;s Included
              </span>
              <input
                className="crm-input"
                placeholder="Domain setup, mobile design, 14 days edits..."
                value={offerNotes}
                onChange={(e) => setOfferNotes(e.target.value)}
              />
            </label>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="crm-btn crm-btn-primary"
              disabled={savingSample}
              onClick={() => void handleSaveSample()}
            >
              {savingSample ? 'Saving…' : 'Save Sample & Offer'}
            </button>
            <button
              type="button"
              className="crm-btn"
              onClick={() =>
                void copyText('preview', previewLink, 'Client preview & chat link copied!')
              }
            >
              {copiedKey === 'preview' ? <Check size={14} /> : <Copy size={14} />}
              Copy Client Preview Link
            </button>
            <a
              href={`/p/${lead.previewSlug}`}
              target="_blank"
              rel="noreferrer"
              className="crm-btn"
            >
              <ExternalLink size={14} /> Open Portal
            </a>
            {sampleHtml.trim() && (
              <button
                type="button"
                className="crm-btn"
                onClick={() => {
                  const blob = new Blob([sampleHtml], { type: 'text/html;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${lead.previewSlug}.html`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <Download size={14} /> Download HTML
              </button>
            )}
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              backgroundColor: 'var(--bg-obsidian)',
              border: '1px solid var(--border-hairline)',
              fontSize: 12,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-muted)',
              overflowX: 'auto',
            }}
          >
            {previewLink}
          </div>
        </div>

        {/* Right: Mixed Outreach Hub + Notes & Follow-Up */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="crm-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="eyebrow">Mixed Outreach Hub</span>
                <h2 className="type-h4" style={{ marginTop: 4 }}>
                  Personalized Pitch
                </h2>
              </div>
              {lead.lastContactedAt && (
                <span className="type-small" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  Last sent {formatRelativeTime(lead.lastContactedAt)}
                </span>
              )}
            </div>

            <textarea
              className="crm-textarea"
              rows={7}
              value={outreachText}
              onChange={(e) => setOutreachText(e.target.value)}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 8 }}>
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={async () => {
                  await copyText('ig', outreachText, 'Message copied — opening Instagram');
                  window.open(lead.socialUrls.instagram || igSearchUrl, '_blank', 'noopener,noreferrer');
                }}
              >
                <AtSign size={13} /> Copy + Open Instagram
              </button>

              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={async () => {
                  await copyText('wa', outreachText, 'Message copied — opening WhatsApp');
                  const waUrl = waPhone
                    ? `https://wa.me/${waPhone}?text=${encodeURIComponent(outreachText)}`
                    : `https://wa.me/?text=${encodeURIComponent(outreachText)}`;
                  window.open(waUrl, '_blank', 'noopener,noreferrer');
                }}
              >
                <MessageCircle size={13} /> Copy + WhatsApp ({intlPhone || countryDialCode})
              </button>

              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={async () => {
                  await copyText('sms', outreachText, 'Message copied — opening SMS');
                  const smsHref = `sms:${intlPhone}?&body=${encodeURIComponent(outreachText)}`;
                  window.location.href = smsHref;
                }}
              >
                <Send size={13} /> Copy + SMS ({intlPhone || countryDialCode})
              </button>

              <a
                className="crm-btn crm-btn-sm"
                href={`mailto:?subject=${encodeURIComponent(
                  `Quick website preview I made for ${lead.businessName}`
                )}&body=${encodeURIComponent(outreachText)}`}
              >
                <Mail size={13} /> Open Email Draft
              </a>
            </div>

            <button
              type="button"
              className="crm-btn crm-btn-primary"
              onClick={() => void handleMarkOutreachSent()}
            >
              <CheckCircle2 size={14} /> Mark Outreach Sent (+2-Day Follow-Up)
            </button>
          </div>

          {/* Notes, Social URLs & Follow-Up */}
          <div className="crm-card" style={{ padding: 24, display: 'grid', gap: 14 }}>
            <span className="eyebrow">Tracking &amp; Notes</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label style={{ display: 'grid', gap: 6 }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                  Instagram URL
                </span>
                <input
                  className="crm-input"
                  placeholder="https://instagram.com/..."
                  value={instagramInput}
                  onChange={(e) => setInstagramInput(e.target.value)}
                />
              </label>
              <label style={{ display: 'grid', gap: 6 }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                  Facebook URL
                </span>
                <input
                  className="crm-input"
                  placeholder="https://facebook.com/..."
                  value={facebookInput}
                  onChange={(e) => setFacebookInput(e.target.value)}
                />
              </label>
            </div>

            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Follow-Up Reminder
              </span>
              <input
                type="datetime-local"
                className="crm-input"
                value={followUpInput}
                onChange={(e) => setFollowUpInput(e.target.value)}
              />
            </label>

            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Private Notes
              </span>
              <textarea
                className="crm-textarea"
                rows={3}
                placeholder="Notes about this business owner, edits requested, call summary..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>

            <button
              type="button"
              className="crm-btn"
              disabled={savingNotes}
              onClick={() => void handleSaveMeta()}
              style={{ width: 'fit-content' }}
            >
              {savingNotes ? 'Saving…' : 'Save Tracking & Notes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
