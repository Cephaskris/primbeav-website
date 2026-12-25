import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

interface AdminAuthState {
  loading: boolean;
  authenticated: boolean;
  email: string | null;
  token: string | null;
  misconfigured: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthState | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [misconfigured, setMisconfigured] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/session', {
        method: 'GET',
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        setAuthenticated(false);
        setEmail(null);
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        token?: string;
        misconfigured?: boolean;
      };
      setMisconfigured(Boolean(data.misconfigured));
      if (data.authenticated && data.token) {
        setAuthenticated(true);
        setEmail(data.email ?? null);
        setToken(data.token);
      } else {
        setAuthenticated(false);
        setEmail(null);
        setToken(null);
      }
    } catch {
      setAuthenticated(false);
      setEmail(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(async (emailInput: string, passwordInput: string) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        token?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated || !data.token) {
        return { ok: false, error: data.error || 'Sign in failed.' };
      }
      setAuthenticated(true);
      setEmail(data.email ?? emailInput);
      setToken(data.token);
      setMisconfigured(false);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to reach authentication endpoint.' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } finally {
      setAuthenticated(false);
      setEmail(null);
      setToken(null);
    }
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        loading,
        authenticated,
        email,
        token,
        misconfigured,
        login,
        logout,
        refresh,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
