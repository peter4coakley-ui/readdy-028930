import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applySeoEntry } from './head';
import { getSeoEntry } from './routeSeo';

interface PageMetaProps {
  title?: string;
  description?: string;
}

/**
 * Page-level metadata hook into the centralized SEO manager. Values come from
 * the route registry so every route resolves consistently; the props remain as
 * a fallback for any route that is not registered yet.
 */
export default function PageMeta({ title, description }: PageMetaProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const entry = getSeoEntry(pathname);
    if (entry) {
      applySeoEntry(entry);
      return;
    }
    if (title || description) {
      applySeoEntry({
        path: pathname,
        title: title ?? 'Mainhills Landscaping LLC',
        description:
          description ??
          'Full-service landscaping and outdoor transformations for Charlotte and Concord, North Carolina — sod, seeding, design, walkways, patios and yard renovations.',
        keywords: 'landscaping Charlotte NC, landscape design Concord NC',
        image: '',
        type: 'website',
      });
    }
  }, [pathname, title, description]);

  return null;
}