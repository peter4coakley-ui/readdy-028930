import { SITE_URL, LOGO_IMAGE } from '@/components/seo/site';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

export const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline:
    'Flower Bed Edging in Charlotte, NC: Why Clean Edges Matter and How to Keep Them',
  description:
    'How to edge flower beds so mulch stays put and beds look crisp — spade-cut trenches vs installed edging, timing in Charlotte, and mistakes to avoid.',
  datePublished: '2026-12-09',
  dateModified: '2026-12-09',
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
    '@id': `${SITE_URL}/blog/flower-bed-edging-charlotte-nc`,
  },
  url: `${SITE_URL}/blog/flower-bed-edging-charlotte-nc`,
};