import { useEffect } from 'react';

export function useNoIndexTitle(title: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    let created = false;
    const prevContent = meta?.getAttribute('content') ?? null;

    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
      created = true;
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (meta) {
        if (created) {
          meta.remove();
        } else if (prevContent !== null) {
          meta.setAttribute('content', prevContent);
        }
      }
    };
  }, [title]);
}
