import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

export default function LeafRemovalCharlotte() {
  return (
    <>
      <PageMeta
        title="Leaf Removal & Yard Cleanup in Charlotte & Concord, NC"
        description="When to rake, blow, or mulch fall leaves so your Charlotte or Concord lawn stays healthy through winter — plus when to call in leaf-removal pros."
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
              Leaf Removal &amp; Yard Cleanup in Charlotte &amp; Concord, NC
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>October 1, 2026</span>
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
                alt="Fall leaf cleanup on a residential yard in Charlotte, NC"
                title="Leaf removal Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                Once the maples, oaks, and tulip poplars start dropping, a Charlotte or Concord yard
                can go from tidy to buried in a matter of days. Fall leaf removal — also called leaf
                cleanup or fall yard cleanup — is about more than looks. A thick, wet mat of leaves
                sitting on your lawn through winter is one of the fastest ways to come out of spring
                with thin, patchy grass. Here's how to handle it the right way, and when it's worth
                calling in a pro at{' '}
                <a href="tel:+19808997626" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                  980-899-7626
                </a>
                .
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  When to start leaf cleanup in Charlotte and Concord
                </h2>
                <p className="mt-4">
                  In our area, leaves typically start falling in earnest in <strong>October</strong> and
                  peak through <strong>November</strong>. The exact timing depends on your trees — oaks
                  and some hickories hold their leaves later, so a single cleanup rarely finishes the
                  job.
                </p>
                <p className="mt-4">
                  Which grass you have matters too. If your lawn is <strong>tall fescue</strong>, the cool-season
                  grass most Charlotte and Concord yards grow, it stays green and keeps growing through
                  fall and winter. That means leaves sitting on top actually block the sunlight and air
                  the fescue needs while it's still active — so you want them off sooner rather than
                  later. <strong>Warm-season grasses</strong> like Bermuda or zoysia are heading dormant
                  and are more forgiving, but a heavy mat can still smother them.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why leaving a thick layer of leaves hurts your lawn
                </h2>
                <p className="mt-4">
                  A light scattering of leaves is harmless, even helpful. The problem starts when they
                  pile up and stay put. Here's what a deep blanket does:
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Smothering.</strong> Leaves block the sunlight grass needs to make food, so
                    the lawn underneath weakens and thins out.
                  </li>
                  <li>
                    <strong>Matting.</strong> Once leaves get wet and packed down, they form a dense mat
                    that traps moisture against the soil and shuts out air.
                  </li>
                  <li>
                    <strong>Fungus and snow mold.</strong> That damp, air-starved layer is a perfect
                    breeding ground for fungal disease and the gray snow mold that shows up after a wet
                    Carolina winter.
                  </li>
                  <li>
                    <strong>Blocked sunlight and weak roots.</strong> Starved of light and air, the
                    grass can't build the root reserves it needs to green up strong in spring.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Rake vs. blow vs. mulch: which is best for a Charlotte yard
                </h2>
                <p className="mt-4">
                  All three work, and most properties use a mix of them.
                </p>
                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Raking
                </h3>
                <p className="mt-3">
                  Raking is the old reliable. It's great for small yards, tight beds, and pulling leaves
                  out of groundcover and shrubs where a blower struggles. It's slow and hard on the back,
                  so it's rarely the whole answer on a big lot.
                </p>
                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Blowing
                </h3>
                <p className="mt-3">
                  A backpack blower is the fastest way to clear open lawn, driveways, and patios. It
                  moves big volumes of leaves in a hurry, which is why a professional{' '}
                  <Link to="/#services" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    trimming and cleanup
                  </Link>{' '}
                  crew leans on it. On beds, though, heavy blowing can blast out mulch and damage
                  tender plants if it isn't done with care.
                </p>
                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Mulching
                </h3>
                <p className="mt-3">
                  Mulching means chopping the leaves into small pieces so they break down into the lawn
                  instead of sitting on top. It's efficient and feeds the soil — but it only works on a
                  moderate leaf load, and it's not a fix for a foot-deep pile.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  How mulching leaves back into the lawn works
                </h2>
                <p className="mt-4">
                  The idea is simple: run a mulching mower over the leaves, letting the blades shred
                  them into dime-sized bits that settle down between the grass blades. Those fragments
                  decompose over winter and return organic matter and nutrients to your soil — a gentle,
                  natural feed that supports the root growth fescue does in cool weather.
                </p>
                <p className="mt-4">
                  When it helps: light to moderate leaf cover on an established lawn, especially early
                  in the season before the piles get deep. When it doesn't: heavy, wet layers, or
                  cleanup over beds and gravel where you want the leaves gone entirely. For those, the
                  leaves need to be collected and hauled off. If you're already thinking about bed
                  work, our guide on{' '}
                  <Link to="/blog/mulch-vs-pine-straw-charlotte" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    mulch vs. pine straw
                  </Link>{' '}
                  is worth a read before you refresh beds this fall.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  When it's worth calling a professional crew
                </h2>
                <p className="mt-4">
                  Some leaf jobs are just better handled by pros — and it's usually obvious when:
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Large trees and big lots.</strong> Lots of mature oaks or hardwoods drop
                    enormous volume. A crew clears in a day what you'd chip away at for weeks.
                  </li>
                  <li>
                    <strong>Steep slopes and tight access.</strong> Slopes are slippery and hard to
                    clear safely by hand, and tight side yards make hauling slow work.
                  </li>
                  <li>
                    <strong>HOA expectations.</strong> If your community has strict rules about leaf
                    piles or clean streets, a timely professional cleanup keeps you off the notice list.
                  </li>
                  <li>
                    <strong>Repeat visits.</strong> Because leaves fall in waves, most pros schedule
                    two or three cleanups through the season instead of one giant push.
                  </li>
                </ul>
                <p className="mt-4">
                  Fall is a smart time to bundle this with other work — the same visit can clear leaves
                  and handle bed prep. See our{' '}
                  <Link to="/blog/fall-lawn-care-charlotte" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    fall lawn care checklist
                  </Link>{' '}
                  for what else deserves attention this season.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently asked questions
                </h2>
                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How much does leaf removal cost in Charlotte?
                    </h3>
                    <p className="mt-3">
                      Leaf cleanup is quoted per job, and most residential cleanups fall in the
                      $150–$500 range depending on lot size, tree cover, and how much has piled up.
                      Steep slopes, tight access, and heavy late-season loads push toward the higher
                      end. Text or call 980-899-7626 for a free estimate.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Do I need to remove leaves before winter?
                    </h3>
                    <p className="mt-3">
                      Yes, at least the thick layers. A deep mat of wet leaves blocks sunlight and air,
                      encourages fungus and snow mold, and weakens your grass while it's still trying to
                      store energy. Clearing them in fall sets your lawn up for a much stronger spring
                      green-up.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      Can you mulch leaves into the lawn instead of hauling them away?
                    </h3>
                    <p className="mt-3">
                      Often, yes. If the leaf cover is light to moderate, chopping them with a mulching
                      mower recycles nutrients back into the soil. Heavy, wet piles need to be collected
                      and removed, and leaves over beds or gravel should be cleared rather than mulched.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight text-forest">
                      How often should leaves be cleared in fall?
                    </h3>
                    <p className="mt-3">
                      Usually two to three times between October and December. Leaves fall in waves, so
                      a cleanup in early October, again in early November, and a final pass after the
                      last drops keeps the lawn clear without one overwhelming job at the end.
                    </p>
                  </div>
                </div>
              </section>

              <p>
                Have a question that isn't here? Our full{' '}
                <Link to="/faq" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                  FAQ page
                </Link>{' '}
                covers lawn care, mulch, scheduling, and more for Charlotte and Concord homeowners.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Buried in leaves this fall?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Tell Mainhills about your Charlotte or Concord property and we'll clear the leaves and get your yard winter-ready — free quote, no obligation.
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