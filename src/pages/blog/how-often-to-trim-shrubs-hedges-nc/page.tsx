import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const linkClass =
  'text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer';

export default function HowOftenToTrimShrubsHedgesNc() {
  return (
    <>
      <PageMeta
        title="How Often to Trim Shrubs & Hedges in North Carolina"
        description="How often should you trim shrubs and hedges in Charlotte and Concord, NC? Timing by shrub type, a season-by-season schedule, and when to call a pro."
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
              How Often Should You Trim Shrubs and Hedges in North Carolina?
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>October 23, 2026</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>7 min read</span>
            </div>
          </div>
        </section>

        {/* Article */}
        <article className="bg-cream">
          <div className="max-w-[760px] mx-auto px-4 md:px-8 py-10 md:py-16">
            <div className="rounded-lg overflow-hidden h-56 sm:h-[320px] md:h-[400px]">
              <img
                src={HERO_IMAGE}
                alt="Trimmed shrubs and shaped garden beds beside a Charlotte NC home"
                title="How often to trim shrubs and hedges in North Carolina"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                For most shrubs and hedges around Charlotte and Concord, <strong>one or two trims a
                year</strong> keeps growth in check. Fast-growing hedges such as privet, ligustrum and
                photinia can need two to four light passes between spring and early fall, while
                boxwood, holly and viburnum usually need one or two. Timing matters more than the
                number of cuts: prune spring-flowering shrubs right after they bloom, shape evergreens
                in late winter or early spring, and keep heavy pruning out of late fall, when fresh
                cuts heal slowly and cold can damage new growth.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why the calendar alone won't tell you when to trim
                </h2>
                <p className="mt-4">
                  Two shrubs planted side by side can need trimming at completely different times. The
                  useful question is not &ldquo;how many times a year does every shrub need?&rdquo; but
                  two more specific ones: does this plant bloom on old wood or new wood, and how fast
                  does it grow?
                </p>
                <p className="mt-4">
                  Shrubs that bloom before roughly June set their flower buds on growth made the
                  previous year. Cut them in fall or winter and you remove the buds that would have
                  opened in spring. Shrubs that bloom in summer set buds on new growth, so they can be
                  cut before the season starts without losing flowers.
                </p>
                <p className="mt-4">
                  Growth rate is the other half of the answer. The Carolinas have a long growing
                  season, so hedges here keep pushing growth well into fall. A hedge that needs two
                  cuts in a cooler climate can need three or four in Charlotte. Sun, water, soil and
                  how hard the plant was cut last time all change the number, too.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  A simple trimming schedule by shrub type
                </h2>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Fast-growing hedges: two to four times a season
                </h3>
                <p className="mt-3">
                  Privet, ligustrum, photinia and similar quick growers are the shrubs that get shaggy
                  first. Rather than one hard cut, give them a light shaping pass every time new growth
                  runs a few inches past the line you want. Removing a little at a time keeps the hedge
                  dense and green instead of woody and open.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Moderate evergreens: one or two shaping passes
                </h3>
                <p className="mt-3">
                  Boxwood, holly and most viburnum hold their shape longer. Shape them in late winter
                  or early spring before new growth starts, then make a second light pass in early
                  summer only if they need it. Boxwood is slow to fill back in, so avoid cutting it
                  hard into old wood late in the season.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Spring-flowering shrubs: trim right after bloom
                </h3>
                <p className="mt-3">
                  Azaleas, forsythia, quince and other early bloomers set next year's buds on this
                  year's growth. Trim within about two to four weeks after the flowers fade. That gives
                  the plant time to push new growth and set buds before fall. If you trim them in fall,
                  you are cutting off next spring's flowers.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Summer-flowering shrubs: late winter or early spring
                </h3>
                <p className="mt-3">
                  Crape myrtle, abelia, rose of Sharon and butterfly bush bloom on new wood. Cut them
                  in late winter or early spring before growth begins, or lightly after they finish
                  blooming. Avoid the hard chop that leaves crape myrtles with knuckled stubs — it
                  weakens the branching structure and looks worse each year.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Overgrown shrubs: one renovation, then a rhythm
                </h3>
                <p className="mt-3">
                  A shrub that has not been touched in years cannot always be fixed in a single cut.
                  Taking it back hard can leave bare stems and brown patches that take a season or more
                  to recover, and some evergreens never fill back in. Heavy reductions are better
                  spread over two or three seasons, or handled as a replacement decision. This is the
                  point where an on-site assessment is worth more than a guess.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Trimming through the Charlotte and Concord seasons
                </h2>
                <p className="mt-4">
                  Late winter, roughly February into early March, is the easiest time to see a shrub's
                  structure. Shape evergreens and summer bloomers before new growth pushes out.
                </p>
                <p className="mt-4">
                  Spring is for light shaping of fast hedges, then pruning spring-flowering shrubs once
                  their blooms fade.
                </p>
                <p className="mt-4">
                  Summer calls for light passes to keep quick hedges in line. Avoid heavy cuts during
                  heat or drought stress, when plants have less energy to recover.
                </p>
                <p className="mt-4">
                  Fall is for cleanup, not major shaping. Remove dead or damaged branches, but leave
                  heavy pruning out of late fall so the plant does not push tender growth just before
                  frost. Our{' '}
                  <Link to="/blog/fall-lawn-care-charlotte" className={linkClass}>
                    fall lawn care checklist
                  </Link>{' '}
                  covers the rest of the seasonal yard work.
                </p>
                <p className="mt-4">
                  Winter is dormant season for many trees and shrubs, which makes it a good window for
                  structural pruning. Avoid cutting when the wood is frozen.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What a proper trim actually includes
                </h2>
                <p className="mt-4">
                  Shortening the top is the visible part, but it is not the whole job.
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Shape that follows the plant.</strong> A hedge should be slightly wider at
                    the base than at the top so light reaches the lower growth. Cutting a hedge into a
                    narrow-bottomed shape shades the base and eventually leaves it bare.
                  </li>
                  <li>
                    <strong>Clearance.</strong> Growth should be kept off siding, windows, rooflines,
                    walkways, fences and air conditioning units.
                  </li>
                  <li>
                    <strong>Thinning.</strong> Removing crowded interior growth lets air move through
                    the plant and reduces disease pressure.
                  </li>
                  <li>
                    <strong>Clean cuts.</strong> Sharp blades make clean cuts; dull blades tear stems
                    and leave a wound that is slower to heal.
                  </li>
                  <li>
                    <strong>Cleanup.</strong> Clippings should come off walks, drives and bed edges
                    when the job is done, not sit on the hardscape.
                  </li>
                </ul>
                <p className="mt-4">
                  That last part is why trimming fits naturally with ongoing yard care. Mainhills
                  handles{' '}
                  <Link to="/lawn-care" className={linkClass}>
                    trimming and cleanups as part of its residential services
                  </Link>
                  , and every lawn care visit already includes string-trimming around fences, trees and
                  foundations plus a clipping cleanup before the team leaves.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  When to call a pro instead of doing it yourself
                </h2>
                <p className="mt-4">
                  Trimming is straightforward on a few low shrubs with hand tools. It becomes a
                  different job when hedges are tall enough to need a ladder, when several shrubs have
                  grown out of shape, when the plant is one you are unsure how to time, or when the
                  work keeps sliding off the weekend list.
                </p>
                <p className="mt-4">
                  The cost of a wrong cut is not just cosmetic. Pruning a spring bloomer at the wrong
                  time costs a season of flowers, and cutting an old evergreen back too hard can leave
                  a permanent bare patch.
                </p>
                <p className="mt-4">
                  Mainhills gives free estimates and does not require a long-term contract. Trimming can
                  be booked as a one-time visit or folded into a recurring schedule, depending on what
                  your property needs. Call or text{' '}
                  <a href="tel:+19808997626" className={linkClass}>
                    980-899-7626
                  </a>{' '}
                  to talk through it.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Common trimming mistakes to avoid
                </h2>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Cutting too low.</strong> Scalping a hedge takes off more than the plant
                    can refill and pushes it toward a woody, open look.
                  </li>
                  <li>
                    <strong>Trimming spring bloomers in fall.</strong> The buds are already set. Wait
                    until after bloom.
                  </li>
                  <li>
                    <strong>Heavy cuts in late fall.</strong> Fresh growth that appears before frost is
                    vulnerable, and cuts heal slowly in cold weather.
                  </li>
                  <li>
                    <strong>Using dull blades.</strong> Torn stems invite problems that a clean cut
                    avoids.
                  </li>
                  <li>
                    <strong>Shearing without thinning.</strong> A hedge can look neat on the outside
                    while the inside is crowded, shaded and bare.
                  </li>
                  <li>
                    <strong>Leaving the mess.</strong> Clippings on beds and drives undo the finished
                    look the trim was meant to create.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently asked questions
                </h2>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Can I trim shrubs in October in North Carolina?
                </h3>
                <p className="mt-3">
                  Light cleanup is fine in October. Remove dead or damaged branches and tidy the
                  obvious strays, but hold off on heavy shaping — especially on spring-flowering
                  shrubs. Late-fall cuts heal slowly, and any growth they push may not harden before
                  frost. If a shrub needs a serious reset, late winter is the better window.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  How short should I cut my hedges?
                </h3>
                <p className="mt-3">
                  Do not remove more than about a third of the growth in one pass. Keep the base
                  slightly wider than the top and cut to a line the plant can sustain. Taking a hedge
                  much lower than that is a multi-season project, not a single afternoon's work.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Do I have to trim shrubs every year?
                </h3>
                <p className="mt-3">
                  Most shrubs benefit from at least a light pass every year. Slower evergreens can
                  sometimes go a year or two when they are holding their shape. Skipping a year does
                  not stop growth — it just means the next trim has to remove more, which is harder on
                  the plant.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  What is the difference between trimming and pruning?
                </h3>
                <p className="mt-3">
                  Trimming shapes the outer growth to keep a tidy line, which is what hedges need.
                  Pruning is the selective removal of branches for plant health, structure or bloom.
                  Shrubs and small ornamental trees often need both.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  A yard that stays in shape
                </h2>
                <p className="mt-4">
                  If your Charlotte or Concord property has shrubs that have outgrown their spot,
                  Mainhills can take a look and recommend a practical plan — a single cleanup or
                  trimming pass, or a steady schedule that keeps everything in line. Request a free
                  estimate, call or text 980-899-7626, or see the full range of{' '}
                  <Link to="/lawn-care" className={linkClass}>
                    lawn care and landscape services
                  </Link>
                  .
                </p>
                <p className="mt-4">
                  Beds that need a refresh alongside the trimming? We install hardwood mulch, pine
                  straw and pine bark, and our guide to{' '}
                  <Link to="/blog/mulch-vs-pine-straw-charlotte" className={linkClass}>
                    mulch vs. pine straw
                  </Link>{' '}
                  explains which suits which bed. For scheduling, pricing and service-area questions,
                  the{' '}
                  <Link to="/faq" className={linkClass}>
                    lawn care FAQ
                  </Link>{' '}
                  covers the ones customers ask most.
                </p>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Shrubs outgrown their spot?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Mainhills can take a look and recommend a one-time trimming pass or a steady schedule for your Charlotte or Concord property.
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