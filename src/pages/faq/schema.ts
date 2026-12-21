import { allFaqs } from './faqs';

import { SITE_URL } from '@/components/seo/site';

export { SITE_URL };

export const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/faq#faq`,
  name: 'Landscaping & Lawn Care FAQs',
  url: `${SITE_URL}/faq`,
  mainEntity: allFaqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};