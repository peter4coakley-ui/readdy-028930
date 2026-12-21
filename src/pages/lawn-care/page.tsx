import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { lawnCareSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp';

const CREW_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const DETAIL_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp';

const included = [
  {
    icon: 'ri-scissors-cut-line',
    title: 'Consistent cuts',
    desc: 'A steady mowing rhythm and the right cutting height for the season, so your lawn stays even and healthy instead of getting shocked by a single, overdue cut.',
  },
  {
    icon: 'ri-focus-3-line',
    title: 'Crisp edging',
    desc: 'Clean, defined lines along walks, drives, and bed edges — the sharp detail that makes a yard read as cared for at a glance.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Trimming',
    desc: 'String-trimming around fences, trees, foundations, and anything a mower can\u2019t reach, so no shaggy spots are left behind.',
  },
  {
    icon: 'ri-recycle-line',
    title: 'Clipping cleanup',
    desc: 'Clippings blown off walks, drives, and bed edges and the site left tidy when we pull away — not scattered across your hardscape.',
  },
  {
    icon: 'ri-calendar-check-line',
    title: 'Seasonal scheduling',
    desc: 'Visit frequency tuned to how fast your yard grows through the Carolina season, from the spring push to the slower fall and winter months.',
  },
];

export default function LawnCare() {
  return (
    <>
      <PageMeta
        title="Lawn Care Charlotte NC | Lawn Mowing Concord NC"
        description="Lawn Care Charlotte NC and Lawn Mowing Concord NC from Mainhills Landscaping LLC — consistent cuts, edging, trimming, and recurring maintenance. Call or text 980-899-7626 for a free estimate."
      />
      <JsonLd data={lawnCareSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav className="text-xs tracking-[0.2em] uppercase text-cream/60 mb-6 flex items-center gap-2">
              <Link to="/" className="hover:text-lime cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to="/#services" className="hover:text-lime cursor-pointer">Services</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-lime">Lawn care</span>
            </nav>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-7">
                <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
                  <span className="w-8 h-px bg-lime" /> Residential lawn care &amp; mowing
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
                  Lawn Care in Charlotte &amp; Concord, NC
                </h1>
                <p className="mt-6 text-cream/80 max-w-xl text-base md:text-lg leading-relaxed">
                  Professional lawn mowing and recurring lawn maintenance for homes across Charlotte and
                  Concord, North Carolina. Mainhills keeps your grass cut clean, your edges sharp, and
                  your yard on a schedule you don&apos;t have to think about.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Link
                    to="/#contact"
                    className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    Request a free quote <i className="ri-arrow-right-up-line" />
                  </Link>
                  <a
                    href="tel:+19808997626"
                    className="px-6 py-4 border border-cream/40 rounded-md hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    <i className="ri-phone-line" /> Call or text 980-899-7626
                  </a>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[420px] w-full">
                  <img
                    src={HERO_IMAGE}
                    alt="Freshly mowed lawn with clean lines in Charlotte, NC"
                    title="Lawn mowing Concord NC"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lawn mowing */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                <span>01</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Lawn mowing</span>
              </div>
            </div>
            <div className="md:col-span-6">
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Lawn Mowing
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                A good cut is about more than a shorter lawn. Mainhills mows at the right height for
                your grass type and the season, keeping the blade sharp so clean cuts help your turf
                stay healthy and resist disease instead of being torn and stressed.
              </p>
              <p className="mt-4 text-forest/80 text-base md:text-lg leading-relaxed">
                Every mowing visit covers the full property — the main lawn, side yards, strips along
                the street, and the tight spots where a mower alone won&apos;t reach. Crisp edging and
                trimming come standard, so the finished pass leaves a yard that looks polished from the
                curb to the back fence.
              </p>
            </div>
            <aside className="md:col-span-3">
              <div className="bg-white rounded-lg p-5 md:p-6">
                <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">Good for</div>
                <ul className="mt-4 space-y-3 text-sm text-forest/75">
                  <li className="flex gap-2"><i className="ri-check-line text-forest mt-0.5" /> Standard residential lots</li>
                  <li className="flex gap-2"><i className="ri-check-line text-forest mt-0.5" /> Busy schedules, weekly or biweekly</li>
                  <li className="flex gap-2"><i className="ri-check-line text-forest mt-0.5" /> Tall fescue &amp; warm-season lawns</li>
                  <li className="flex gap-2"><i className="ri-check-line text-forest mt-0.5" /> Curb-appeal upkeep year round</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Recurring maintenance */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70 mb-6">
                <span>02</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Recurring care</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Recurring Lawn Maintenance
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Most yards look their best on a steady rhythm rather than one-off visits. Recurring
                maintenance puts your property on a consistent schedule so growth never gets ahead of
                you, and small problems get noticed before they become big ones.
              </p>
              <p className="mt-4 text-forest/80 text-base md:text-lg leading-relaxed">
                That means the same reliable service each visit: mowing, edging, trimming, and a tidy
                cleanup, with the visit frequency adjusted as the Carolinas move through spring&apos;s
                fast growth, summer&apos;s heat, and fall&apos;s slower pace. You get a lawn that stays
                in order without lifting a finger — and a team that already knows your property.
              </p>
              <div className="mt-8">
                <Link
                  to="/#contact"
                  className="text-sm border-b border-forest pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Set up a recurring schedule <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </div>
            <div className="md:col-span-6">
              <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[420px] w-full">
                <img
                  src={CREW_IMAGE}
                  alt="Mainhills crew maintaining a residential lawn and yard in Concord NC"
                  title="Recurring lawn maintenance Concord NC"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                  <span>03</span>
                  <span className="w-8 h-px bg-cream/40" />
                  <span>What&apos;s included</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight">
                  What&apos;s Included
                </h2>
                <p className="mt-4 text-cream/75 max-w-2xl text-base md:text-lg leading-relaxed">
                  Every Mainhills lawn care visit is built around the details that make a yard look
                  finished. Here&apos;s what you can count on.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {included.map((item) => (
                <article key={item.title} className="bg-cream/5 border border-cream/15 rounded-lg p-6 md:p-7 flex flex-col">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-lime text-forest">
                    <i className={`${item.icon} text-xl`} />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl mt-5">{item.title}</h3>
                  <p className="mt-3 text-sm text-cream/75 leading-relaxed flex-1">{item.desc}</p>
                </article>
              ))}
              <article className="bg-lime text-forest rounded-lg p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl md:text-2xl leading-snug">
                    Not sure what your yard needs?
                  </h3>
                  <p className="mt-3 text-sm text-forest/80 leading-relaxed">
                    Tell us about your property and we&apos;ll recommend the right service and schedule — no obligation.
                  </p>
                </div>
                <a
                  href="sms:+19808997626"
                  className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 cursor-pointer whitespace-nowrap"
                >
                  Text 980-899-7626 <i className="ri-arrow-right-up-line" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[400px] w-full">
                <img
                  src={DETAIL_IMAGE}
                  alt="Tidy residential lawn with trimmed edges in Concord NC"
                  title="Lawn care service Charlotte NC"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="text-[11px] tracking-[0.25em] uppercase text-forest/60 mb-4">
                Who it&apos;s for
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                For homeowners who want a yard<br />
                <span className="font-italic-serif">that stays kept.</span>
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Mainhills lawn care is made for homeowners in Charlotte and Concord who want their
                property to look cared for without spending their weekends behind a mower. Whether you
                need steady weekly service, a reliable biweekly rhythm, or help getting an overgrown
                yard back under control, we&apos;ll work around your property and your schedule.
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-forest/80">
                <li className="flex gap-2"><i className="ri-home-4-line text-forest mt-0.5" /> Single-family homes</li>
                <li className="flex gap-2"><i className="ri-calendar-line text-forest mt-0.5" /> Weekly or biweekly visits</li>
                <li className="flex gap-2"><i className="ri-plant-line text-forest mt-0.5" /> Fescue &amp; warm-season lawns</li>
                <li className="flex gap-2"><i className="ri-map-pin-line text-forest mt-0.5" /> Charlotte &amp; Concord, NC</li>
              </ul>
              <Link
                to="/yard-cleanup"
                className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
              >
                Deals with leaves and overgrowth first? See yard cleanup
                <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </section>

        {/* Service area */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                <span>04</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Service area</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Lawn Care Service Area
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed max-w-2xl">
                Mainhills provides lawn mowing and recurring lawn maintenance for homes in{' '}
                <strong>Charlotte and Concord, North Carolina</strong>, along with the surrounding
                areas of the greater Charlotte metro. If your neighborhood sits in or near these areas,
                reach out and we&apos;ll confirm whether you fall within our service area before you
                schedule anything.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Charlotte, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Neighborhoods across the Charlotte metro, from close-in to the suburbs.</p>
                </div>
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Concord, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Concord and nearby communities, including the areas around the Speedway corridor.</p>
                </div>
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-road-map-line text-forest" /> Surrounding areas
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Just outside these cities? Reach out — we&apos;ll let you know if we cover your address.</p>
                </div>
              </div>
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
                  Get your lawn on a schedule.
                </h2>
                <p className="mt-3 text-cream/75 text-sm md:text-base max-w-lg">
                  Free estimates for lawn mowing and recurring maintenance in Charlotte and Concord, NC.
                  Call or text us, or request a quote online — no obligation.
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