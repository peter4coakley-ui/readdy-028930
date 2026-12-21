import { SITE_URL } from '@/components/seo/site';
import { IMAGES, services } from '@/data/site';

export const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Landscaping services in Charlotte & Concord, NC',
  serviceType: 'Landscaping design, sod and planting',
  description:
    'Residential landscaping in Charlotte and Concord, North Carolina — landscape design and installation, sod, lawn seeding, tree and shrub planting, new construction landscaping, grading and topsoil, walkways, patios, mulch and ongoing lawn care.',
  url: `${SITE_URL}/services`,
  provider: {
    '@type': 'HomeAndConstructionBusiness',
    name: 'Mainhills Landscaping LLC',
    telephone: '+1-980-899-7626',
    url: `${SITE_URL}/`,
    image: IMAGES.overview,
    logo: IMAGES.logo,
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Landscaping services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.detail,
      },
    })),
  },
};