import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applySeoEntry, buildNotFoundEntry } from './head';
import { getSeoEntry } from './routeSeo';

/**
 * Single route-aware SEO manager. On every route change it rewrites the title,
 * description, keywords, canonical, Open Graph and Twitter values from the
 * route registry, so nothing from the previous route lingers.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const entry = getSeoEntry(pathname);
    applySeoEntry(entry ?? buildNotFoundEntry());
  }, [pathname]);

  return null;
}