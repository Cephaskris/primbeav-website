import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { useNoIndexTitle } from '../../components/NoIndexHead';

export function AdminLoginPage() {
  useNoIndexTitle('Sign In — Primbeav Private CRM');
  const { authenticated, loading, misconfigured, login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && authenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.ok) {
      navigate('/admin', { replace: true });
    } else {
      setError(res.error || 'Invalid credentials.');
    }
  };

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
      <div
        className="hero-panel"
        style={{
          width: '100%',
          maxWidth: 440,
          padding: 'clamp(28px, 4vw, 40px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img src="/logo.svg" alt="Primbeav Services" style={{ height: 34, width: 'auto' }} />
          <span className="eyebrow">Owner Only</span>
        </div>

        <div>
          <h1 className="type-h3">Primbeav CRM</h1>
          <p className="type-small" style={{ color: 'var(--text-body)', marginTop: 8 }}>
            Private lead engine, website auditor, and live client chat portal for Cephas Chris.
          </p>
        </div>

        {misconfigured && (
          <div
            style={{
              padding: 14,
              borderRadius: 10,
              border: '1px solid rgba(255, 188, 0, 0.35)',
              backgroundColor: 'rgba(255, 188, 0, 0.08)',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}
          >
            <AlertCircle size={16} style={{ color: 'var(--brand-yellow)', flexShrink: 0, marginTop: 2 }} />
            <p className="type-small" style={{ color: 'var(--text-secondary)' }}>
              Set <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{' '}
              <code>ADMIN_SESSION_SECRET</code> in <code>.env.local</code> or Vercel env vars to sign in.
            </p>
          </div>
        )}

        {error && (
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              border: '1px solid rgba(239, 68, 68, 0.35)',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: '#fca5a5',
              fontSize: 13,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
              Owner Email
            </span>
            <input
              className="crm-input"
              type="email"
              required
              autoComplete="username"
              placeholder="cephas@primbeav.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
              Password
            </span>
            <input
              className="crm-input"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button
            type="submit"
            className="crm-btn crm-btn-primary"
            disabled={submitting}
            style={{ marginTop: 6, width: '100%', padding: '13px 18px' }}
          >
            <Lock size={14} />
            {submitting ? 'Signing In…' : 'Sign In to Workspace'}
          </button>
        </form>
      </div>
    </div>
  );
}
