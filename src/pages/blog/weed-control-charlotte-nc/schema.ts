import { SITE_URL, LOGO_IMAGE } from '@/components/seo/site';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp';

export const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Weed Control for Charlotte Lawns: Pre-Emergent Basics',
  description:
    'How pre-emergent and post-emergent weed control works on a Charlotte, NC lawn, why red clay changes the plan, and how to time it around fescue and Bermuda.',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  image: [HERO_IMAGE],
  author: {
    '@type': 'Organization',
    name: 'Mainhills Landscaping LLC',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Mainhills Landscaping LLC',
    telephone: '+1-980-899-7626',
    logo: {
      '@type': 'ImageObject',
      url: LOGO_IMAGE,
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/blog/weed-control-charlotte-nc`,
  },
  url: `${SITE_URL}/blog/weed-control-charlotte-nc`,
};