import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import {
  yardCleanupFaqs,
  yardCleanupServiceSchema,
  yardCleanupFaqSchema,
} from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const YARD_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/38a1f5e2-781d-4b3c-8566-d7e7adfddcad_compressed_IMG_0389.webp';

const BED_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9e68cf92-5a2c-4fc0-97fa-aaa2b22a5524_compressed_IMG_0534.webp';

const covers = [
  {
    icon: 'ri-leaf-line',
    title: 'Leaves',
    desc: 'Leaf drop cleared from the lawn, bed surfaces, and the corners where it gathers against fences and foundations.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Overgrowth',
    desc: 'Shrubs and edge growth that have run past their line cut back so the property reads as maintained again.',
  },
  {
    icon: 'ri-delete-bin-6-line',
    title: 'Loose debris',
    desc: 'Branches, twigs, and the scattered material that collects on walks, drives, and bed edges after a season outdoors.',
  },
  {
    icon: 'ri-scissors-cut-line',
    title: 'Trimming',
    desc: 'A trimming pass around fences, trees, and foundations, plus the string-trimming work a mower cannot reach.',
  },
  {
    icon: 'ri-focus-3-line',
    title: 'Tidy beds & edges',
    desc: 'Bed lines and edges cleaned up so the planted areas and the hardscape around them look intentional again.',
  },
  {
    icon: 'ri-eye-line',
    title: 'The shape of the property',
    desc: 'Work handled with a practical eye for how the whole yard reads, not just the pile that was easiest to reach.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Share the basics',
    desc: 'Tell us the service you have in mind and where the work is located.',
  },
  {
    n: '02',
    title: 'Start the conversation',
    desc: 'Send the request by text, or call directly if you prefer to talk it through.',
  },
  {
    n: '03',
    title: 'Plan the next move',
    desc: 'Mainhills will connect with you about the details and a practical path forward.',
  },
];

const formFields = [
  'Your name',
  'Best phone number',
  'Email',
  'Property address or neighborhood',
  'Square footage estimate',
  'Best time to reach you',
  'What needs attention',
  'A few project details',
];

const pairings = [
  {
    title: 'Lawn care & mowing',
    desc: 'Recurring cuts with clean lines, edging, and trimming across the full property.',
    to: '/lawn-care',
    label: 'See lawn care',
  },
  {
    title: 'Mulch & bed refresh',
    desc: 'Fresh mulch and thoughtful edges for beds that have been cleared and cut back.',
    to: '/#services',
    label: 'See mulch work',
  },
  {
    title: 'Landscape detail',
    desc: 'Gravel areas, edges, and tidy, balanced beds as the finishing layer of a cleanup.',
    to: '/#services',
    label: 'See landscape detail',
  },
  {
    title: 'Winter lawn care',
    desc: 'What to keep doing and what to skip once the leaves are down and growth slows.',
    to: '/blog/winter-lawn-care-charlotte-nc',
    label: 'Read the guide',
  },
  {
    title: 'Trimming shrubs & hedges',
    desc: 'How often to trim by shrub type, and the timing mistakes worth avoiding.',
    to: '/blog/how-often-to-trim-shrubs-hedges-nc',
    label: 'Read the guide',
  },
];

