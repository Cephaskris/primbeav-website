import { FormEvent, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery } from 'convex/react';
import {
  ExternalLink,
  Maximize2,
  MessageSquare,
  Minimize2,
  Monitor,
  Send,
  Smartphone,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { convexApi, PublicPreview } from '../lib/convexApi';
import { isConvexConfigured } from '../lib/convexClient';
import { formatRelativeTime } from '../lib/crmHelpers';
import { useNoIndexTitle } from '../components/NoIndexHead';

function ClientPreviewPortalInner({ slug }: { slug: string }) {
  const preview = useQuery(convexApi.leads.getLeadBySlugPublic, { previewSlug: slug });
  const messages = useQuery(convexApi.messages.listPublicMessages, { previewSlug: slug });
  const sendClientMessage = useMutation(convexApi.messages.sendClientMessage);

  useNoIndexTitle(
    preview
      ? `Website Preview for ${preview.businessName} — ${preview.brandName}`
      : 'Website Preview — Primbeav Services'
  );

  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [fullscreen, setFullscreen] = useState(false);
  const [chatOpen, setChatOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 960 : true
  );
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages?.length, chatOpen]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setSending(true);
    setSendError(null);
    try {
      await sendClientMessage({ previewSlug: slug, body: text });
      setDraft('');
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSending(false);
    }
  };

  if (preview === undefined) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--bg-obsidian)',
        }}
      >
        <span className="eyebrow">Loading your custom website preview…</span>
      </div>
    );
  }

  if (preview === null) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          backgroundColor: 'var(--bg-obsidian)',
        }}
      >
        <div className="hero-panel" style={{ maxWidth: 480, padding: 36, textAlign: 'center', display: 'grid', gap: 14 }}>
          <img
            src="/logo.svg"
            alt="Primbeav Services"
            style={{ height: 34, width: 'auto', margin: '0 auto' }}
          />
          <h1 className="type-h3">Preview Link Unavailable</h1>
          <p className="type-small" style={{ color: 'var(--text-body)' }}>
            This private preview link may have expired or been archived. Please reach out to Primbeav Services for an updated link.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-shell">
      {/* Top Bar */}
      <header
        style={{
          minHeight: 64,
          padding: '10px 18px',
          borderBottom: '1px solid var(--border-hairline)',
          backgroundColor: 'rgba(9, 9, 10, 0.94)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          zIndex: 40,
        }}
      >
        {/* Left: Brand & Client Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <img
            src="/logo.svg"
            alt={preview.brandName}
            style={{ height: 28, width: 'auto', display: 'block', flexShrink: 0 }}
          />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: 'var(--text-white)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Website Preview prepared for {preview.businessName}
            </div>
            <div className="type-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>
              by {preview.brandName}
            </div>
          </div>
        </div>

        {/* Center: Viewport & Fullscreen Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              display: 'inline-flex',
              padding: 3,
              borderRadius: 10,
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--surface-card)',
            }}
          >
            <button
              type="button"
              className="crm-btn crm-btn-sm"
              style={{
                border: 'none',
                backgroundColor: viewport === 'desktop' ? 'var(--brand-yellow)' : 'transparent',
                color: viewport === 'desktop' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
              }}
              onClick={() => setViewport('desktop')}
              title="Desktop preview"
            >
              <Monitor size={13} /> Desktop
            </button>
            <button
              type="button"
              className="crm-btn crm-btn-sm"
              style={{
                border: 'none',
                backgroundColor: viewport === 'mobile' ? 'var(--brand-yellow)' : 'transparent',
                color: viewport === 'mobile' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
              }}
              onClick={() => setViewport('mobile')}
              title="Mobile preview"
            >
              <Smartphone size={13} /> Mobile
            </button>
          </div>

          <button
            type="button"
            className="crm-btn crm-btn-sm"
            onClick={() => {
              const next = !fullscreen;
              setFullscreen(next);
              if (next) setChatOpen(false);
            }}
            title={fullscreen ? 'Exit Fullscreen' : 'Fullscreen Preview'}
          >
            {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="portal-hide-sm">{fullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>

        {/* Right: Claim Price + Book Zoom + Chat Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            className="crm-badge"
            style={{
              backgroundColor: 'rgba(255, 188, 0, 0.14)',
              color: 'var(--brand-yellow)',
              border: '1px solid rgba(255, 188, 0, 0.35)',
              padding: '6px 11px',
            }}
            title={preview.offerNotes || 'Claim this website ready to launch'}
          >
            Claim: {preview.offerPrice}
          </span>

          {preview.defaultZoomUrl && (
            <a
              href={preview.defaultZoomUrl}
              target="_blank"
              rel="noreferrer"
              className="crm-btn crm-btn-sm"
            >
              <Video size={13} /> Book Zoom Call
            </a>
          )}

          <button
            type="button"
            className="crm-btn crm-btn-sm crm-btn-primary"
            onClick={() => {
              setFullscreen(false);
              setChatOpen((v) => !v);
            }}
          >
            <MessageSquare size={13} />
            Chat with {preview.ownerName.split(' ')[0]}
          </button>
        </div>
      </header>

      {/* Main Split Area */}
      <div className="portal-body">
        {/* Preview Canvas */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            backgroundColor: '#050506',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: viewport === 'mobile' ? '20px 12px' : 0,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <PreviewCanvas preview={preview} viewport={viewport} />
        </div>

        {/* Live Chat Panel */}
        {chatOpen && !fullscreen && (
          <aside className="portal-chat-panel">
            {/* Chat Header */}
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-hairline)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-white)' }}>
                    {preview.ownerName}
                  </div>
                  <div style={{ fontSize: 12, color: '#34d399', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#34d399',
                        display: 'inline-block',
                      }}
                    />
                    {preview.brandName} · Live Chat
                  </div>
                </div>
                <button
                  type="button"
                  className="crm-btn crm-btn-sm"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close chat"
                >
                  <X size={13} />
                </button>
              </div>

              {preview.offerNotes && (
                <div
                  style={{
                    padding: '8px 10px',
                    borderRadius: 8,
                    backgroundColor: 'var(--bg-obsidian)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--brand-yellow)' }}>
                    Claim for {preview.offerPrice}:
                  </strong>{' '}
                  {preview.offerNotes}
                </div>
              )}

              {preview.defaultZoomUrl && (
                <a
                  href={preview.defaultZoomUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="crm-btn crm-btn-sm"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Video size={13} /> Book a 15-Min Zoom Walkthrough ↗
                </a>
              )}
            </div>

            {/* Messages List */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {/* Automatic Welcome Message */}
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '90%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div
                  style={{
                    padding: '11px 14px',
                    borderRadius: 14,
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    color: 'var(--text-near-white)',
                  }}
                >
                  Hi {preview.businessName} team! I&apos;m {preview.ownerName} from{' '}
                  {preview.brandName}. Take a look at your custom website preview on desktop &amp;
                  mobile — reply right here (no account needed) to share feedback, request photo or
                  text adjustments, ask about claiming it for {preview.offerPrice}, or jump on a
                  quick Zoom call.
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {preview.ownerName} · {preview.brandName}
                </span>
              </div>

              {(messages ?? []).map((msg) => {
                const isClient = msg.sender === 'client';
                return (
                  <div
                    key={msg._id}
                    style={{
                      alignSelf: isClient ? 'flex-end' : 'flex-start',
                      maxWidth: '88%',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                      alignItems: isClient ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        padding: '11px 14px',
                        borderRadius: 14,
                        backgroundColor: isClient
                          ? 'var(--brand-yellow)'
                          : 'var(--surface-elevated)',
                        color: isClient ? 'var(--bg-obsidian)' : 'var(--text-white)',
                        border: isClient
                          ? '1px solid var(--brand-yellow)'
                          : '1px solid var(--border-hairline)',
                        fontSize: 13.5,
                        lineHeight: 1.5,
                        whiteSpace: 'pre-wrap',
                        fontWeight: isClient ? 500 : 400,
                      }}
                    >
                      {msg.body}

                      {msg.type === 'zoom_invite' && msg.zoomUrl && (
                        <div
                          style={{
                            marginTop: 10,
                            padding: 12,
                            borderRadius: 10,
                            backgroundColor: 'var(--bg-obsidian)',
                            border: '1px solid rgba(56, 189, 248, 0.35)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            color: 'var(--text-white)',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              color: '#38bdf8',
                              fontSize: 11,
                              fontFamily: 'var(--font-mono)',
                              textTransform: 'uppercase',
                            }}
                          >
                            <Video size={14} />
                            <span>{msg.zoomLabel || '15-min Website Walkthrough on Zoom'}</span>
                          </div>
                          <a
                            href={msg.zoomUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="crm-btn crm-btn-sm crm-btn-primary"
                            style={{ width: 'fit-content' }}
                          >
                            Join Zoom Call ↗
                          </a>
                        </div>
                      )}
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {isClient ? 'You' : preview.ownerName} · {formatRelativeTime(msg.createdAt)}
                    </span>
                  </div>
                );
              })}

              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <form
              onSubmit={handleSend}
              style={{
                padding: 12,
                borderTop: '1px solid var(--border-hairline)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {sendError && (
                <span style={{ fontSize: 12, color: '#fca5a5' }}>{sendError}</span>
              )}
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="crm-input"
                  placeholder="Write a message to Cephas…"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <button
                  type="submit"
                  className="crm-btn crm-btn-primary"
                  disabled={sending || !draft.trim()}
                  style={{ padding: '10px 14px' }}
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </aside>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .portal-hide-sm { display: none; }
        }
      `}</style>
    </div>
  );
}

function PreviewCanvas({
  preview,
  viewport,
}: {
  preview: PublicPreview;
  viewport: 'desktop' | 'mobile';
}) {
  if (preview.sampleType === 'html' && preview.sampleHtml) {
    return (
      <div
        style={{
          width: viewport === 'mobile' ? 390 : '100%',
          maxWidth: '100%',
          height: '100%',
          borderRadius: viewport === 'mobile' ? 24 : 0,
          border: viewport === 'mobile' ? '2px solid var(--border-hairline)' : 'none',
          overflow: 'hidden',
          backgroundColor: '#ffffff',
          boxShadow: viewport === 'mobile' ? '0 24px 60px rgba(0,0,0,0.65)' : 'none',
          transition: 'width 0.25s ease',
        }}
      >
        <iframe
          title={`Website preview for ${preview.businessName}`}
          srcDoc={preview.sampleHtml}
          sandbox="allow-scripts allow-forms allow-popups"
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
        />
      </div>
    );
  }

  if (preview.sampleType === 'url' && preview.sampleUrl) {
    return (
      <div
        style={{
          width: viewport === 'mobile' ? 390 : '100%',
          maxWidth: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: viewport === 'mobile' ? 24 : 0,
          border: viewport === 'mobile' ? '2px solid var(--border-hairline)' : 'none',
          overflow: 'hidden',
          backgroundColor: '#111113',
        }}
      >
        <div
          style={{
            padding: '8px 14px',
            borderBottom: '1px solid var(--border-hairline)',
            backgroundColor: 'var(--surface-card)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            fontSize: 12,
          }}
        >
          <span style={{ color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Live preview: {preview.sampleUrl}
          </span>
          <a
            href={preview.sampleUrl}
            target="_blank"
            rel="noreferrer"
            className="crm-btn crm-btn-sm"
          >
            <ExternalLink size={12} /> Open Preview in New Tab
          </a>
        </div>
        <iframe
          title={`Live website preview for ${preview.businessName}`}
          src={preview.sampleUrl}
          style={{ flex: 1, width: '100%', border: 'none', backgroundColor: '#ffffff' }}
        />
      </div>
    );
  }

  return (
    <div
      className="hero-panel"
      style={{
        maxWidth: 520,
        margin: 24,
        padding: 36,
        textAlign: 'center',
        display: 'grid',
        gap: 14,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: 'rgba(255, 188, 0, 0.14)',
          color: 'var(--brand-yellow)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto',
        }}
      >
        <Sparkles size={22} />
      </div>
      <h2 className="type-h3">Custom Preview in Progress</h2>
      <p className="type-small" style={{ color: 'var(--text-body)' }}>
        {preview.ownerName} from {preview.brandName} is putting the finishing touches on your
        custom website concept for <strong>{preview.businessName}</strong>. Drop a message in the
        chat panel if you&apos;d like specific colors, photos, or services highlighted!
      </p>
    </div>
  );
}

export function ClientPreviewPage() {
  const { slug } = useParams<{ slug: string }>();
  useNoIndexTitle('Website Preview — Primbeav Services');

  if (!isConvexConfigured) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          backgroundColor: 'var(--bg-obsidian)',
        }}
      >
        <div className="hero-panel" style={{ maxWidth: 480, padding: 32, textAlign: 'center', display: 'grid', gap: 12 }}>
          <h1 className="type-h4">Preview Service Not Configured</h1>
          <p className="type-small" style={{ color: 'var(--text-body)' }}>
            Configure <code>NEXT_PUBLIC_CONVEX_URL</code> to load live client previews and real-time chat.
          </p>
        </div>
      </div>
    );
  }

  if (!slug) {
    return null;
  }

  return <ClientPreviewPortalInner slug={slug} />;
}
