import { SITE_NAME, SITE_URL } from '@/components/seo/site';

const posts = [
  {
    headline:
      'Flower Bed Edging in Charlotte, NC: Why Clean Edges Matter and How to Keep Them',
    path: '/blog/flower-bed-edging-charlotte-nc',
    datePublished: '2026-12-09',
  },
  {
    headline: 'Bag or Mulch Grass Clippings? A Charlotte Lawn Guide',
    path: '/blog/bag-or-mulch-grass-clippings',
    datePublished: '2026-12-02',
  },
  {
    headline: 'Red Clay Soil in Charlotte, NC: What It Means for Lawns',
    path: '/blog/red-clay-soil-charlotte-lawn',
    datePublished: '2026-11-21',
  },
  {
    headline: 'How to Choose a Lawn Care Company in Charlotte, NC',
    path: '/blog/how-to-choose-lawn-care-charlotte-nc',
    datePublished: '2026-11-14',
  },
  {
    headline: 'Winter Lawn Care in Charlotte, NC: What to Do and What to Skip',
    path: '/blog/winter-lawn-care-charlotte-nc',
    datePublished: '2026-11-07',
  },
  {
    headline: 'When Is the Best Time to Mulch in Charlotte, NC?',
    path: '/blog/best-time-to-mulch-charlotte',
    datePublished: '2026-10-30',
  },
  {
    headline: 'How Often Should You Trim Shrubs and Hedges in North Carolina?',
    path: '/blog/how-often-to-trim-shrubs-hedges-nc',
    datePublished: '2026-10-23',
  },
  {
    headline: 'How Often to Mow Your Lawn in Charlotte, NC',
    path: '/blog/how-often-to-mow-lawn-charlotte',
    datePublished: '2026-10-16',
  },
  {
    headline: 'Best Grass Types for Charlotte & Concord, NC Lawns',
    path: '/blog/best-grass-types-charlotte-nc',
    datePublished: '2026-10-09',
  },
  {
    headline: 'Leaf Removal & Yard Cleanup in Charlotte & Concord, NC',
    path: '/blog/leaf-removal-charlotte',
    datePublished: '2026-10-01',
  },
  {
    headline: 'How Much Does Lawn Care Cost in Charlotte & Concord, NC?',
    path: '/blog/lawn-care-cost-charlotte',
    datePublished: '2026-09-24',
  },
  {
    headline: "Mulch vs. Pine Straw: What's Right for Your Charlotte Yard?",
    path: '/blog/mulch-vs-pine-straw-charlotte',
    datePublished: '2026-09-17',
  },
  {
    headline: 'When to Aerate and Overseed Your Lawn in Charlotte & Concord, NC',
    path: '/blog/when-to-aerate-overseed-charlotte',
    datePublished: '2026-09-10',
  },
  {
    headline: 'Fall Lawn Care Checklist for Charlotte & Concord Homeowners',
    path: '/blog/fall-lawn-care-charlotte',
    datePublished: '2026-09-03',
  },
];

export const blogListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  name: 'Mainhills Landscaping Blog',
  description:
    'Practical lawn and landscape care advice for Charlotte and Concord homeowners, from Mainhills Landscaping LLC.',
  url: `${SITE_URL}/blog`,
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.headline,
    url: `${SITE_URL}${post.path}`,
    datePublished: post.datePublished,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  })),
};