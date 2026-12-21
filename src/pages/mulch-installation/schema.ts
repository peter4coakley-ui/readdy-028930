import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

const LOGO_URL =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

export const mulchFaqs = [
  {
    q: 'Do you install pine straw as well as mulch?',
    a: 'Yes. Mainhills installs hardwood mulch, pine straw, and pine bark, so the ground cover can be matched to the beds and to the look you want. If you are not sure which suits your property, tell us about the beds and we will recommend the right one.',
  },
  {
    q: 'What is the best time of year to mulch in Charlotte?',
    a: 'September through October is the ideal window in Charlotte and Concord. The soil is still warm enough for roots to keep growing while the fresh layer insulates them for the cooler nights ahead. March and April is the other good window, refreshing beds before the summer heat arrives.',
  },
  {
    q: 'How is mulch installation priced?',
    a: 'One-off projects like mulch installs are quoted per job, after we have seen the property. The quote request form asks for your address and a square footage estimate so the scope can be judged accurately. Mainhills gives a free quote and no contract is required.',
  },
  {
    q: 'Do you offer one-time or recurring care?',
    a: 'Both. A single bed refresh is a common one-time project, and it can also be folded into steady seasonal care so the beds are refreshed on a rhythm rather than whenever they start to look tired.',
  },
];

export const mulchServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Mulch & Pine Straw Installation',
  name: 'Mulch & Pine Straw Installation',
  description:
    'Hardwood mulch, pine straw, and pine bark installation with clean bed edges for homes in Charlotte and Concord, North Carolina, from Mainhills Landscaping LLC.',
  url: `${SITE_URL}/mulch-installation`,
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

export const mulchFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/mulch-installation#faq`,
  url: `${SITE_URL}/mulch-installation`,
  mainEntity: mulchFaqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};