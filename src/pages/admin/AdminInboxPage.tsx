import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery } from 'convex/react';
import {
  ExternalLink,
  MessageSquare,
  Send,
  Video,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { convexApi } from '../../lib/convexApi';
import { formatRelativeTime, getStageMeta } from '../../lib/crmHelpers';

export function AdminInboxPage() {
  const { token } = useAdminAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramLeadId = searchParams.get('leadId');

  const threads = useQuery(
    convexApi.messages.listInboxThreads,
    token ? { token } : 'skip'
  );
  const settings = useQuery(
    convexApi.settings.getSettings,
    token ? { token } : 'skip'
  );

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(paramLeadId);

  useEffect(() => {
    if (paramLeadId) {
      setSelectedLeadId(paramLeadId);
    } else if (!selectedLeadId && threads && threads.length > 0) {
      setSelectedLeadId(threads[0].leadId);
    }
  }, [paramLeadId, threads, selectedLeadId]);

  const activeLead = useQuery(
    convexApi.leads.getLead,
    token && selectedLeadId ? { token, leadId: selectedLeadId } : 'skip'
  );
  const messages = useQuery(
    convexApi.messages.listLeadMessages,
    token && selectedLeadId ? { token, leadId: selectedLeadId } : 'skip'
  );

  const sendOwnerMessage = useMutation(convexApi.messages.sendOwnerMessage);
  const markThreadRead = useMutation(convexApi.messages.markThreadRead);

  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const [showZoomForm, setShowZoomForm] = useState(false);
  const [zoomUrl, setZoomUrl] = useState('');
  const [zoomLabel, setZoomLabel] = useState('15-min Website Walkthrough on Zoom');
  const [zoomNote, setZoomNote] = useState(
    "Let's hop on a quick 15-minute Zoom call to walk through your website preview and any edits you'd like."
  );

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (settings?.defaultZoomUrl && !zoomUrl) {
      setZoomUrl(settings.defaultZoomUrl);
    }
  }, [settings?.defaultZoomUrl, zoomUrl]);

  useEffect(() => {
    if (!token || !selectedLeadId || !messages) return;
    const hasUnread = messages.some((m) => m.sender === 'client' && !m.readByOwner);
    if (hasUnread) {
      void markThreadRead({ token, leadId: selectedLeadId });
    }
  }, [token, selectedLeadId, messages, markThreadRead]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages?.length, selectedLeadId]);

  const handleSelectThread = (leadId: string) => {
    setSelectedLeadId(leadId);
    setSearchParams({ leadId });
    setShowZoomForm(false);
  };

  const handleSendText = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !selectedLeadId || !draft.trim()) return;
    setSending(true);
    try {
      await sendOwnerMessage({
        token,
        leadId: selectedLeadId,
        type: 'text',
        body: draft.trim(),
      });
      setDraft('');
    } finally {
      setSending(false);
    }
  };

  const handleSendZoomCard = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !selectedLeadId || !zoomUrl.trim()) return;
    setSending(true);
    try {
      await sendOwnerMessage({
        token,
        leadId: selectedLeadId,
        type: 'zoom_invite',
        body: zoomNote.trim() || 'Join me on Zoom to review your sample website:',
        zoomUrl: zoomUrl.trim(),
        zoomLabel: zoomLabel.trim() || '15-min Website Walkthrough on Zoom',
      });
      setShowZoomForm(false);
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <span className="eyebrow">Real-Time Convex Messaging</span>
        <h1 className="type-h2-md" style={{ marginTop: 8 }}>
          Client Inbox
        </h1>
      </div>

      <div className="crm-inbox-grid">
        {/* Left Sidebar: Threads */}
        <div
          className="crm-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            maxHeight: 'calc(100vh - 200px)',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              borderBottom: '1px solid var(--border-hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Conversations ({threads?.length ?? 0})
            </span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {threads && threads.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                No client conversations yet. Share a preview link or load demo data in Settings.
              </div>
            ) : (
              (threads ?? []).map((thread) => {
                const isSelected = thread.leadId === selectedLeadId;
                const stageMeta = getStageMeta(thread.pipelineStage);
                return (
                  <button
                    key={thread.leadId}
                    type="button"
                    onClick={() => handleSelectThread(thread.leadId)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '14px 16px',
                      border: 'none',
                      borderBottom: '1px solid rgba(42, 43, 48, 0.6)',
                      backgroundColor: isSelected
                        ? 'var(--surface-elevated)'
                        : 'transparent',
                      borderLeft: isSelected
                        ? '3px solid var(--brand-yellow)'
                        : '3px solid transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-white)' }}>
                        {thread.businessName}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {formatRelativeTime(thread.latestMessage.createdAt)}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span
                        className="type-small"
                        style={{
                          color: 'var(--text-body)',
                          fontSize: 12,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {thread.latestMessage.sender === 'owner' ? 'You: ' : ''}
                        {thread.latestMessage.body}
                      </span>
                      {thread.unreadCount > 0 && (
                        <span
                          style={{
                            minWidth: 20,
                            height: 20,
                            padding: '0 6px',
                            borderRadius: 999,
                            backgroundColor: 'var(--brand-yellow)',
                            color: 'var(--bg-obsidian)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 11,
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {thread.unreadCount}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        className="crm-badge"
                        style={{
                          fontSize: 10,
                          padding: '2px 8px',
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          color: stageMeta.accent,
                        }}
                      >
                        {stageMeta.shortLabel}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {thread.city} ({thread.country})
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Panel: Active Thread */}
        <div
          className="crm-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            maxHeight: 'calc(100vh - 200px)',
            minHeight: 460,
          }}
        >
          {!selectedLeadId || !activeLead ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                color: 'var(--text-muted)',
                padding: 32,
              }}
            >
              <MessageSquare size={28} />
              <p className="type-body">Select a conversation on the left to chat in real time.</p>
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div
                style={{
                  padding: '14px 18px',
                  borderBottom: '1px solid var(--border-hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 600 }}>{activeLead.businessName}</h2>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {activeLead.niche} · {activeLead.city} ({activeLead.country}) · Offer{' '}
                    {activeLead.offerPrice ?? '—'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Link
                    to={`/admin/leads/${activeLead._id}`}
                    className="crm-btn crm-btn-sm"
                  >
                    Lead Card
                  </Link>
                  <a
                    href={`/p/${activeLead.previewSlug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="crm-btn crm-btn-sm"
                  >
                    <ExternalLink size={12} /> Preview
                  </a>
                </div>
              </div>

              {/* Messages Feed */}
              <div
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {messages && messages.length === 0 && (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 24,
                      color: 'var(--text-muted)',
                      fontSize: 13,
                    }}
                  >
                    No messages in this thread yet. Send a greeting or Zoom call card below.
                  </div>
                )}

                {(messages ?? []).map((msg) => {
                  const isOwner = msg.sender === 'owner';
                  return (
                    <div
                      key={msg._id}
                      style={{
                        alignSelf: isOwner ? 'flex-end' : 'flex-start',
                        maxWidth: '78%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                        alignItems: isOwner ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          padding: '11px 14px',
                          borderRadius: 14,
                          backgroundColor: isOwner
                            ? 'rgba(255, 188, 0, 0.14)'
                            : 'var(--surface-elevated)',
                          border: isOwner
                            ? '1px solid rgba(255, 188, 0, 0.35)'
                            : '1px solid var(--border-hairline)',
                          color: 'var(--text-white)',
                          fontSize: 14,
                          lineHeight: 1.5,
                          whiteSpace: 'pre-wrap',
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
                              border: '1px solid var(--border-hairline)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 8,
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 7,
                                color: '#38bdf8',
                                fontSize: 12,
                                fontFamily: 'var(--font-mono)',
                                textTransform: 'uppercase',
                              }}
                            >
                              <Video size={14} />
                              <span>{msg.zoomLabel || 'Zoom Call Invite'}</span>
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
                        {isOwner ? 'Cephas (You)' : activeLead.businessName} ·{' '}
                        {formatRelativeTime(msg.createdAt)}
                      </span>
                    </div>
                  );
                })}
                <div ref={endRef} />
              </div>

              {/* Optional Zoom Invite Composer */}
              {showZoomForm && (
                <form
                  onSubmit={handleSendZoomCard}
                  style={{
                    padding: 14,
                    borderTop: '1px solid var(--border-hairline)',
                    backgroundColor: 'var(--surface-elevated)',
                    display: 'grid',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="type-mono" style={{ color: '#38bdf8', fontSize: 11 }}>
                      Send Interactive Zoom Call Card
                    </span>
                    <button
                      type="button"
                      className="crm-btn crm-btn-sm"
                      onClick={() => setShowZoomForm(false)}
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <input
                      className="crm-input"
                      required
                      type="url"
                      placeholder="https://zoom.us/j/..."
                      value={zoomUrl}
                      onChange={(e) => setZoomUrl(e.target.value)}
                    />
                    <input
                      className="crm-input"
                      placeholder="15-min Website Walkthrough on Zoom"
                      value={zoomLabel}
                      onChange={(e) => setZoomLabel(e.target.value)}
                    />
                  </div>
                  <input
                    className="crm-input"
                    placeholder="Short message with the Zoom invite..."
                    value={zoomNote}
                    onChange={(e) => setZoomNote(e.target.value)}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="submit"
                      className="crm-btn crm-btn-sm crm-btn-primary"
                      disabled={sending}
                    >
                      <Video size={13} /> Post Zoom Invite Card
                    </button>
                  </div>
                </form>
              )}

              {/* Message Composer */}
              <form
                onSubmit={handleSendText}
                style={{
                  padding: 14,
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  className="crm-btn crm-btn-sm"
                  onClick={() => setShowZoomForm((v) => !v)}
                  title="Send Zoom Call Card"
                >
                  <Video size={14} /> Zoom Card
                </button>
                <input
                  className="crm-input"
                  placeholder={`Reply to ${activeLead.businessName}…`}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <button
                  type="submit"
                  className="crm-btn crm-btn-primary"
                  disabled={sending || !draft.trim()}
                >
                  <Send size={14} /> Send
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
