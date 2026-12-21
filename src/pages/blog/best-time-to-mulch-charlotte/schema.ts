import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

const LOGO_URL =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

export const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'When Is the Best Time to Mulch in Charlotte, NC?',
  description:
    'A practical guide to fall vs. spring mulching in Charlotte and Concord, NC — timing by season, depth, prep, and when to refresh your beds.',
  datePublished: '2026-10-30',
  dateModified: '2026-10-30',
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
      url: LOGO_URL,
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/blog/best-time-to-mulch-charlotte`,
  },
  url: `${SITE_URL}/blog/best-time-to-mulch-charlotte`,
};