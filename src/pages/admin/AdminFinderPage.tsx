import { FormEvent, useState } from 'react';
import { useAction, useMutation, useQuery } from 'convex/react';
import {
  AlertCircle,
  CheckCircle2,
  Pause,
  Play,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { convexApi, CountryCode } from '../../lib/convexApi';
import { formatRelativeTime } from '../../lib/crmHelpers';

export function AdminFinderPage() {
  const { token } = useAdminAuth();

  const usage = useQuery(convexApi.settings.getDailyUsage, token ? { token } : 'skip');
  const jobs = useQuery(convexApi.finder.listSearchJobs, token ? { token } : 'skip');

  const runSearchNow = useAction(convexApi.finder.runSearchNow);
  const createSearchJob = useMutation(convexApi.finder.createSearchJob);
  const toggleSearchJob = useMutation(convexApi.finder.toggleSearchJob);
  const deleteSearchJob = useMutation(convexApi.finder.deleteSearchJob);

  const [niche, setNiche] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState<CountryCode>('US');
  const [running, setRunning] = useState(false);
  const [runningJobId, setRunningJobId] = useState<string | null>(null);

  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [jobNiche, setJobNiche] = useState('');
  const [jobCity, setJobCity] = useState('');
  const [jobCountry, setJobCountry] = useState<CountryCode>('US');
  const [savingJob, setSavingJob] = useState(false);

  const quotaPct = usage
    ? Math.min(100, Math.round((usage.placesRequests / Math.max(1, usage.dailyPlacesLimit)) * 100))
    : 0;
  const quotaReached = usage ? usage.placesRequests >= usage.dailyPlacesLimit : false;

  const handleRunImmediate = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !niche.trim() || !city.trim()) return;
    setRunning(true);
    setResultMsg(null);
    setErrorMsg(null);
    try {
      const res = await runSearchNow({
        token,
        niche: niche.trim(),
        city: city.trim(),
        country,
      });
      setResultMsg(
        `Found ${res.discovered} businesses — added ${res.inserted} new audited leads (${res.skippedDuplicates} duplicates skipped). Quota: ${res.placesUsedToday}/${res.dailyPlacesLimit}.`
      );
    } catch (err) {
      const msg =
        err && typeof err === 'object' && 'data' in err && typeof err.data === 'string'
          ? err.data
          : err instanceof Error
            ? err.message
            : 'Search failed.';
      setErrorMsg(msg);
    } finally {
      setRunning(false);
    }
  };

  const handleRunSavedJob = async (job: {
    _id: string;
    niche: string;
    city: string;
    country: CountryCode;
  }) => {
    if (!token) return;
    setRunningJobId(job._id);
    setResultMsg(null);
    setErrorMsg(null);
    try {
      const res = await runSearchNow({
        token,
        niche: job.niche,
        city: job.city,
        country: job.country,
        jobId: job._id,
      });
      setResultMsg(
        `"${job.niche} in ${job.city}" complete: ${res.inserted} new leads added (${res.skippedDuplicates} duplicates skipped).`
      );
    } catch (err) {
      const msg =
        err && typeof err === 'object' && 'data' in err && typeof err.data === 'string'
          ? err.data
          : err instanceof Error
            ? err.message
            : 'Job failed.';
      setErrorMsg(msg);
    } finally {
      setRunningJobId(null);
    }
  };

  const handleAddJob = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !jobNiche.trim() || !jobCity.trim()) return;
    setSavingJob(true);
    try {
      await createSearchJob({
        token,
        niche: jobNiche.trim(),
        city: jobCity.trim(),
        country: jobCountry,
      });
      setJobNiche('');
      setJobCity('');
    } finally {
      setSavingJob(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <span className="eyebrow">Google Places API (New) + $0 HTML Auditor</span>
          <h1 className="type-h2-md" style={{ marginTop: 8 }}>
            Lead Finder &amp; Saved Searches
          </h1>
        </div>

        {/* Live Quota Card */}
        <div className="crm-card" style={{ padding: '12px 18px', minWidth: 240, display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Daily Places Quota ({usage?.dateKey ?? 'Today'})
            </span>
            <span className="type-mono" style={{ color: quotaReached ? '#f87171' : 'var(--brand-yellow)', fontSize: 11 }}>
              {usage ? `${usage.placesRequests} / ${usage.dailyPlacesLimit}` : '0 / 100'}
            </span>
          </div>
          <div style={{ height: 6, borderRadius: 999, backgroundColor: 'var(--surface-elevated)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${quotaPct}%`,
                height: '100%',
                backgroundColor: quotaReached ? '#ef4444' : 'var(--brand-yellow)',
              }}
            />
          </div>
        </div>
      </div>

      {resultMsg && (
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
          <span>{resultMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            border: '1px solid rgba(239, 68, 68, 0.35)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: '#fca5a5',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 14,
          }}
        >
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Run Immediate Search */}
      <div className="hero-panel" style={{ padding: 26, display: 'grid', gap: 18 }}>
        <div>
          <span className="eyebrow">On-Demand Discovery</span>
          <h2 className="type-h4" style={{ marginTop: 4 }}>
            Run Immediate Search &amp; Audit
          </h2>
          <p className="type-small" style={{ color: 'var(--text-body)', marginTop: 4 }}>
            Fetches up to 15 local businesses with minimal Google Places field masks, automatically classifies No-Website / Social-Only / Weak sites via our $0 HTML auditor, deduplicates, and scores each lead.
          </p>
        </div>

        <form
          onSubmit={handleRunImmediate}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
            alignItems: 'end',
          }}
        >
          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Niche / Service
            </span>
            <input
              className="crm-input"
              required
              placeholder="e.g. Roofing Contractor, Plumber, Dentist"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              City / Area
            </span>
            <input
              className="crm-input"
              required
              placeholder="e.g. Austin, TX or Manchester"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              Country
            </span>
            <select
              className="crm-select"
              value={country}
              onChange={(e) => setCountry(e.target.value as CountryCode)}
            >
              <option value="US">United States (US)</option>
              <option value="UK">United Kingdom (UK)</option>
            </select>
          </label>

          <button
            type="submit"
            className="crm-btn crm-btn-primary"
            disabled={running || quotaReached}
            style={{ height: 43 }}
          >
            <Search size={14} />
            {running ? 'Searching & Auditing…' : 'Run Search Now'}
          </button>
        </form>
      </div>

      {/* Saved Daily Automated Searches */}
      <div className="crm-card" style={{ padding: 24, display: 'grid', gap: 18 }}>
        <div>
          <span className="eyebrow">Automated Daily Cron (08:00 UTC)</span>
          <h2 className="type-h4" style={{ marginTop: 4 }}>
            Saved Search Jobs
          </h2>
          <p className="type-small" style={{ color: 'var(--text-body)', marginTop: 4 }}>
            Active jobs run automatically every morning via Convex Crons and stop immediately if your daily Places cap is reached.
          </p>
        </div>

        <form
          onSubmit={handleAddJob}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 10,
            alignItems: 'end',
          }}
        >
          <input
            className="crm-input"
            required
            placeholder="Niche (e.g. Med Spa)"
            value={jobNiche}
            onChange={(e) => setJobNiche(e.target.value)}
          />
          <input
            className="crm-input"
            required
            placeholder="City (e.g. London)"
            value={jobCity}
            onChange={(e) => setJobCity(e.target.value)}
          />
          <select
            className="crm-select"
            value={jobCountry}
            onChange={(e) => setJobCountry(e.target.value as CountryCode)}
          >
            <option value="US">US</option>
            <option value="UK">UK</option>
          </select>
          <button type="submit" className="crm-btn" disabled={savingJob} style={{ height: 43 }}>
            <Plus size={14} /> Add Daily Job
          </button>
        </form>

        <div className="crm-table-wrap">
          <table className="crm-table" style={{ minWidth: 640 }}>
            <thead>
              <tr>
                <th>Status</th>
                <th>Niche &amp; Target</th>
                <th>Last Run</th>
                <th>New Leads</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs && jobs.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>
                    No saved daily search jobs yet.
                  </td>
                </tr>
              ) : (
                (jobs ?? []).map((job) => (
                  <tr key={job._id}>
                    <td>
                      <span
                        className="crm-badge"
                        style={{
                          backgroundColor: job.active
                            ? 'rgba(52, 211, 153, 0.14)'
                            : 'rgba(116, 119, 127, 0.16)',
                          color: job.active ? '#34d399' : 'var(--text-muted)',
                        }}
                      >
                        {job.active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600 }}>{job.niche}</span>
                      <span style={{ color: 'var(--text-muted)', marginLeft: 8, fontSize: 13 }}>
                        {job.city} ({job.country})
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                      {formatRelativeTime(job.lastRunAt)}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      {job.lastResultCount ?? '—'}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="crm-btn crm-btn-sm crm-btn-primary"
                          disabled={runningJobId === job._id || quotaReached}
                          onClick={() => void handleRunSavedJob(job)}
                        >
                          <Play size={12} />
                          {runningJobId === job._id ? 'Running…' : 'Run Now'}
                        </button>
                        <button
                          type="button"
                          className="crm-btn crm-btn-sm"
                          onClick={() =>
                            token &&
                            void toggleSearchJob({
                              token,
                              jobId: job._id,
                              active: !job.active,
                            })
                          }
                        >
                          {job.active ? <Pause size={12} /> : <Play size={12} />}
                          {job.active ? 'Pause' : 'Resume'}
                        </button>
                        <button
                          type="button"
                          className="crm-btn crm-btn-sm crm-btn-danger"
                          onClick={() =>
                            token && void deleteSearchJob({ token, jobId: job._id })
                          }
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
