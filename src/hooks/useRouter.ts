import { useCallback, useEffect, useState } from 'react';
import type { AppRoute } from '../types/pharmacy';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/medicines',
  '/about',
  '/compliance',
  '/contact',
  '/admin-preview',
];

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/pharmacist' || cleaned === '/licences' || cleaned === '/licenses') {
    return '/compliance';
  }
  if (VALID_ROUTES.includes(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return '/';
}

export interface RouterState {
  route: AppRoute;
  searchParams: URLSearchParams;
  navigate: (path: string, options?: { replace?: boolean }) => void;
}

export function useRouter(): RouterState {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname,
    search: window.location.search,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const nextPath = `${url.pathname}${url.search}`;
    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (nextPath !== currentPath) {
      if (options?.replace) {
        window.history.replaceState({}, '', nextPath);
      } else {
        window.history.pushState({}, '', nextPath);
      }
      setLocationState({
        pathname: url.pathname,
        search: url.search,
      });
    }
    if (url.hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(url.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return {
    route: normalizePath(locationState.pathname),
    searchParams: new URLSearchParams(locationState.search),
    navigate,
  };
}
