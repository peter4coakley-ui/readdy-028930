import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

export default function FallLawnCareCharlotte() {
  return (
    <>
      <PageMeta
        title="Fall Lawn Care Checklist for Charlotte & Concord Homeowners | Mainhills Landscaping"
        description="A practical fall lawn care checklist for Charlotte and Concord homeowners. Get your yard ready for cooler weather with mowing, mulching, trimming, and cleanup tips from Mainhills Landscaping."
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
              Fall Lawn Care Checklist for Charlotte & Concord Homeowners
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>September 3, 2026</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>5 min read</span>
            </div>
          </div>
        </section>

        {/* Article */}
        <article className="bg-cream">
          <div className="max-w-[760px] mx-auto px-4 md:px-8 py-10 md:py-16">
            <div className="rounded-lg overflow-hidden h-56 sm:h-[320px] md:h-[400px]">
              <img
                src={HERO_IMAGE}
                alt="Freshly striped lawn in Charlotte ready for fall"
                title="Fall lawn care Charlotte & Concord"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                Autumn in the Charlotte area is a turning point for your lawn — and one of the best
                opportunities of the year to set it up for the seasons ahead. As North Carolina eases
                out of hot, humid summers and into milder winters, your grass gets a short but valuable
                window to recover and strengthen before it goes dormant. This checklist walks through
                the mowing, mulching, trimming, and cleanup tasks that matter most for Charlotte and
                Concord homeowners right now.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why Fall Lawn Care Matters in the Carolinas
                </h2>
                <p className="mt-4">
                  In Charlotte and Concord, summer is hard on grass. Weeks of heat, humidity, and
                  afternoon thunderstorms push turf to its limits, and by September many lawns are
                  worn, thinned, or patchy in the high-traffic spots. Fall changes that equation. The
                  milder temperatures and steadier moisture create the conditions grass loves most — a
                  stretch where roots can grow deep and blades can recover without fighting the stress
                  of July and August.
                </p>
                <p className="mt-4">
                  This is the window when the work you do now pays off next spring. Stronger roots going
                  into winter mean a lawn that greens up faster, fills in bare spots, and shrugs off
                  weeds with less effort when the weather warms back up. Skip the fall attention and
                  you're asking a stressed, tired lawn to carry itself through winter on its own.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Mowing Adjustments for Cooler Weather
                </h2>
                <p className="mt-4">
                  Your mowing routine shouldn't stay the same all year, and fall is when the
                  adjustments matter most. As growth slows with the cooler nights, raise your cutting
                  height gradually — aim to leave the grass a little taller than your summer setting. A
                  slightly taller cut in Charlotte's climate shades the soil, holds moisture, and
                  protects the crown of the plant as temperatures dip.
                </p>
                <p className="mt-4">
                  Keep mowing as long as the grass keeps growing. For most Charlotte and Concord lawns,
                  that means the final cut of the season usually lands in late November or early
                  December, after the first real cold snap slows growth for good. That last pass should
                  leave the lawn tidy but not scalped — cutting too short right before winter exposes
                  roots to cold and frost that a taller canopy would otherwise cushion. If you'd rather
                  not track these changes yourself, regular{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    lawn care & mowing
                  </Link>{' '}
                  is something Mainhills handles week to week.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Mulch and Bed Refresh Before Winter
                </h2>
                <p className="mt-4">
                  September and October are the sweet spot for refreshing mulch in North Carolina. The
                  ground is still warm enough for plants to be actively rooting, and a fresh layer of
                  mulch locks in that warmth while the nights start to cool. It insulates root systems
                  against the temperature swings ahead, helps soil retain moisture through dry autumn
                  spells, and keeps beds from eroding under fall rains and winter weather.
                </p>
                <p className="mt-4">
                  A{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    mulch & bed refresh
                  </Link>{' '}
                  now also means less work next spring. Fresh mulch suppresses the cool-season weeds
                  that love to sprout in Charlotte's mild winters, and it gives your planting beds a
                  finished, cared-for look through the holidays — a small detail that reads well from
                  the street.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Trimming and Seasonal Cleanup
                </h2>
                <p className="mt-4">
                  Fall cleanup is about more than raking leaves. Shrubs and ornamentals benefit from a
                  light prune as they head into dormancy, and dead or damaged branches are easier to
                  spot and remove before winter winds turn them into hazards. Pruning now also reduces
                  the disease and pest problems that can build up in overgrown, crowded growth.
                </p>
                <p className="mt-4">
                  Leaves are the other big job. Left to sit, a thick mat of wet leaves smothers grass,
                  invites mold, and gives pests a place to overwinter. Getting them up — or mulching
                  them back into the lawn with a mower — keeps your grass breathing. If the job has
                  grown beyond a weekend's reach,{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    trimming & cleanups
                  </Link>{' '}
                  are exactly the kind of detail work Mainhills takes care of.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Landscape Detail: Finishing Touches
                </h2>
                <p className="mt-4">
                  Fall is the right time to close the loop on the smaller details that hold a landscape
                  together. Fresh edging along beds and walkways gives everything a crisp line before
                  the garden goes quiet. Gravel paths and driveways benefit from a touch-up now, while
                  the weather is still pleasant, rather than in the cold. If you have irrigation, this
                  is the moment to check heads, clear debris, and get the system ready to winterize
                  before the first freeze.
                </p>
                <p className="mt-4">
                  The same goes for outdoor beds and containers. Trim back spent annuals, top off soil
                  where it's settled, and give beds a final tidy so they rest clean through winter.
                  These{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    landscape detail
                  </Link>{' '}
                  touches are easy to overlook, but together they're what keep a property looking
                  intentional — not just maintained — through the off-season.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      When should I stop mowing my lawn in Charlotte NC?
                    </h3>
                    <p className="mt-3">
                      Keep mowing until the grass stops actively growing, which for most Charlotte and
                      Concord lawns is late November or early December. The last cut of the season
                      should leave the grass slightly taller than your summer height so the crown stays
                      protected through winter.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Is fall a good time to mulch in North Carolina?
                    </h3>
                    <p className="mt-3">
                      Absolutely. September and October are ideal. The soil is still warm, so a fresh
                      layer of mulch insulates roots, holds moisture, and suppresses cool-season weeds
                      before they get established.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      What should I trim before winter in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Focus on light pruning of shrubs, removing dead or damaged branches, and cutting
                      back perennials that have finished for the season. Avoid heavy pruning of
                      spring-flowering shrubs, which have already set next year's buds.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Should I aerate my lawn in the fall?
                    </h3>
                    <p className="mt-3">
                      Yes — fall is one of the best times to aerate a fescue lawn in the Charlotte area.
                      Aerating relieves compaction from summer traffic and helps water, air, and
                      nutrients reach the roots while they're actively growing.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Ready to hand off the fall checklist?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Tell Mainhills what your Charlotte or Concord property needs and get a practical plan in place before the cold settles in.
                </p>
              </div>
              <Link
                to="/#contact"
                className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                Request a quote <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </article>
      </BlogLayout>
    </>
  );
}