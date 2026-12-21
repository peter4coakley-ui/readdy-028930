import { SITE_URL, LOGO_IMAGE } from '@/components/seo/site';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp';

export const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Red Clay Soil in Charlotte, NC: What It Means for Lawns',
  description:
    "Charlotte's red clay is dense, slow to drain and easy to compact. What that means for mowing, mulch, aeration and healthy grass in Charlotte and Concord.",
  datePublished: '2026-11-21',
  dateModified: '2026-11-21',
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
    '@id': `${SITE_URL}/blog/red-clay-soil-charlotte-lawn`,
  },
  url: `${SITE_URL}/blog/red-clay-soil-charlotte-lawn`,
};