import { ReactNode, useMemo } from 'react';
import { ConvexProvider, ConvexReactClient } from 'convex/react';

const PRODUCTION_CONVEX_URL = 'https://wooden-corgi-719.convex.cloud';

const rawConvexUrl = (
  import.meta.env.NEXT_PUBLIC_CONVEX_URL ||
  import.meta.env.VITE_CONVEX_URL ||
  (import.meta.env.PROD ? PRODUCTION_CONVEX_URL : '')
).trim();

export const isConvexConfigured = /^https?:\/\/.+/.test(rawConvexUrl);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  const client = useMemo(() => {
    if (!isConvexConfigured) return null;
    return new ConvexReactClient(rawConvexUrl);
  }, []);

  if (!client) {
    return <>{children}</>;
  }

  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
