import { ReactNode } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useQuery } from 'convex/react';
import {
  Inbox,
  LayoutGrid,
  LogOut,
  Search,
  Settings,
  ShieldAlert,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth';
import { convexApi } from '../../lib/convexApi';
import { isConvexConfigured } from '../../lib/convexClient';
import { useNoIndexTitle } from '../../components/NoIndexHead';

function AdminNavBar({ unreadCount }: { unreadCount: number }) {
  const location = useLocation();
  const { email, logout } = useAdminAuth();

  const navItems = [
    { to: '/admin', label: 'Pipeline', icon: LayoutGrid, exact: true },
    { to: '/admin/inbox', label: 'Inbox', icon: Inbox, badge: unreadCount },
    { to: '/admin/finder', label: 'Lead Finder', icon: Search },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(9, 9, 10, 0.88)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div
        className="container"
        style={{
          minHeight: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          paddingTop: 10,
          paddingBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <img
              src="/logo.svg"
              alt="Primbeav Services"
              style={{ height: 34, width: 'auto', display: 'block' }}
            />
          </Link>
          <span
            className="crm-badge"
            style={{
              backgroundColor: 'rgba(255, 188, 0, 0.14)',
              color: 'var(--brand-yellow)',
              border: '1px solid rgba(255, 188, 0, 0.28)',
            }}
          >
            Owner CRM
          </span>
        </div>

        <nav
          aria-label="Admin CRM"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 4,
            borderRadius: 12,
            border: '1px solid var(--border-hairline)',
            backgroundColor: 'var(--surface-card)',
            flexWrap: 'wrap',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === '/admin' || location.pathname.startsWith('/admin/leads')
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '8px 14px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  backgroundColor: active ? 'var(--brand-yellow)' : 'transparent',
                  color: active ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
                  transition: 'background-color 0.2s ease, color 0.2s ease',
                }}
              >
                <Icon size={15} />
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    style={{
                      minWidth: 18,
                      height: 18,
                      padding: '0 5px',
                      borderRadius: 999,
                      fontSize: 11,
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: active ? 'var(--bg-obsidian)' : 'var(--brand-yellow)',
                      color: active ? 'var(--brand-yellow)' : 'var(--bg-obsidian)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {email && (
            <span
              className="type-mono"
              style={{ color: 'var(--text-muted)', textTransform: 'none', fontSize: 12 }}
            >
              {email}
            </span>
          )}
          <button
            type="button"
            className="crm-btn crm-btn-sm"
            onClick={() => void logout()}
          >
            <LogOut size={13} />
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}

function AdminShellWithConvex({ children }: { children: ReactNode }) {
  const { token } = useAdminAuth();
  const data = useQuery(
    convexApi.leads.listLeads,
    token ? { token } : 'skip'
  );
  const unreadCount = data?.stats.unreadCount ?? 0;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AdminNavBar unreadCount={unreadCount} />
      <main style={{ flex: 1, paddingTop: 28, paddingBottom: 64 }}>
        <div className="container">{children}</div>
      </main>
    </div>
  );
}

export function AdminLayout() {
  useNoIndexTitle('Primbeav CRM — Private Workspace');
  const { loading, authenticated } = useAdminAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-muted)',
        }}
      >
        <span className="eyebrow">Verifying owner session…</span>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!isConvexConfigured) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <AdminNavBar unreadCount={0} />
        <main style={{ flex: 1, paddingTop: 48 }}>
          <div className="container" style={{ maxWidth: 720 }}>
            <div className="hero-panel" style={{ padding: 32, display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--brand-yellow)' }}>
                <ShieldAlert size={20} />
                <span className="type-mono">Convex Backend Not Connected</span>
              </div>
              <h1 className="type-h3">Connect your Convex deployment to activate the CRM.</h1>
              <p className="type-body" style={{ color: 'var(--text-body)' }}>
                Set <code style={{ color: 'var(--text-white)' }}>NEXT_PUBLIC_CONVEX_URL</code> in{' '}
                <code style={{ color: 'var(--text-white)' }}>.env.local</code> (or Vercel Environment Variables) and run{' '}
                <code style={{ color: 'var(--text-white)' }}>npx convex dev</code> to start the real-time backend.
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <AdminShellWithConvex>
      <Outlet />
    </AdminShellWithConvex>
  );
}
