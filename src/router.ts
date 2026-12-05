import { useCallback, useEffect, useState } from 'react';

export interface RouteState {
  path: string;
  query: URLSearchParams;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') {
    return { path: '/', query: new URLSearchParams() };
  }
  const [pathPart, queryPart] = raw.split('?');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    path: normalizedPath === '' ? '/' : normalizedPath,
    query: new URLSearchParams(queryPart || ''),
  };
}

export function navigateTo(path: string, params?: Record<string, string>) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  let targetHash = `#${cleanPath}`;
  if (params && Object.keys(params).length > 0) {
    const search = new URLSearchParams(params).toString();
    if (search) {
      targetHash += `?${search}`;
    }
  }
  if (window.location.hash === targetHash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.location.hash = targetHash;
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((path: string, params?: Record<string, string>) => {
    navigateTo(path, params);
  }, []);

  return { route, navigate };
}
