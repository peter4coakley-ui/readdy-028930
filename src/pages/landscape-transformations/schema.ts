import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

const LOGO_URL =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

export const transformationFaqs = [
  {
    q: 'Does Mainhills take on a full outdoor project or just routine upkeep?',
    a: 'Both. Recurring care covers mowing, mulch, trimming and cleanups. Outdoor transformations are the project side of the work: sod installation, lawn seeding, yard renovations, landscape design, walkways, patios, and other improvements that change how a space looks and how it is used.',
  },
  {
    q: 'Can you work from an idea I already have?',
    a: 'Yes. Tell us what you are picturing — a new walkway, a patio, a lawn that actually holds up, a front bed that finally looks deliberate — and Mainhills will work from that rather than handing you a standard package. The details get worked out once the property has been seen.',
  },
  {
    q: 'What if my yard only needs part of the work?',
    a: 'That is common. A transformation can be as small as reworking one bed line or reseeding a thin patch of lawn, and it can be as large as a new patio and walkway together. Say what is bothering you most and the scope will be shaped around that.',
  },
  {
    q: 'How do I start a project with Mainhills?',
    a: 'Send the service and the location first. You can use the quote request form, or call or text 980-899-7626. From there Mainhills will connect with you about the property, the scope and a practical next step.',
  },
];

export const transformationServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Landscaping & Outdoor Transformations',
  name: 'Landscaping & Outdoor Transformations in Charlotte & Concord, NC',
  description:
    'Landscaping and outdoor transformations for homes in Charlotte and Concord, North Carolina — sod installation, lawn seeding, yard renovations, landscape design, walkways, patios, and other outdoor improvements from Mainhills Landscaping LLC.',
  url: `${SITE_URL}/landscape-transformations`,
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Outdoor transformations',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sod installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lawn seeding' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Yard renovations' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Landscape design' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Walkways' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Patios' } },
    ],
  },
};

export const transformationFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/landscape-transformations#faq`,
  url: `${SITE_URL}/landscape-transformations`,
  mainEntity: transformationFaqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};