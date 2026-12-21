import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp';

export default function LawnCareCostCharlotte() {
  return (
    <>
      <PageMeta
        title="Lawn Care Cost in Charlotte, NC: 2026 Pricing Guide"
        description="See what lawn care really costs in Charlotte and Concord, NC — typical 2026 pricing for mowing, mulch, trimming, and cleanups, and what affects your quote."
      />
      <JsonLd data={blogPostSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <Link
              to="/blog"
              className="text-xs tracking-[0.2em] uppercase text-lime hover:text-limebright cursor-pointer inline-flex items-center gap-2"
            >
              <i className="ri-arrow-left-line" /> Back to blog
            </Link>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight mt-6 max-w-3xl">
              How Much Does Lawn Care Cost in Charlotte &amp; Concord, NC?
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>September 24, 2026</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>6 min read</span>
            </div>
          </div>
        </section>

        {/* Article */}
        <article className="bg-cream">
          <div className="max-w-[760px] mx-auto px-4 md:px-8 py-10 md:py-16">
            <div className="rounded-lg overflow-hidden h-56 sm:h-[320px] md:h-[400px]">
              <img
                src={HERO_IMAGE}
                alt="Mainhills crew caring for a residential lawn in Charlotte, NC"
                title="Lawn care cost Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                Here's the short answer: most Charlotte-area homeowners pay roughly{' '}
                <strong>$150–$300 per month</strong> for routine weekly mowing on an average residential
                lot. Full-service care — mowing plus edging, seasonal mulch, and cleanups — and larger or
                overgrown properties run higher, while one-off projects like mulch installs and leaf
                cleanups are quoted per job. Every yard is different, so final pricing always depends on
                the property. Mainhills gives a free quote by text or call at{' '}
                <a href="tel:+19808997626" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                  980-899-7626
                </a>
                .
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Typical lawn care costs in Charlotte &amp; Concord
                </h2>
                <p className="mt-4">
                  These ranges reflect real Charlotte and Concord residential work in 2026. Treat them
                  as ballpark figures — your exact number comes from a quick look at your lot.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Mowing &amp; routine lawn care
                </h3>
                <p className="mt-3">
                  Expect about <strong>$40–$80 per visit</strong> for an average yard, which works out to
                  roughly <strong>$150–$300 per month</strong> on weekly service. How often you mow and
                  the size of the property are the two biggest levers — a tight quarter-acre lot and a
                  sprawling half-acre with a tricky fence line won't price the same.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Mulch &amp; bed refresh
                </h3>
                <p className="mt-3">
                  Mulch typically runs <strong>$60–$120 per cubic yard installed</strong>, and most
                  residential beds need somewhere between <strong>3 and 10 yards</strong>. The material
                  matters too — hardwood mulch and pine straw (or pine needles) are priced differently,
                  so it's worth deciding which look you want before we quote.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Trimming &amp; cleanups
                </h3>
                <p className="mt-3">
                  Trimming and cleanup work is usually <strong>$50–$100 per hour</strong>, or{' '}
                  <strong>$150–$500 per job</strong> depending on how overgrown things are, how many
                  leaves have piled up, and how easy your property is to access. Heavier late-fall leaf
                  loads land at the top of that range.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Landscape detail &amp; one-off projects
                </h3>
                <p className="mt-3">
                  Detail work is project-based and often starts around <strong>$300 and up</strong>.
                  Edging, gravel areas, and bed shaping are all quoted after a look at the property,
                  since the amount of prep and shaping varies so much from yard to yard.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What actually drives the price
                </h2>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-6">
                  Lawn size and property shape
                </h3>
                <p className="mt-3">
                  Square footage is the starting point, but shape matters just as much. Lots with slopes,
                  narrow side yards, or lots of obstacles take longer per pass than an open lawn of the
                  same size.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-6">
                  Service frequency
                </h3>
                <p className="mt-3">
                  Weekly service is the most efficient and usually the best value per visit. Biweekly or
                  one-time visits cost more per cut because the grass is taller and the work is heavier.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-6">
                  Condition and overgrowth
                </h3>
                <p className="mt-3">
                  A yard that's been let go takes extra passes, extra hauling, and extra time. Once it's
                  back in shape, ongoing service is usually more affordable than the catch-up job.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-6">
                  Materials
                </h3>
                <p className="mt-3">
                  Mulch, pine straw, and soil aren't all priced the same, and the quantity you need
                  scales with your bed square footage. We'll always walk you through the material options
                  before quoting.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Flat rate vs. hourly — what to ask for
                </h2>
                <p className="mt-4">
                  A <strong>flat rate</strong> is a fixed price per visit or per job, so you know exactly
                  what you're paying — ideal for routine mowing and for projects with a clear scope. An{' '}
                  <strong>hourly rate</strong> makes sense for open-ended work where the amount of labor
                  is hard to predict up front, like a big cleanup or a weedy overgrown bed. When you ask
                  for a quote, it's fair to ask which one you're getting, so there are no surprises later.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why fall is a smart time to book lawn care in Charlotte
                </h2>
                <p className="mt-4">
                  Late September and October are a sweet spot here. Growth slows and the weather cools,
                  so lawns recover well, leaves start to fall and need clearing, and it's the perfect
                  window to get your beds mulched before winter sets in. Booking ahead also means your
                  yard is ready and looking sharp before the holidays. For a deeper dive, see our{' '}
                  <Link to="/blog/fall-lawn-care-charlotte" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    fall lawn care checklist
                  </Link>{' '}
                  and our guide on{' '}
                  <Link to="/blog/when-to-aerate-overseed-charlotte" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    aerating and overseeding
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  How to get an accurate quote
                </h2>
                <ol className="mt-4 list-decimal pl-5 space-y-3">
                  <li>Measure or roughly describe your lot — square footage or acreage is enough.</li>
                  <li>Know how often you want service — weekly, biweekly, or a one-time visit.</li>
                  <li>Note any trouble spots — slopes, overgrowth, heavy leaves, or tight access.</li>
                  <li>
                    Text or call Mainhills at{' '}
                    <a href="tel:+19808997626" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                      980-899-7626
                    </a>{' '}
                    for a free quote, or{' '}
                    <Link to="/#contact" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                      request a quote online
                    </Link>
                    .
                  </li>
                </ol>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently asked questions
                </h2>
                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How much is lawn mowing per month in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Most Charlotte-area homeowners pay roughly $150–$300 per month for weekly mowing on
                      an average residential lot. Larger, overgrown, or harder-to-access yards run higher,
                      and biweekly or one-time service is priced per visit.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Do I need a contract for lawn care?
                    </h3>
                    <p className="mt-3">
                      No — Mainhills works with both one-time visits and ongoing care, so there's no
                      obligation to sign a long contract. Many homeowners simply keep a weekly or
                      biweekly schedule because it keeps the yard consistently tidy.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      What's the difference between lawn care and landscaping?
                    </h3>
                    <p className="mt-3">
                      Lawn care is the ongoing upkeep — mowing, edging, trimming, and cleanups. Landscaping
                      is the design and detail side: mulch and bed work, planting, gravel, and shaping beds.
                      Mainhills handles both, so your whole property can be cared for in one place.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How often should mulch be refreshed in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Most hardwood mulch beds look good for about a year before needing a top-up, while
                      pine straw usually needs refreshing once or twice a year. Fall is an ideal time to
                      refresh, so beds stay insulated through winter.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Want a real number for your yard?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Tell Mainhills about your Charlotte or Concord property and we'll put together a free quote — no obligation.
                </p>
              </div>
              <Link
                to="/#contact"
                className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                Request a free estimate <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </article>
      </BlogLayout>
    </>
  );
}