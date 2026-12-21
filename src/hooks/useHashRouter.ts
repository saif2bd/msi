import { useCallback, useEffect, useState } from 'react';

function normalizeHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  const path = raw.startsWith('/') ? raw : `/${raw}`;
  // Strip trailing slash except root
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export function useHashRouter() {
  const [path, setPath] = useState<string>(() => normalizeHash());

  useEffect(() => {
    const handleHashChange = () => {
      setPath(normalizeHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const normalized = target.length > 1 && target.endsWith('/') ? target.slice(0, -1) : target;
    if (window.location.hash === `#${normalized}`) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = `#${normalized}`;
  }, []);

  return { path, navigate };
}

export function hrefFor(path: string): string {
  const target = path.startsWith('/') ? path : `/${path}`;
  return `#${target}`;
}
