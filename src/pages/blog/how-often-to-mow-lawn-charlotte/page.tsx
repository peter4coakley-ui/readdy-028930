import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

export default function HowOftenToMowLawnCharlotte() {
  return (
    <>
      <PageMeta
        title="How Often to Mow Your Lawn in Charlotte, NC"
        description="Most Charlotte lawns want a weekly cut in the growing season, but the exact cadence depends on your grass type and the season. Here is how to time it right."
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
              How Often to Mow Your Lawn in Charlotte, NC
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>October 16, 2026</span>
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
                alt="Freshly mowed lawn with crisp stripes in Charlotte, NC"
                title="How often to mow a lawn in Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                For most Charlotte lawns, the answer is <strong>about once a week during the peak
                growing season</strong> — and less often the rest of the year. The exact cadence comes
                down to two things: the type of grass you have and the season you're in. A tall fescue
                lawn in Concord and a Bermuda lawn in Matthews can sit ten miles apart and want two
                different schedules. Here's how to time it right for your yard.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why Charlotte Mowing Frequency Changes by Season
                </h2>
                <p className="mt-4">
                  Charlotte and Concord sit in the transition zone, which means our lawns don't follow
                  a single, simple calendar. Cool-season grasses do most of their growing in spring and
                  fall, while warm-season grasses take off in the heat of summer.
                </p>
                <p className="mt-4">
                  That split is why mowing frequency swings so much over a year here. In the thick of
                  spring growth, some lawns need a cut every five to seven days. By late summer, warm-
                  season lawns are still pushing, but cool-season ones may slow down. And once winter
                  arrives, warm-season grasses like Bermuda and Zoysia go dormant and brown — at that
                  point there's simply nothing to mow until they green up again in spring.
                </p>
                <p className="mt-4">
                  So the practical rule is this: during active growth, plan on weekly cuts; during
                  slow or dormant stretches, stretch the interval out as the grass tells you to.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  How the Grass Type Changes the Answer
                </h2>
                <p className="mt-4">
                  Your grass type is the biggest single factor in how often you mow. Since the same{' '}
                  <Link to="/lawn-care" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    lawn care and mowing service
                  </Link>{' '}
                  has to tune its schedule to whatever's growing, it helps to know the differences.
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Tall fescue</strong> (the common cool-season grass here): steady growth in
                    spring and fall, slower in the heat of summer. Expect weekly cuts in its active
                    seasons and a longer gap in mid-summer and winter.
                  </li>
                  <li>
                    <strong>Bermuda</strong>: fast and aggressive in summer heat. This is the lawn that
                    most often wants a cut every five to seven days when it's growing hard.
                  </li>
                  <li>
                    <strong>Zoysia and Centipede</strong>: slower growers that need less frequent
                    mowing than Bermuda, and they spend more of the year dormant and brown.
                  </li>
                </ul>
                <p className="mt-4">
                  Not sure what you're mowing? Our post on the{' '}
                  <Link to="/blog/best-grass-types-charlotte-nc" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                    best grass types for Charlotte lawns
                  </Link>{' '}
                  walks through how to tell them apart.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Mowing Height Basics
                </h2>
                <p className="mt-4">
                  How <em>high</em> you cut matters as much as how often. Cutting a lawn too short —
                  sometimes called scalping — puts stress on the grass, exposes the soil, invites weeds,
                  and makes the whole yard need more water in our hot Carolina summers.
                </p>
                <p className="mt-4">
                  As a general guide, cool-season grasses like tall fescue do best kept on the taller
                  side, while warm-season grasses like Bermuda tolerate a lower cut. The safest move for
                  most homeowners is to mow a little taller than you think and let the grass blades
                  shade the soil. If your current schedule leaves the lawn looking yellow or scalped
                  after a cut, raise the deck instead of mowing more often.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What Else Changes How Often You Mow
                </h2>
                <p className="mt-4">
                  Besides season and grass type, a few everyday factors shift your schedule:
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Rain and growth spurts.</strong> A few days of Carolina spring rain can
                    push a lawn into a growth spurt almost overnight, so you may need to bump up the
                    frequency for a week or two.
                  </li>
                  <li>
                    <strong>The one-third rule.</strong> Never remove more than about a third of the
                    blade height in a single cut. If the grass has gotten long, mow more frequently or
                    gradually lower it over a couple of cuts — don't try to take it all down at once.
                  </li>
                  <li>
                    <strong>Heat and drought.</strong> When lawns go dormant in a dry spell, growth
                    slows and you can back off mowing to avoid stressing them further.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Recurring vs. One-Time Mowing — What Mainhills Offers
                </h2>
                <p className="mt-4">
                  Here's the part that's specific to working with us: Mainhills Landscaping offers both{' '}
                  <strong>recurring lawn care</strong> and <strong>one-time mowing</strong>. Our
                  recurring service is the steady, regular schedule most homeowners want — consistent
                  cuts, crisp lines, and the steady attention that keeps a lawn looking cared for
                  between visits. The schedule flexes with the seasons, so you're not paying for cuts
                  you don't need when growth slows.
                </p>
                <p className="mt-4">
                  Prefer a one-time cut? Maybe you're getting a property ready to list, or just need a
                  reset before an event. We take those jobs too. Either way, we keep the same standard
                  on the trimming, edging, and cleanup around the mowing. Along with mowing, we handle{' '}
                  <strong>mulch and bed refresh</strong>, <strong>trimming and cleanups</strong>, and{' '}
                  <strong>landscape detail</strong> like gravel areas and garden beds, so a single team
                  can keep the whole property tidy.
                </p>
              </section>

              <p>
                The best schedule for your lawn depends on what's actually growing out there, the shape
                of the property, and the season. If you want a second opinion, our{' '}
                <Link to="/faq" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                  lawn care FAQ
                </Link>{' '}
                answers common questions about mowing, mulch, scheduling, and service across Charlotte
                and Concord. And when you're ready for a specific number, just{' '}
                <Link to="/#contact" className="text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer">
                  request a quote
                </Link>{' '}
                — our form asks for your name, contact details, property address, and a square-footage
                estimate — or call or text <strong>980-899-7626</strong>.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Want a mowing schedule that fits your lawn?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Tell Mainhills about your Charlotte or Concord property and we'll set up recurring or one-time mowing around what your grass actually needs.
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