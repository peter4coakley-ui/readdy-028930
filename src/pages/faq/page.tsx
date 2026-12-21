import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import FaqAccordion from '@/pages/faq/components/FaqAccordion';
import { faqGroups, allFaqs } from '@/pages/faq/faqs';
import { faqPageSchema } from './schema';

const guides = [
  {
    title: 'How Much Does Lawn Care Cost in Charlotte & Concord, NC?',
    desc: 'Typical 2026 pricing for mowing, mulch, trimming, and cleanups.',
    to: '/blog/lawn-care-cost-charlotte',
  },
  {
    title: 'Fall Lawn Care Checklist for Charlotte & Concord Homeowners',
    desc: 'A seasonal checklist for mowing, mulching, trimming, and cleanup.',
    to: '/blog/fall-lawn-care-charlotte',
  },
  {
    title: 'When to Aerate and Overseed Your Lawn in Charlotte & Concord, NC',
    desc: 'The best window for tall fescue, plus prep, aftercare, and cost.',
    to: '/blog/when-to-aerate-overseed-charlotte',
  },
  {
    title: "Mulch vs. Pine Straw: What's Right for Your Charlotte Yard?",
    desc: 'Cost, looks, longevity, and weed control compared for local beds.',
    to: '/blog/mulch-vs-pine-straw-charlotte',
  },
];

export default function Faq() {
  return (
    <>
      <PageMeta
        title="Lawn Care FAQ Charlotte NC | Mainhills Landscaping"
        description="Lawn care and landscaping FAQs for Charlotte and Concord, NC homeowners — mowing, mulch, cleanups, pricing, and how to request a free estimate from Mainhills Landscaping LLC."
      />
      <JsonLd data={faqPageSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-lime" /> The grounds, considered.
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight max-w-3xl">
              Lawn Care &amp; Landscaping FAQs
            </h1>
            <p className="mt-6 text-cream/80 max-w-2xl text-base md:text-lg leading-relaxed">
              Straight answers to the questions Charlotte and Concord homeowners ask most — what lawn
              care costs, how often to mow, when to mulch, and how to get started with Mainhills. No
              fluff, just the practical details.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm">
              <span className="inline-flex items-center gap-2 bg-cream/10 border border-cream/20 rounded-full px-4 py-2">
                <i className="ri-map-pin-line text-lime" /> Charlotte &amp; Concord, NC
              </span>
              <a
                href="tel:+19808997626"
                className="inline-flex items-center gap-2 bg-cream/10 border border-cream/20 rounded-full px-4 py-2 hover:bg-cream/20 cursor-pointer"
              >
                <i className="ri-phone-line text-lime" /> 980-899-7626
              </a>
              <span className="inline-flex items-center gap-2 bg-cream/10 border border-cream/20 rounded-full px-4 py-2">
                <i className="ri-question-line text-lime" /> {allFaqs.length} common questions
              </span>
            </div>
          </div>
        </section>

        {/* FAQ content */}
        <section id="faq" className="bg-cream py-12 md:py-20">
          <div className="max-w-[1000px] mx-auto px-4 md:px-8">
            <p className="text-xs tracking-[0.25em] uppercase text-forest/60 mb-4">Answers, plainly</p>
            <h4 className="font-display text-2xl md:text-3xl leading-tight text-forest">
              Everything homeowners ask before booking
            </h4>

            <div className="mt-10 md:mt-14 space-y-12 md:space-y-16">
              {faqGroups.map((group, gi) => (
                <div key={group.title}>
                  <h2 className="font-display text-xl md:text-2xl leading-tight text-forest flex items-center gap-3">
                    <span className="text-lime text-sm">{String(gi + 1).padStart(2, '0')}</span>
                    {group.title}
                  </h2>
                  <FaqAccordion items={group.items} idPrefix={`faq-${gi}`} />
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-forest/15 pt-8">
              <p className="text-sm text-forest/70">
                Still have a question about your Charlotte or Concord yard? Call or text{' '}
                <a href="tel:+19808997626" className="font-medium text-forest underline underline-offset-4 cursor-pointer">
                  980-899-7626
                </a>
                .
              </p>
              <Link
                to="/#contact"
                className="px-6 py-3 bg-forest text-cream rounded-md hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                Request a free estimate <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </section>

        {/* Guides */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="max-w-[1000px] mx-auto mb-8 md:mb-12">
              <p className="text-xs tracking-[0.25em] uppercase text-forest/60 mb-3">Keep reading</p>
              <h2 className="font-display text-2xl md:text-4xl leading-tight">
                Seasonal guides from the <span className="font-italic-serif">fieldbook.</span>
              </h2>
            </div>
            <div className="max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              {guides.map((g) => (
                <Link
                  key={g.to}
                  to={g.to}
                  className="group bg-cream rounded-lg p-5 md:p-6 flex flex-col cursor-pointer"
                >
                  <h3 className="font-display text-lg md:text-xl leading-snug">{g.title}</h3>
                  <p className="mt-2 text-sm text-forest/70 flex-1">{g.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.25em] uppercase text-cream/60 mb-3">Ready when you are</p>
                <h2 className="font-display text-2xl md:text-4xl leading-tight max-w-xl">
                  Tell us what needs attention.
                </h2>
                <p className="mt-3 text-cream/75 text-sm md:text-base max-w-lg">
                  Residential lawn care, mulch, trimming, cleanups, and landscape detail for homes in
                  Charlotte and Concord, NC. Free estimates, no contract required.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
                <Link
                  to="/#contact"
                  className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Request a quote <i className="ri-arrow-right-up-line" />
                </Link>
                <a
                  href="sms:+19808997626"
                  className="px-6 py-4 border border-cream/40 rounded-md hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  <i className="ri-message-3-line" /> Text 980-899-7626
                </a>
              </div>
            </div>
          </div>
        </section>
      </BlogLayout>
    </>
  );
}