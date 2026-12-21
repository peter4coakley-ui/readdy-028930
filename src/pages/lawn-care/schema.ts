import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

const LOGO_URL =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

export const lawnCareSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Lawn Care & Mowing',
  name: 'Lawn Care in Charlotte & Concord, NC',
  description:
    'Professional lawn mowing and recurring lawn maintenance for homes in Charlotte and Concord, North Carolina — consistent cuts, crisp edging, trimming, clipping cleanup, and seasonal scheduling from Mainhills Landscaping LLC.',
  url: `${SITE_URL}/lawn-care`,
  provider: {
    '@type': 'HomeAndConstructionBusiness',
    name: 'Mainhills Landscaping LLC',
    telephone: '+1-980-899-7626',
    url: `${SITE_URL}/`,
    image: LOGO_URL,
    logo: LOGO_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Charlotte',
      addressRegion: 'NC',
      addressCountry: 'US',
    },
  },
  areaServed: [
    { '@type': 'City', name: 'Charlotte' },
    { '@type': 'City', name: 'Concord' },
  ],
};