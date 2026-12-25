import { FormEvent, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { CheckCircle2, Database, Save } from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { convexApi } from '../../lib/convexApi';

export function AdminSettingsPage() {
  const { token } = useAdminAuth();
  const settings = useQuery(convexApi.settings.getSettings, token ? { token } : 'skip');
  const updateSettings = useMutation(convexApi.settings.updateSettings);
  const loadDemoData = useMutation(convexApi.settings.loadDemoData);

  const [brandName, setBrandName] = useState('Primbeav Services');
  const [ownerName, setOwnerName] = useState('Cephas Chris');
  const [defaultPriceUS, setDefaultPriceUS] = useState('$499');
  const [defaultPriceUK, setDefaultPriceUK] = useState('£399');
  const [defaultZoomUrl, setDefaultZoomUrl] = useState('');
  const [dailyPlacesLimit, setDailyPlacesLimit] = useState(100);
  const [tplNoWebsite, setTplNoWebsite] = useState('');
  const [tplSocialOnly, setTplSocialOnly] = useState('');
  const [tplWeakWebsite, setTplWeakWebsite] = useState('');

  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!settings) return;
    setBrandName(settings.brandName);
    setOwnerName(settings.ownerName);
    setDefaultPriceUS(settings.defaultPriceUS);
    setDefaultPriceUK(settings.defaultPriceUK);
    setDefaultZoomUrl(settings.defaultZoomUrl);
    setDailyPlacesLimit(settings.dailyPlacesLimit);
    setTplNoWebsite(settings.outreachTemplates.no_website);
    setTplSocialOnly(settings.outreachTemplates.social_only);
    setTplWeakWebsite(settings.outreachTemplates.weak_website);
  }, [settings]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await updateSettings({
        token,
        brandName: brandName.trim(),
        ownerName: ownerName.trim(),
        defaultPriceUS: defaultPriceUS.trim(),
        defaultPriceUK: defaultPriceUK.trim(),
        defaultZoomUrl: defaultZoomUrl.trim(),
        dailyPlacesLimit: Number(dailyPlacesLimit) || 100,
        outreachTemplates: {
          no_website: tplNoWebsite,
          social_only: tplSocialOnly,
          weak_website: tplWeakWebsite,
        },
      });
      setStatusMsg('CRM settings saved.');
    } finally {
      setSaving(false);
    }
  };

  const handleLoadDemo = async () => {
    if (!token) return;
    setSeeding(true);
    setStatusMsg(null);
    try {
      const res = await loadDemoData({ token });
      setStatusMsg(
        res.insertedLeads > 0
          ? `Loaded ${res.insertedLeads} realistic US/UK demo leads, 1 pasted-HTML sample preview, and sample live chat messages!`
          : 'Demo data is already loaded in your workspace.'
      );
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 920 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <span className="eyebrow">Workspace Configuration</span>
          <h1 className="type-h2-md" style={{ marginTop: 8 }}>
            Settings &amp; Templates
          </h1>
        </div>

        <button
          type="button"
          className="crm-btn crm-btn-primary"
          disabled={seeding}
          onClick={() => void handleLoadDemo()}
        >
          <Database size={14} />
          {seeding ? 'Loading Demo Data…' : 'Load Demo Data'}
        </button>
      </div>

      {statusMsg && (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            border: '1px solid rgba(52, 211, 153, 0.35)',
            backgroundColor: 'rgba(52, 211, 153, 0.1)',
            color: '#6ee7b7',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 14,
          }}
        >
          <CheckCircle2 size={16} />
          <span>{statusMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'grid', gap: 20 }}>
        {/* Brand, Pricing & Quotas */}
        <div className="crm-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <span className="eyebrow">Brand, Defaults &amp; Free-Tier Cap</span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Brand Name
              </span>
              <input
                className="crm-input"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
              />
            </label>

            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Owner Name
              </span>
              <input
                className="crm-input"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
              />
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Default US Price
              </span>
              <input
                className="crm-input"
                value={defaultPriceUS}
                onChange={(e) => setDefaultPriceUS(e.target.value)}
              />
            </label>

            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Default UK Price
              </span>
              <input
                className="crm-input"
                value={defaultPriceUK}
                onChange={(e) => setDefaultPriceUK(e.target.value)}
              />
            </label>

            <label style={{ display: 'grid', gap: 6 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                Daily Google Places Limit
              </span>
              <input
                className="crm-input"
                type="number"
                min={1}
                max={1000}
                value={dailyPlacesLimit}
                onChange={(e) => setDailyPlacesLimit(Number(e.target.value))}
              />
            </label>
          </div>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Default Zoom Booking / Meeting Link
            </span>
            <input
              className="crm-input"
              type="url"
              placeholder="https://zoom.us/j/... or https://cal.com/..."
              value={defaultZoomUrl}
              onChange={(e) => setDefaultZoomUrl(e.target.value)}
            />
          </label>
        </div>

        {/* Outreach Templates */}
        <div className="crm-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <div>
            <span className="eyebrow">Outreach Message Templates</span>
            <p className="type-small" style={{ color: 'var(--text-muted)', marginTop: 6 }}>
              Available variables:{' '}
              <code>{'{{businessName}}'}</code>, <code>{'{{ownerName}}'}</code>,{' '}
              <code>{'{{brandName}}'}</code>, <code>{'{{city}}'}</code>,{' '}
              <code>{'{{niche}}'}</code>, <code>{'{{offerPrice}}'}</code>,{' '}
              <code>{'{{previewLink}}'}</code>, <code>{'{{auditSummary}}'}</code>
            </p>
          </div>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: 'var(--brand-yellow)', fontSize: 11 }}>
              No Website Template
            </span>
            <textarea
              className="crm-textarea"
              rows={4}
              value={tplNoWebsite}
              onChange={(e) => setTplNoWebsite(e.target.value)}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: '#c084fc', fontSize: 11 }}>
              Social-Only Website Template
            </span>
            <textarea
              className="crm-textarea"
              rows={4}
              value={tplSocialOnly}
              onChange={(e) => setTplSocialOnly(e.target.value)}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: '#fb923c', fontSize: 11 }}>
              Weak / Outdated Website Template
            </span>
            <textarea
              className="crm-textarea"
              rows={4}
              value={tplWeakWebsite}
              onChange={(e) => setTplWeakWebsite(e.target.value)}
            />
          </label>

          <div>
            <button type="submit" className="crm-btn crm-btn-primary" disabled={saving}>
              <Save size={14} /> {saving ? 'Saving…' : 'Save Settings'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
