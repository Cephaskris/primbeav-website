import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery } from 'convex/react';
import {
  Clock,
  ExternalLink,
  Kanban,
  MessageSquare,
  Plus,
  Search,
  Star,
  Table2,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import {
  convexApi,
  CountryCode,
  Lead,
  PipelineStage,
  WebsiteStatus,
} from '../../lib/convexApi';
import {
  formatRelativeTime,
  getStageMeta,
  PIPELINE_STAGES,
  WEBSITE_STATUS_META,
} from '../../lib/crmHelpers';

export function AdminDashboardPage() {
  const { token } = useAdminAuth();
  const data = useQuery(convexApi.leads.listLeads, token ? { token } : 'skip');
  const updateLead = useMutation(convexApi.leads.updateLead);
  const createManualLead = useMutation(convexApi.leads.createManualLead);

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [countryFilter, setCountryFilter] = useState<'ALL' | CountryCode>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | WebsiteStatus>('ALL');
  const [nicheFilter, setNicheFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'followup' | 'newest'>('score');

  const [showAddModal, setShowAddModal] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newBusinessName, setNewBusinessName] = useState('');
  const [newNiche, setNewNiche] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newCountry, setNewCountry] = useState<CountryCode>('US');
  const [newPhone, setNewPhone] = useState('');
  const [newWebsiteUrl, setNewWebsiteUrl] = useState('');
  const [newInstagramUrl, setNewInstagramUrl] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const leads = data?.leads ?? [];
  const stats = data?.stats;

  const niches = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => {
      if (l.niche) set.add(l.niche);
    });
    return Array.from(set).sort();
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = leads.filter((lead) => {
      if (countryFilter !== 'ALL' && lead.country !== countryFilter) return false;
      if (statusFilter !== 'ALL' && lead.websiteStatus !== statusFilter) return false;
      if (nicheFilter !== 'ALL' && lead.niche !== nicheFilter) return false;
      if (q) {
        const hay = `${lead.businessName} ${lead.niche} ${lead.city} ${lead.phone ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'followup') {
        const aDue = a.followUpAt ?? Number.MAX_SAFE_INTEGER;
        const bDue = b.followUpAt ?? Number.MAX_SAFE_INTEGER;
        if (aDue !== bDue) return aDue - bDue;
        return b.leadScore - a.leadScore;
      }
      if (sortBy === 'newest') {
        return b.createdAt - a.createdAt;
      }
      return b.leadScore - a.leadScore;
    });
  }, [leads, countryFilter, statusFilter, nicheFilter, searchQuery, sortBy]);

  const handleStageChange = async (leadId: string, stage: PipelineStage) => {
    if (!token) return;
    await updateLead({ token, leadId, pipelineStage: stage });
  };

  const handleAddLead = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !newBusinessName.trim() || !newNiche.trim() || !newCity.trim()) return;
    setAdding(true);
    try {
      await createManualLead({
        token,
        businessName: newBusinessName,
        niche: newNiche,
        city: newCity,
        country: newCountry,
        phone: newPhone || undefined,
        websiteUrl: newWebsiteUrl || undefined,
        instagramUrl: newInstagramUrl || undefined,
        notes: newNotes || undefined,
      });
      setShowAddModal(false);
      setNewBusinessName('');
      setNewNiche('');
      setNewCity('');
      setNewPhone('');
      setNewWebsiteUrl('');
      setNewInstagramUrl('');
      setNewNotes('');
    } finally {
      setAdding(false);
    }
  };

  const quotaPct = stats
    ? Math.min(100, Math.round((stats.placesUsedToday / Math.max(1, stats.dailyPlacesLimit)) * 100))
    : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <span className="eyebrow">Daily Queue &amp; Pipeline</span>
          <h1 className="type-h2-md" style={{ marginTop: 8 }}>
            Lead Command Center
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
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
              onClick={() => setViewMode('table')}
              className="crm-btn crm-btn-sm"
              style={{
                border: 'none',
                backgroundColor: viewMode === 'table' ? 'var(--brand-yellow)' : 'transparent',
                color: viewMode === 'table' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
              }}
            >
              <Table2 size={14} /> Table
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className="crm-btn crm-btn-sm"
              style={{
                border: 'none',
                backgroundColor: viewMode === 'kanban' ? 'var(--brand-yellow)' : 'transparent',
                color: viewMode === 'kanban' ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
              }}
            >
              <Kanban size={14} /> Kanban
            </button>
          </div>

          <button
            type="button"
            className="crm-btn crm-btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={15} /> Add Lead
          </button>
        </div>
      </div>

      {/* Top Stats Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: 12,
        }}
      >
        <StatCard label="New Leads Today" value={stats?.newLeadsToday ?? 0} accent="var(--brand-yellow)" />
        <StatCard
          label="Follow-Ups Due"
          value={stats?.followUpsDue ?? 0}
          accent={(stats?.followUpsDue ?? 0) > 0 ? '#fb923c' : 'var(--text-white)'}
        />
        <StatCard
          label="Active Chats"
          value={stats?.activeChats ?? 0}
          sub={stats && stats.unreadCount > 0 ? `${stats.unreadCount} unread` : 'All caught up'}
          accent="#34d399"
        />
        <StatCard label="Zoom Booked" value={stats?.zoomBooked ?? 0} accent="#38bdf8" />
        <StatCard label="Claimed / Paid" value={stats?.claimedPaid ?? 0} accent="#4ade80" />

        {/* Places Daily Quota Meter */}
        <div className="crm-card" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Places Quota
            </span>
            <span className="type-mono" style={{ color: 'var(--brand-yellow)', fontSize: 11 }}>
              {stats ? `${stats.placesUsedToday} / ${stats.dailyPlacesLimit}` : '0 / 100'}
            </span>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 999,
              backgroundColor: 'var(--surface-elevated)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${quotaPct}%`,
                height: '100%',
                backgroundColor: quotaPct >= 90 ? '#ef4444' : 'var(--brand-yellow)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          <span className="type-small" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
            Hard-capped free tier
          </span>
        </div>
      </div>

      {/* Filters Row */}
      <div
        className="crm-card"
        style={{
          padding: 14,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', gridColumn: 'span 2' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            className="crm-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search business, city, niche, phone…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          className="crm-select"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value as 'ALL' | CountryCode)}
        >
          <option value="ALL">All Countries (US &amp; UK)</option>
          <option value="US">United States (US)</option>
          <option value="UK">United Kingdom (UK)</option>
        </select>

        <select
          className="crm-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'ALL' | WebsiteStatus)}
        >
          <option value="ALL">All Website Statuses</option>
          <option value="none">No Website</option>
          <option value="social_only">Social-Only</option>
          <option value="weak">Needs Better Site</option>
          <option value="ok">Site OK</option>
        </select>

        <select
          className="crm-select"
          value={nicheFilter}
          onChange={(e) => setNicheFilter(e.target.value)}
        >
          <option value="ALL">All Niches</option>
          {niches.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <select
          className="crm-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'score' | 'followup' | 'newest')}
        >
          <option value="score">Sort: Lead Score</option>
          <option value="followup">Sort: Follow-Up Due</option>
          <option value="newest">Sort: Newest Added</option>
        </select>
      </div>

      {/* Empty State */}
      {data && leads.length === 0 ? (
        <div className="hero-panel" style={{ padding: 40, textAlign: 'center', display: 'grid', gap: 14 }}>
          <h2 className="type-h3">No leads in your pipeline yet</h2>
          <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 520, margin: '0 auto' }}>
            Run a Google Places search in Lead Finder, add a business manually, or load realistic US/UK demo data in Settings to test the entire CRM &amp; client chat portal right away.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
            <Link to="/admin/finder" className="crm-btn crm-btn-primary">
              Open Lead Finder
            </Link>
            <Link to="/admin/settings" className="crm-btn">
              Load Demo Data in Settings
            </Link>
          </div>
        </div>
      ) : viewMode === 'table' ? (
        <div className="crm-card">
          <div className="crm-table-wrap">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Score</th>
                  <th>Business</th>
                  <th>Website Status</th>
                  <th>Rating</th>
                  <th>Stage</th>
                  <th>Follow-Up</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => {
                  const statusMeta = WEBSITE_STATUS_META[lead.websiteStatus];
                  const isOverdue =
                    lead.followUpAt &&
                    lead.followUpAt <= Date.now() &&
                    lead.pipelineStage !== 'claimed_paid' &&
                    lead.pipelineStage !== 'archived';

                  return (
                    <tr key={lead._id}>
                      <td>
                        <span
                          className="type-mono"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 38,
                            height: 28,
                            borderRadius: 8,
                            backgroundColor:
                              lead.leadScore >= 85
                                ? 'rgba(255, 188, 0, 0.16)'
                                : 'var(--surface-elevated)',
                            color: lead.leadScore >= 85 ? 'var(--brand-yellow)' : 'var(--text-secondary)',
                            fontWeight: 600,
                          }}
                        >
                          {lead.leadScore}
                        </span>
                      </td>

                      <td>
                        <Link
                          to={`/admin/leads/${lead._id}`}
                          style={{ display: 'flex', flexDirection: 'column', gap: 3 }}
                        >
                          <span style={{ fontWeight: 600, color: 'var(--text-white)' }}>
                            {lead.businessName}
                          </span>
                          <span className="type-small" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                            {lead.niche} · {lead.city} ({lead.country})
                          </span>
                        </Link>
                      </td>

                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
                          <span
                            className="crm-badge"
                            style={{ backgroundColor: statusMeta.bg, color: statusMeta.color }}
                          >
                            {statusMeta.label}
                          </span>
                          {lead.auditIssues[0] && (
                            <span
                              className="type-small"
                              style={{
                                color: 'var(--text-muted)',
                                fontSize: 12,
                                maxWidth: 230,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                              title={lead.auditIssues.join(' • ')}
                            >
                              {lead.auditIssues[0]}
                            </span>
                          )}
                        </div>
                      </td>

                      <td>
                        {lead.rating ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13 }}>
                            <Star size={13} fill="#ffbc00" color="#ffbc00" />
                            <span>{lead.rating.toFixed(1)}</span>
                            <span style={{ color: 'var(--text-muted)' }}>({lead.reviewCount ?? 0})</span>
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        )}
                      </td>

                      <td>
                        <select
                          className="crm-select"
                          style={{ padding: '6px 10px', fontSize: 12, width: 150 }}
                          value={lead.pipelineStage}
                          onChange={(e) =>
                            void handleStageChange(lead._id, e.target.value as PipelineStage)
                          }
                        >
                          {PIPELINE_STAGES.map((s) => (
                            <option key={s.key} value={s.key}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        {lead.followUpAt ? (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5,
                              fontSize: 12,
                              color: isOverdue ? '#fb923c' : 'var(--text-secondary)',
                              fontWeight: isOverdue ? 600 : 400,
                            }}
                          >
                            <Clock size={13} />
                            {isOverdue ? 'Due ' : ''}
                            {formatRelativeTime(lead.followUpAt)}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>—</span>
                        )}
                      </td>

                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <Link
                            to={`/admin/leads/${lead._id}`}
                            className="crm-btn crm-btn-sm crm-btn-primary"
                          >
                            Open
                          </Link>
                          <Link
                            to={`/admin/inbox?leadId=${lead._id}`}
                            className="crm-btn crm-btn-sm"
                            title="Open Chat"
                          >
                            <MessageSquare size={13} />
                            {(lead.unreadCount ?? 0) > 0 && (
                              <span style={{ color: 'var(--brand-yellow)' }}>{lead.unreadCount}</span>
                            )}
                          </Link>
                          <a
                            href={`/p/${lead.previewSlug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="crm-btn crm-btn-sm"
                            title="Open Client Preview Portal"
                          >
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban Pipeline View */
        <div className="crm-kanban">
          {PIPELINE_STAGES.map((stage) => {
            const colLeads = filteredLeads.filter((l) => l.pipelineStage === stage.key);
            return (
              <div key={stage.key} className="crm-kanban-col">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: 10,
                    borderBottom: '1px solid var(--border-hairline)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: stage.accent,
                      }}
                    />
                    <span className="type-mono" style={{ fontSize: 11, color: 'var(--text-white)' }}>
                      {stage.label}
                    </span>
                  </div>
                  <span className="type-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {colLeads.length}
                  </span>
                </div>

                {colLeads.map((lead) => (
                  <KanbanCard
                    key={lead._id}
                    lead={lead}
                    onStageChange={(nextStage) => void handleStageChange(lead._id, nextStage)}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}

      {/* Manual Add Lead Modal */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            backgroundColor: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            className="hero-panel"
            style={{
              width: '100%',
              maxWidth: 540,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="eyebrow">Manual Entry</span>
                <h2 className="type-h4" style={{ marginTop: 4 }}>
                  Add Lead to Pipeline
                </h2>
              </div>
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={() => setShowAddModal(false)}
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleAddLead} style={{ display: 'grid', gap: 14 }}>
              <label style={{ display: 'grid', gap: 6 }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Business Name *
                </span>
                <input
                  className="crm-input"
                  required
                  placeholder="e.g. Joe's Roofing & Exteriors"
                  value={newBusinessName}
                  onChange={(e) => setNewBusinessName(e.target.value)}
                />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Niche *
                  </span>
                  <input
                    className="crm-input"
                    required
                    placeholder="e.g. Roofing Contractor"
                    value={newNiche}
                    onChange={(e) => setNewNiche(e.target.value)}
                  />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Country *
                  </span>
                  <select
                    className="crm-select"
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value as CountryCode)}
                  >
                    <option value="US">United States (US)</option>
                    <option value="UK">United Kingdom (UK)</option>
                  </select>
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    City *
                  </span>
                  <input
                    className="crm-input"
                    required
                    placeholder="e.g. Austin, TX or London"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                  />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Phone
                  </span>
                  <input
                    className="crm-input"
                    placeholder="(512) 555-0194"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Website URL (optional)
                  </span>
                  <input
                    className="crm-input"
                    placeholder="Leave blank if no site"
                    value={newWebsiteUrl}
                    onChange={(e) => setNewWebsiteUrl(e.target.value)}
                  />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Instagram URL (optional)
                  </span>
                  <input
                    className="crm-input"
                    placeholder="https://instagram.com/..."
                    value={newInstagramUrl}
                    onChange={(e) => setNewInstagramUrl(e.target.value)}
                  />
                </label>
              </div>

              <label style={{ display: 'grid', gap: 6 }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Notes
                </span>
                <textarea
                  className="crm-textarea"
                  rows={2}
                  placeholder="Found on Facebook Marketplace / Instagram…"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                />
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button
                  type="button"
                  className="crm-btn"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="crm-btn crm-btn-primary"
                  disabled={adding}
                >
                  {adding ? 'Adding…' : 'Create Lead'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: number;
  sub?: string;
  accent: string;
}) {
  return (
    <div className="crm-card" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
        {label}
      </span>
      <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.04em', color: accent }}>
        {value}
      </span>
      {sub && (
        <span className="type-small" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
          {sub}
        </span>
      )}
    </div>
  );
}

function KanbanCard({
  lead,
  onStageChange,
}: {
  lead: Lead;
  onStageChange: (stage: PipelineStage) => void;
}) {
  const statusMeta = WEBSITE_STATUS_META[lead.websiteStatus];
  const stageMeta = getStageMeta(lead.pipelineStage);

  return (
    <div
      className="crm-card-elevated"
      style={{
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        borderLeft: `2px solid ${stageMeta.accent}`,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <Link to={`/admin/leads/${lead._id}`} style={{ fontWeight: 600, fontSize: 14 }}>
          {lead.businessName}
        </Link>
        <span className="type-mono" style={{ color: 'var(--brand-yellow)', fontSize: 11 }}>
          {lead.leadScore}
        </span>
      </div>

      <span className="type-small" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
        {lead.niche} · {lead.city} ({lead.country})
      </span>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <span
          className="crm-badge"
          style={{ backgroundColor: statusMeta.bg, color: statusMeta.color, fontSize: 10 }}
        >
          {statusMeta.label}
        </span>
        {lead.sampleType !== 'none' && (
          <span
            className="crm-badge"
            style={{
              backgroundColor: 'rgba(52, 211, 153, 0.14)',
              color: '#34d399',
              fontSize: 10,
            }}
          >
            Sample Ready
          </span>
        )}
        {(lead.unreadCount ?? 0) > 0 && (
          <span
            className="crm-badge"
            style={{
              backgroundColor: 'rgba(255, 188, 0, 0.18)',
              color: 'var(--brand-yellow)',
              fontSize: 10,
            }}
          >
            {lead.unreadCount} new msg
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <select
          className="crm-select"
          style={{ padding: '5px 8px', fontSize: 11 }}
          value={lead.pipelineStage}
          onChange={(e) => onStageChange(e.target.value as PipelineStage)}
        >
          {PIPELINE_STAGES.map((s) => (
            <option key={s.key} value={s.key}>
              {s.shortLabel}
            </option>
          ))}
        </select>
        <Link to={`/admin/leads/${lead._id}`} className="crm-btn crm-btn-sm">
          Open
        </Link>
      </div>
    </div>
  );
}
