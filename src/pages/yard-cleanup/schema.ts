import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

const LOGO_URL =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

export const yardCleanupFaqs = [
  {
    q: 'Can I book a cleanup without a recurring mowing plan?',
    a: 'Yes. Mainhills handles one-time projects as well as recurring care, so a single cleanup, a trimming pass, or a mulch install can be booked on its own without signing up for regular mowing. If you decide later that you want steady visits, that can be added whenever it makes sense for your property.',
  },
  {
    q: 'Does Mainhills clear leaves as well as overgrowth?',
    a: 'Both fall under trimming and cleanups. Leaves, loose debris, and overgrowth are handled together, with an eye for the overall shape of the property rather than one isolated pile. Tell us what has built up when you send your request so the scope is clear from the start.',
  },
  {
    q: 'What information do you need for a cleanup quote?',
    a: 'The quote request form asks for your name, best phone number, email, property address or neighborhood, a square footage estimate, the best time to reach you, what needs attention, and a few details about the project. A square footage estimate helps most, since cleanup scope follows the size of the property.',
  },
  {
    q: 'Which areas does Mainhills cover for cleanups?',
    a: 'Mainhills serves Charlotte and Concord, North Carolina, and the surrounding area. Because the service area is confirmed before anything is scheduled, send your address or neighborhood with your request and the team will let you know whether the property falls inside it.',
  },
];

export const yardCleanupServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Yard Cleanup & Leaf Removal',
  name: 'Yard Cleanup & Leaf Removal',
  description:
    'One-time and seasonal yard cleanups for homes in Charlotte and Concord, North Carolina — leaves, overgrowth, loose debris, trimming, and tidy beds from Mainhills Landscaping LLC.',
  url: `${SITE_URL}/yard-cleanup`,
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

export const yardCleanupFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/yard-cleanup#faq`,
  url: `${SITE_URL}/yard-cleanup`,
  mainEntity: yardCleanupFaqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};