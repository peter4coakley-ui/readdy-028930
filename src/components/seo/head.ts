import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from './site';

export interface SeoEntry {
  title: string;
  description: string;
  keywords: string;
  path: string;
  image: string;
  type: 'website' | 'article';
  noindex?: boolean;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Writes every managed head value for the resolved route so metadata from a
 * previous route can never leak into the next one.
 */
export function applySeoEntry(entry: SeoEntry) {
  const url = absoluteUrl(entry.path);
  const image = entry.image || DEFAULT_OG_IMAGE;

  document.title = entry.title;

  setMeta('name', 'description', entry.description);
  setMeta('name', 'keywords', entry.keywords);
  setCanonical(url);

  setMeta('property', 'og:title', entry.title);
  setMeta('property', 'og:description', entry.description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:type', entry.type);
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:locale', 'en_US');
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:alt', entry.title);

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', entry.title);
  setMeta('name', 'twitter:description', entry.description);
  setMeta('name', 'twitter:image', image);
  setMeta('name', 'twitter:image:alt', entry.title);

  if (entry.noindex) {
    setMeta('name', 'robots', 'noindex, follow');
  } else {
    removeMeta('name', 'robots');
  }
}

/** Fallback used for routes that are not part of the public, indexable site. */
export function buildNotFoundEntry(): SeoEntry {
  return {
    title: 'Page Not Found | Mainhills Landscaping LLC',
    description:
      'This page is not available. Explore lawn care, yard cleanup, the blog and answers to common questions from Mainhills Landscaping LLC in Charlotte and Concord, NC.',
    keywords: 'landscaping Charlotte NC, lawn care Concord NC',
    path: '/',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    noindex: true,
  };
}