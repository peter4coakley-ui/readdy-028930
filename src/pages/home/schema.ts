import { SITE_URL } from '@/components/seo/site';
import { IMAGES, services } from '@/data/site';

export { SITE_URL };

export const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Mainhills Landscaping LLC',
  description:
    'Landscaping design and installation for residential properties in Charlotte and Concord, North Carolina — sod installation, lawn seeding, tree and shrub planting, new construction landscaping, beds, walkways, patios, grading and ongoing lawn care.',
  url: `${SITE_URL}/`,
  telephone: '+1-980-899-7626',
  image: IMAGES.overview,
  logo: IMAGES.logo,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Charlotte',
    addressRegion: 'NC',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Charlotte' },
    { '@type': 'City', name: 'Concord' },
  ],
  sameAs: ['https://www.instagram.com/mainhillslandscapingllc'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Landscaping, sod & planting services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.short,
      },
    })),
  },
  makesOffer: {
    '@type': 'Offer',
    name: 'Free landscape estimate',
    description:
      'Free estimates for residential landscaping, sod, seeding, planting and new construction landscaping in Charlotte and Concord, NC.',
  },
};