export default function YardCleanup() {
  return (
    <>
      <PageMeta
        title="Yard Cleanup & Leaf Removal | Charlotte & Concord, NC"
        description="One-time or seasonal yard cleanups in Charlotte and Concord, NC — leaves, overgrowth, trimming and tidy beds. Text Mainhills at 980-899-7626 for a quote."
      />
      <JsonLd data={yardCleanupServiceSchema} />
      <JsonLd data={yardCleanupFaqSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav className="text-xs tracking-[0.2em] uppercase text-cream/60 mb-6 flex items-center gap-2 flex-wrap">
              <Link to="/" className="hover:text-lime cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to="/#services" className="hover:text-lime cursor-pointer">Services</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-lime">Yard cleanup</span>
            </nav>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-7">
                <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
                  <span className="w-8 h-px bg-lime" /> Trimming &amp; cleanups
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
                  Yard Cleanup &amp; Leaf Removal in Charlotte &amp; Concord, NC
                </h1>
                <p className="mt-6 text-cream/80 max-w-xl text-base md:text-lg leading-relaxed">
                  A Mainhills yard cleanup clears the leaves, overgrowth, and loose debris that build up
                  around a property, handled with a practical eye for the overall shape of the yard. It
                  is for homeowners in Charlotte and Concord, North Carolina who want a single reset or
                  seasonal upkeep. The fastest way to start is a text to{' '}
                  <a href="sms:+19808997626" className="underline underline-offset-4 hover:text-lime cursor-pointer">980-899-7626</a>,
                  or the quote form with a square footage estimate.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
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
              <div className="md:col-span-5">
                <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[420px] w-full">
                  <img
                    src={HERO_IMAGE}
                    alt="Trimmed shrubs and a tidied bed edge after a yard cleanup in Concord, NC"
                    title="Yard cleanup and leaf removal in Charlotte NC"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What a cleanup covers */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                  <span>01</span>
                  <span className="w-8 h-px bg-forest/40" />
                  <span>What&apos;s included</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                  What a Mainhills cleanup covers
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  Cleanup work is part of the trimming and cleanups service, and it is built around the
                  parts of a property that show neglect first: leaves holding moisture on the turf,
                  growth that has pushed past its line, and debris sitting where the eye lands.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {covers.map((item) => (
                <article key={item.title} className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                  <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#eeece0] text-forest">
                    <i className={`${item.icon} text-lg`} />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl mt-5">{item.title}</h3>
                  <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* One-time or seasonal */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70 mb-6">
                <span>02</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Two ways to book it</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                One-time cleanup or seasonal care
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Both are offered, and the honest answer depends on the property. A single cleanup makes
                sense when leaves and overgrowth have built up over a season or two and the yard needs one
                reset before it can be kept up. Seasonal care makes sense when the same work comes back
                every year and you would rather not think about it again.
              </p>
              <p className="mt-4 text-forest/80 text-base md:text-lg leading-relaxed">
                Three things usually settle the question: how large the property is, how much has built
                up, and whether you want a reset or steady upkeep. If the work is mostly leaf drop from a
                few mature trees, one well-timed visit is often enough. If the beds, edges, and growth all
                need attention at once, the first visit carries most of the weight and later visits keep it
                that way.
              </p>
              <div className="mt-8">
                <Link
                  to="/#contact"
                  className="text-sm border-b border-forest pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Tell us what has built up <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </div>
            <div className="md:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-cream rounded-lg p-5 md:p-6">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">One-time</div>
                  <h3 className="font-display text-lg md:text-xl mt-2">A single reset</h3>
                  <p className="mt-2 text-sm text-forest/70 leading-relaxed">
                    One visit to clear what has collected, trim growth back into line, and leave the beds
                    and edges tidy.
                  </p>
                </div>
                <div className="bg-forest text-cream rounded-lg p-5 md:p-6">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-cream/50">Seasonal</div>
                  <h3 className="font-display text-lg md:text-xl mt-2">Steady upkeep</h3>
                  <p className="mt-2 text-sm text-cream/75 leading-relaxed">
                    Cleanups folded into ongoing care so the same work does not pile up again next season.
                  </p>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden h-48 sm:h-56 md:h-64 w-full mt-4">
                <img
                  src={YARD_IMAGE}
                  alt="Maintained residential yard with tidy beds and clean edges in Charlotte, NC"
                  title="Seasonal yard cleanup service"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* When to schedule */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                <span>03</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Timing</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                When to schedule a cleanup in the Charlotte area
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed max-w-2xl">
                Two points in the year do most of the work. In fall, the cleanup follows leaf drop — once
                the bulk of the leaves are down and before they sit wet through the colder weeks, so turf
                and beds are not smothered under a mat. In spring, the same visit works as a bed reset:
                winter debris out, growth cut back, edges redefined before the growing season takes over.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#eeece0] rounded-lg p-5 md:p-6">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-leaf-line" /> Fall leaf cleanup
                  </div>
                  <p className="mt-2 text-sm text-forest/70 leading-relaxed">
                    After most leaves have fallen and before winter sets in — especially where mature trees
                    drop onto lawn and beds.
                  </p>
                </div>
                <div className="bg-[#eeece0] rounded-lg p-5 md:p-6">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-sun-line" /> Spring bed reset
                  </div>
                  <p className="mt-2 text-sm text-forest/70 leading-relaxed">
                    Before new growth fills in, when beds and edges are easiest to see and tidy.
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm text-forest/60 leading-relaxed max-w-2xl">
                Exact timing shifts with the season and with the trees on your property, so it is worth
                looking at the yard rather than the calendar.
              </p>
            </div>
          </div>
        </section>

        {/* How to request */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                  <span>04</span>
                  <span className="w-8 h-px bg-cream/40" />
                  <span>Getting started</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight">How to request a cleanup</h2>
                <p className="mt-4 text-cream/75 max-w-2xl text-base md:text-lg leading-relaxed">
                  The process is the same one used across the site, and it starts with what you can see from
                  the driveway.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
              <div className="md:col-span-7">
                <div className="space-y-8">
                  {steps.map((s) => (
                    <article key={s.n} className="flex gap-4 md:gap-6 border-t border-cream/15 pt-6">
                      <span className="text-lime font-display text-xl shrink-0">{s.n}</span>
                      <div>
                        <h3 className="font-display text-xl md:text-2xl">{s.title}</h3>
                        <p className="text-cream/75 mt-2 text-sm leading-relaxed max-w-md">{s.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Link
                    to="/#contact"
                    className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    Open the quote form <i className="ri-arrow-right-up-line" />
                  </Link>
                  <a
                    href="tel:+19808997626"
                    className="px-6 py-4 border border-cream/40 rounded-md hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    <i className="ri-phone-line" /> Call 980-899-7626
                  </a>
                </div>
              </div>
              <aside className="md:col-span-5">
                <div className="bg-cream/5 border border-cream/15 rounded-lg p-6 md:p-7">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-cream/60">
                    What the form asks for
                  </div>
                  <ul className="mt-5 space-y-3 text-sm text-cream/80">
                    {formFields.map((field) => (
                      <li key={field} className="flex gap-2">
                        <i className="ri-check-line text-lime mt-0.5" />
                        {field}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs text-cream/55 leading-relaxed">
                    The service area is confirmed before anything is scheduled — send the address or
                    neighborhood and the team will tell you whether the property is inside it.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Pair it with */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                  <span>05</span>
                  <span className="w-8 h-px bg-forest/40" />
                  <span>Related work</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                  Pair it with the rest of the yard work
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  A cleanup rarely stands alone. Once the yard is clear, the work that follows is what keeps
                  it looking considered.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              <article className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Service</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Lawn care &amp; mowing</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Recurring cuts, crisp edging, trimming, and clipping cleanup so the lawn stays in line
                  after the leaves are gone.
                </p>
                <Link
                  to="/lawn-care"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See lawn care <i className="ri-arrow-right-up-line" />
                </Link>
              </article>

              <article className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Service</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Mulch &amp; bed refresh</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Cleared beds finish better with fresh mulch and a clean edge — the seasonal detail that
                  makes a cleanup read as finished.
                </p>
                <Link
                  to="/#services"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See the services <i className="ri-arrow-right-up-line" />
                </Link>
              </article>

              <article className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Service</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Landscape detail</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Gravel areas, edges, and tidy, balanced beds — the finishing work for outdoor spaces that
                  have just been cleared.
                </p>
                <Link
                  to="/#services"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See the services <i className="ri-arrow-right-up-line" />
                </Link>
              </article>
            </div>

            <div className="mt-4 md:mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
              <div className="md:col-span-4 rounded-lg overflow-hidden h-40 md:h-full min-h-[160px]">
                <img
                  src={BED_IMAGE}
                  alt="Freshly mulched bed with a clean edge after cleanup work in Charlotte, NC"
                  title="Mulch and bed refresh after a yard cleanup"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                {pairings.slice(3).map((item) => (
                  <article key={item.title} className="bg-[#eeece0] rounded-lg p-5 md:p-6 flex flex-col">
                    <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">From the blog</div>
                    <h3 className="font-display text-lg md:text-xl mt-2">{item.title}</h3>
                    <p className="mt-2 text-sm text-forest/70 leading-relaxed flex-1">{item.desc}</p>
                    <Link
                      to={item.to}
                      className="mt-4 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                    >
                      {item.label} <i className="ri-arrow-right-up-line" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                <span>06</span>
                <span className="w-8 h-px bg-cream/40" />
                <span>Answers, plainly</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight">Cleanup questions</h2>
              <div className="mt-8 md:mt-10 space-y-6">
                {yardCleanupFaqs.map((f, i) => (
                  <article key={f.q} className="border-t border-cream/15 pt-6">
                    <h3 className="font-display text-lg md:text-xl flex gap-3 items-baseline">
                      <span className="text-lime text-sm shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span>{f.q}</span>
                    </h3>
                    <p className="text-cream/75 mt-3 text-sm md:text-base leading-relaxed max-w-3xl">{f.a}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.25em] uppercase text-forest/60 mb-3">Ready when you are</p>
                <h2 className="font-display text-2xl md:text-4xl leading-tight max-w-xl">
                  Clear it once, then keep it clear.
                </h2>
                <p className="mt-3 text-forest/75 text-sm md:text-base max-w-lg">
                  Yard cleanups for homes in Charlotte and Concord, NC. Send the quote form with a square
                  footage estimate, or text 980-899-7626 to start the conversation.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
                <Link
                  to="/#contact"
                  className="px-6 py-4 bg-forest text-cream rounded-md font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Request a quote <i className="ri-arrow-right-up-line" />
                </Link>
                <Link
                  to="/lawn-care"
                  className="px-6 py-4 border border-forest/30 rounded-md hover:bg-cream cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  <i className="ri-arrow-right-line" /> See lawn care
                </Link>
              </div>
            </div>
          </div>
        </section>
      </BlogLayout>
    </>
  );
}