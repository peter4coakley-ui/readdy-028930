import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

const linkClass =
  'text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer';

export default function WinterLawnCareCharlotte() {
  return (
    <>
      <PageMeta
        title="Winter Lawn Care in Charlotte, NC: What to Do and Skip"
        description="Tall fescue keeps ticking while Bermuda and zoysia sleep. A practical winter plan for Charlotte and Concord lawns, beds and cleanups."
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
              Winter Lawn Care in Charlotte, NC: What to Do and What to Skip
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>November 7, 2026</span>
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
                alt="Freshly mowed Charlotte NC lawn with clean stripes and crisp edges along a walkway"
                title="Winter lawn care in Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                Charlotte winters are mild, but the yard is not fully off duty. <strong>Tall fescue</strong>{' '}
                stays green and can keep growing slowly through the cooler months, while{' '}
                <strong>Bermuda and zoysia</strong> go dormant and turn brown until spring. The work
                shifts from cutting to cleanup: clearing leaves, protecting the soil, and timing bed
                and trim work so it does not undo itself. And the biggest wins in a Charlotte winter
                are often the things you <em>avoid</em> — walking on frost, mowing out of habit, or
                piling mulch where it traps moisture.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What your grass is doing in a Charlotte winter
                </h2>
                <p className="mt-4">
                  The single most useful thing to know before you touch a mower in December is which
                  kind of grass you have. In this transition-zone climate, two very different things
                  happen in the same neighborhood at the same time.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Tall fescue: still awake, just slower
                </h3>
                <p className="mt-3">
                  Tall fescue is a cool-season grass, which is why it is the default lawn for most
                  Charlotte and Concord yards. It does not go dormant in any real sense. Growth slows,
                  but the grass stays green and keeps putting out blades whenever the soil is not cold
                  enough to shut it down. Our{' '}
                  <Link to="/blog/best-grass-types-charlotte-nc" className={linkClass}>
                    guide to Charlotte grass types
                  </Link>{' '}
                  covers why it wins out here, but the winter takeaway is simple: a fescue lawn can
                  still need a cut in a mild stretch, and it still benefits from leaves being kept off
                  it.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Bermuda and zoysia: genuinely asleep
                </h3>
                <p className="mt-3">
                  Warm-season grasses shut down once the weather turns. The top growth stops, the color
                  goes straw-brown, and everything happening is below the soil line. That brown is not
                  damage — it is dormancy, and it is normal. The practical difference is that a dormant
                  Bermuda lawn does not need mowing at all, but it does need protection: the crown and
                  runners are still alive under there, and a matted layer of wet leaves sitting on top
                  of them through a mild, damp winter is exactly the wrong condition.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Why mowing cadence should follow growth, not the calendar
                </h3>
                <p className="mt-3">
                  This is where a lot of winter damage happens. Someone keeps a weekly mowing slot
                  because it is on the calendar, or stops entirely on a fixed date. Neither matches what
                  the yard is doing. The site's own{' '}
                  <Link to="/faq" className={linkClass}>
                    lawn care FAQ
                  </Link>{' '}
                  puts it plainly: the Charlotte growing season runs roughly March through October, with
                  mowing every 7 to 10 days in season and stretching to every 2 to 3 weeks in the cooler
                  months. Winter is the rest period. The signal to mow is growth, not the day of the
                  week.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What to keep doing
                </h2>
                <p className="mt-4">
                  Winter is a lighter workload, not a zero one. These are the things that genuinely
                  matter between now and spring.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Mow only when the grass is actually growing
                </h3>
                <p className="mt-3">
                  On fescue, that means an occasional pass through a mild stretch, at the right height
                  for the season rather than the summer setting. On dormant Bermuda and zoysia, it means
                  leaving the mower alone. Cutting a lawn that is not growing removes nothing useful and
                  puts traffic and weight on turf that has no capacity to recover. It also risks
                  scalping, because dormant grass does not fill back in until spring.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Keep leaves and debris off the lawn
                </h3>
                <p className="mt-3">
                  This is the highest-value winter task, and it is mostly about timing. In the
                  Carolinas the leaves come down over a long window, so one big pass in early November
                  usually is not the end of it. A thin scattering is harmless. A thick, wet, matted
                  layer is not — it blocks light, holds moisture against the crown, and smothers the
                  grass underneath. If your property has big trees, plan on a follow-up rather than
                  assuming the first cleanup was the last one. The{' '}
                  <Link to="/blog/leaf-removal-charlotte" className={linkClass}>
                    leaf removal guide
                  </Link>{' '}
                  goes deeper on rake versus blow versus mulching leaves in place.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Keep walks, drives and bed edges tidy
                </h3>
                <p className="mt-3">
                  Winter is when the hard lines of a property show most, because there is less plant
                  growth covering them up. Blowing clippings and leaves off the walk and drive, and
                  keeping a clean edge between bed and lawn, takes minutes and is the difference between
                  a yard that looks maintained through the off-season and one that looks abandoned until
                  March.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Watch low spots and drainage
                </h3>
                <p className="mt-3">
                  Winter rain on clay soil is the local problem to watch. Charlotte's soil drains
                  slowly to begin with, and a low corner that holds water in January is a spot where
                  grass thins out and weeds move in by spring. You are not fixing it in winter, but it
                  is worth noting now — where water stands after a heavy rain, and where the mulch has
                  washed, tells you what to address when the ground dries out.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Check beds — but not when the soil is wet or frozen
                </h3>
                <p className="mt-3">
                  Walking through a bed to check for damage is fine. Working in it is different.
                  Compacting wet clay by trampling it, or pushing a spade into frozen ground, causes
                  damage that outlasts the visit. Wait for a dry, unfrozen stretch for anything that
                  involves tools or real foot traffic.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What to skip or hold off
                </h2>
                <p className="mt-4">
                  Most of the winter mistakes we see are things done out of habit or good intentions.
                  These are the ones that cost you.
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Do not walk on frost-covered turf.</strong> Frozen blades are brittle. Foot
                    traffic on a frosted lawn breaks them and leaves visible tracks that take weeks to
                    grow out — and on dormant grass, it can leave marks until spring.
                  </li>
                  <li>
                    <strong>Do not mow out of habit once growth stops.</strong> A pass on a lawn that is
                    not growing does nothing except stress it. If you are not sure whether it is
                    growing, wait a week.
                  </li>
                  <li>
                    <strong>Do not pile mulch against trunks.</strong> A mound around the base of a tree
                    traps moisture on the bark and invites decay and pests. Mulch belongs on the soil
                    surface, pulled back from the trunk, not banked against it.
                  </li>
                  <li>
                    <strong>Do not let wet leaves sit in a mat.</strong> A dry scattering of leaves is
                    harmless. A soaked, compacted layer is a smothering blanket, and it is the single
                    most common reason a lawn comes out of winter thin.
                  </li>
                  <li>
                    <strong>Do not cut back plants that bloom in spring at the wrong time.</strong>{' '}
                    Spring-flowering shrubs set their buds the previous year, so a winter haircut
                    removes the flowers you were waiting for. Different shrubs want different timing,
                    and we covered it in{' '}
                    <Link to="/blog/how-often-to-trim-shrubs-hedges-nc" className={linkClass}>
                      how often to trim shrubs and hedges in North Carolina
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Do not work wet or frozen soil.</strong> It compacts, and compacted clay
                    takes a long time to recover.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  The bed work that makes spring easier
                </h2>
                <p className="mt-4">
                  A little bed work before the cold settles in pays off twice: the property looks
                  finished through winter, and spring cleanup is a smaller job instead of a rebuild.
                  Clear the spent annuals and fallen leaves out of the beds, cut a clean edge so the
                  line between lawn and bed stays crisp, and top up ground cover where it has thinned.
                </p>
                <p className="mt-4">
                  Mainhills installs hardwood mulch, pine straw and pine bark, and the timing window
                  matters here — mulch goes down in September and October, or again in March and April.
                  Late fall is the structural pass; early spring is the cosmetic refresh. We laid out
                  the reasoning, depth and prep in{' '}
                  <Link to="/blog/best-time-to-mulch-charlotte" className={linkClass}>
                    when is the best time to mulch in Charlotte
                  </Link>
                  , including why a bed with a fresh fall layer usually does not need another load in
                  March.
                </p>
                <p className="mt-4">
                  One thing worth saying plainly: a clean, mulched yard going into winter means less
                  disease pressure and a faster green-up in spring. That is not a sales line — it is
                  what the difference in spring actually comes down to.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  A practical winter rhythm
                </h2>
                <p className="mt-4">
                  Rather than fixing dates to the calendar, it helps to organize around conditions and
                  yard events. In a Charlotte winter, the triggers are fairly predictable even when the
                  weather is not.
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>After the leaves drop.</strong> Clear them off the lawn and out of the
                    beds. On a treed lot this is a phase, not a day — plan a follow-up pass.
                  </li>
                  <li>
                    <strong>Before a hard freeze is forecast.</strong> Get beds cleaned out and topped
                    up, and finish any trim work that should not wait until spring. Do it while the
                    ground is still workable.
                  </li>
                  <li>
                    <strong>Midwinter.</strong> A check, not a job. Confirm the lawn is clear of matted
                    leaves, look at how the low spots are draining, and note anything that has shifted
                    or washed.
                  </li>
                  <li>
                    <strong>Late winter.</strong> Prep for the season ahead — this is when the spring
                    mulch window and early lawn work start coming into view, and when the property is
                    easiest to see and plan around.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  How Mainhills handles winter visits
                </h2>
                <p className="mt-4">
                  Our visit frequency is tuned to how fast the yard is actually growing, which is why
                  it stretches out through fall and winter instead of staying on a fixed summer
                  schedule. When we do come out, it is a full-property visit, not just the front lawn:
                  the main lawn, side yards, street strips and the tight spots a mower cannot reach, with
                  crisp edging along walks and drives, string trimming around fences, trees and
                  foundations, and clippings blown off the hardscape before we leave.
                </p>
                <p className="mt-4">
                  Both recurring weekly or biweekly care and one-time visits are available, and there is
                  no long-term contract either way. If the yard has gotten ahead of you — leaves down
                  everywhere, beds shaggy, edges lost — a one-time cleanup is a reasonable way to reset
                  before spring rather than waiting it out. We work with tall fescue and warm-season
                  lawns, and serve Charlotte and Concord along with the surrounding greater Charlotte
                  metro.
                </p>
                <p className="mt-4">
                  Fall cleanup runs late October through November, which is the window that matters most
                  for leaf cover going into winter. If you are reading this after that window has
                  passed, a cleanup is still worth doing — the lawn just wants it before the leaves have
                  been sitting wet for weeks.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Frequently asked questions
                </h2>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  What should I do differently for a Bermuda or zoysia lawn in winter?
                </h3>
                <p className="mt-3">
                  Less, mostly. Those lawns are dormant, so stop mowing once growth stops and put the
                  effort into keeping leaves and debris off the surface. The brown color is normal and
                  not a sign of a problem. Avoid traffic on frost, and do not try to force color back
                  with winter fertilizer — the grass is not growing, so it cannot use it.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Can I book a one-time winter cleanup?
                </h3>
                <p className="mt-3">
                  Yes. One-time visits are available alongside recurring schedules, and there is no
                  long-term contract. A single cleanup covering the lawn, beds and hardscape is a
                  practical option if the yard got away from you or you are preparing a property before
                  spring.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  When should I schedule a spring mulch refresh?
                </h3>
                <p className="mt-3">
                  Mainhills installs mulch in September and October or in March and April. If you
                  already had a proper fall application, spring is usually a light refresh at most —
                  depth is the thing to check, not the calendar. If the beds went into winter thin, plan
                  the refresh for that March-to-April window before the heat arrives.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Do you still serve Concord and the surrounding area in winter?
                </h3>
                <p className="mt-3">
                  Yes. The service area does not change with the season — Charlotte, Concord, and the
                  surrounding greater Charlotte metro. Winter visits are lighter and less frequent
                  because the yard is growing slower, not because the area changes.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Getting the winter right
                </h2>
                <p className="mt-4">
                  Most of it comes down to a few habits: keep the leaves off, stay off frosted turf, mow
                  when the grass says so rather than when the calendar does, and get the beds cleaned and
                  covered in the right window. Do those and spring starts from a better place.
                </p>
                <p className="mt-4">
                  If you would rather hand it off, you can request a free estimate through the quote
                  form on the homepage — it asks for your name, contact details, property address and a
                  square footage estimate so the job can be scoped — or simply call or text{' '}
                  <a href="tel:+19808997626" className={linkClass}>
                    980-899-7626
                  </a>
                  . Recurring care, a one-time cleanup, or just an opinion on what your yard needs: all
                  fair reasons to{' '}
                  <Link to="/lawn-care" className={linkClass}>
                    get in touch about lawn care
                  </Link>
                  .
                </p>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Want the winter handled?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Mainhills covers Charlotte and Concord — a one-time cleanup, or a schedule that follows how fast the yard is growing.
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