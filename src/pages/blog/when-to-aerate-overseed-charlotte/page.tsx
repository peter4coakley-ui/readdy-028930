import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp';

export default function WhenToAerateOverseedCharlotte() {
  return (
    <>
      <PageMeta
        title="When to Aerate & Overseed Your Charlotte, NC Lawn"
        description="The best time to aerate and overseed a tall fescue lawn in Charlotte & Concord, NC — plus cost, prep, and how Mainhills can help."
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
              When to Aerate and Overseed Your Lawn in Charlotte & Concord, NC
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>September 10, 2026</span>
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
                alt="Healthy tall fescue lawn in Charlotte ready for aeration and overseeding"
                title="Aerate and overseed lawn Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                If your Charlotte or Concord lawn looks thin, tired, or patchy as summer winds down,
                aeration and overseeding are likely the fix. This is the single best thing you can do
                in early fall to thicken up a tall fescue lawn and set it up for a greener spring. The
                question most homeowners have isn't whether to do it — it's when. Here's exactly what
                to know about timing it right in the Charlotte area.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why Charlotte Lawns Need Aeration and Overseeding
                </h2>
                <p className="mt-4">
                  Most lawns around Charlotte and Concord are tall fescue, a cool-season grass that
                  grows best in spring and fall but struggles through our hot, humid summers. After a
                  North Carolina summer, fescue is often thinned out, compacted, and dotted with bare
                  or brown spots. Aeration relieves that compaction by pulling small plugs of soil,
                  which opens the turf so air, water, and nutrients can actually reach the roots.
                </p>
                <p className="mt-4">
                  Overseeding pairs with aeration because the fresh holes give new seed direct contact
                  with soil — a protected little pocket where it can germinate instead of sitting on
                  top of hard ground. Together, the two jobs thicken the lawn, crowd out weeds, and
                  help your grass recover before winter dormancy.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  The Best Window: Late August Through Mid-October
                </h2>
                <p className="mt-4">
                  The sweet spot for aerating and overseeding in Charlotte runs from late August
                  through mid-October, when soil temperatures start to cool from their summer peak.
                  Cool-season seed germinates best when the soil is warm enough to sprout it but the
                  air isn't blazing hot — usually when daytime highs settle back into the 70s and 80s.
                  That cooling gives new seedlings the mild, moist conditions they need to establish
                  before the first hard frost.
                </p>
                <p className="mt-4">
                  Aim earlier rather than later in that window. Seed sown too late in the fall may not
                  have enough time to root before temperatures drop, which leaves tender young grass
                  exposed through winter. September is generally the most forgiving month for most
                  Charlotte and Concord properties.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Signs Your Lawn Needs It
                </h2>
                <p className="mt-4">
                  Not every lawn needs aeration every year, but several clues point to it. If water
                  pools or runs off instead of soaking in, the soil is compacted. If the lawn feels
                  hard or "spongy" underfoot, has thin or bare patches, or has a thick layer of dead
                  grass at the soil line (thatch), it's a strong candidate. Lawns that see regular
                  foot traffic or heavy clay soil — common in our region — tend to need it most.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What to Do Before You Start
                </h2>
                <p className="mt-4">
                  A little prep goes a long way. About a week ahead, mow the lawn a bit shorter than
                  usual so the seed can reach the soil and the aerator can work cleanly. Clear away
                  debris, leaves, and any thatch so the machine isn't fighting through it. Water the
                  lawn lightly the day before — soil that's slightly moist is far easier to aerate
                  than bone-dry or soggy ground.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  The Aerate-Then-Overseed Order
                </h2>
                <p className="mt-4">
                  The sequence matters, and it's simple: aerate first, then overseed. Run the aerator
                  over the lawn in a couple of passes to pull plugs and open the soil. Then spread seed
                  right away while those holes are fresh, so the seed falls into the openings and makes
                  good contact. Many pros follow the seed with a light starter fertilizer to feed the
                  young roots as they develop.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Caring for New Seed After Overseeding
                </h2>
                <p className="mt-4">
                  The two to three weeks after seeding are the most important. Keep the soil
                  consistently moist — usually a light, frequent watering once or twice a day — until
                  the new grass reaches mowing height. Don't let it dry out, but don't drown it either.
                  Hold off on mowing until the new seedlings are tall enough to cut, and stay off the
                  fresh areas as much as possible so the young roots can take hold. Once established,
                  you can ease back to a normal watering schedule.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  DIY or Hire a Pro?
                </h2>
                <p className="mt-4">
                  You can rent an aerator and seed the lawn yourself, and plenty of homeowners do. But
                  timing, soil type, seed selection, and watering all have to line up for the best
                  results — and a missed step can mean a season of patchy grass. That's where a{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    lawn care & mowing
                  </Link>{' '}
                  team helps. Mainhills knows the local soil and the right window for Charlotte and
                  Concord, so the work is done correctly the first time. For the full seasonal
                  picture, see our{' '}
                  <Link to="/blog/fall-lawn-care-charlotte" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    fall lawn care checklist
                  </Link>
                  . Ready to get started?{' '}
                  <Link to="/#contact" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    Request a quote
                  </Link>{' '}
                  and we'll help you nail the timing.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      When is the best time to overseed in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Late August through mid-October, when soil temperatures cool into a range where
                      cool-season seed like tall fescue can germinate and establish before winter.
                      September is usually the most reliable month.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Should I aerate before overseeding?
                    </h3>
                    <p className="mt-3">
                      Yes. Aerating first opens compacted soil and gives the seed direct contact with
                      the ground through the fresh holes, which dramatically improves germination and
                      establishment.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How much does aeration and overseeding cost in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Costs vary by lawn size and condition, but a typical Charlotte-area property
                      generally falls between a few hundred dollars for a smaller yard and more for
                      larger or heavily compacted lawns. A quick quote gives you an exact number for
                      your property.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How often should I overseed a fescue lawn?
                    </h3>
                    <p className="mt-3">
                      Annually in early fall is ideal for keeping a tall fescue lawn thick and healthy
                      in the Charlotte climate. Doing it every year fills in thin spots before they
                      become bare patches.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Ready to thicken up your lawn this fall?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Tell Mainhills about your Charlotte or Concord property and we'll help you time aeration and overseeding perfectly.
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