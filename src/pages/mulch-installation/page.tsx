import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { mulchFaqs, mulchServiceSchema, mulchFaqSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9e68cf92-5a2c-4fc0-97fa-aaa2b22a5524_compressed_IMG_0534.webp';

const EDGE_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

const refreshed = [
  {
    icon: 'ri-delete-bin-6-line',
    title: 'Old growth cleared',
    desc: 'Spent mulch, leaf litter, and the debris that collects between plants come out first, so the new layer sits on a clean surface instead of on top of the old one.',
  },
  {
    icon: 'ri-focus-3-line',
    title: 'Clean edges set',
    desc: 'A defined line cut along walks, drives, and bed borders — the detail that makes the planting beds read as deliberate rather than spreading into the lawn.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Fresh ground cover installed',
    desc: 'Hardwood mulch, pine straw, or pine bark laid at the right depth, worked around shrubs and perennials rather than piled against them.',
  },
  {
    icon: 'ri-eye-line',
    title: 'A tidy finish',
    desc: 'Material off the hardscape, edges dressed, and the whole front of the property left looking finished when the work is done.',
  },
];

const options = [
  {
    title: 'Hardwood mulch',
    tag: 'Lasts longer',
    desc: 'The workhorse choice for most Charlotte beds. It breaks down slowly, holds up through the season, and suppresses weeds well, which makes it a practical pick for beds that get a lot of sun and foot traffic.',
    icon: 'ri-plant-line',
  },
  {
    title: 'Pine straw',
    tag: 'Softer finish',
    desc: 'A lighter, more natural look that suits many yards around Charlotte and Concord. It knits together across a bed, reads softly against shrubs, and is a familiar sight on properties across the Carolinas.',
    icon: 'ri-leaf-line',
  },
  {
    title: 'Pine bark',
    tag: 'Mid-weight',
    desc: 'A middle option between mulch and straw, with a slightly coarser texture. Worth considering where you want a clean, even surface that still looks natural around trees and foundation beds.',
    icon: 'ri-stack-line',
  },
];

const seasons = [
  {
    window: 'September – October',
    title: 'The main window',
    desc: 'The soil is still warm enough for roots to keep growing while a fresh layer of mulch insulates them for the cooler nights ahead. Beds go into winter covered, and the property looks settled before the leaves come down.',
    icon: 'ri-leaf-line',
  },
  {
    window: 'March – April',
    title: 'The spring refresh',
    desc: 'The other good window. Refreshing beds before summer heat arrives means the ground cover is doing its job — holding moisture and shading the soil — through the hottest stretch of the year.',
    icon: 'ri-sun-line',
  },
];

const goodFor = [
  'Single-family homes in Charlotte and Concord, NC',
  'Seasonal bed refreshes before fall or spring',
  'One-time mulch installs on beds that need a reset',
  'Ongoing landscape care that keeps beds finished year round',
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
    desc: 'Mainhills will connect with you about the details, the ground cover, and a practical path forward.',
  },
];

export default function MulchInstallation() {
  return (
    <>
      <PageMeta
        title="Mulch Installation Charlotte NC | Pine Straw & Bed Refresh"
        description="Mulch and pine straw installation for homes in Charlotte and Concord, NC. Fresh hardwood mulch, pine bark, clean bed edges, and free quotes from Mainhills."
      />
      <JsonLd data={mulchServiceSchema} />
      <JsonLd data={mulchFaqSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav className="text-xs tracking-[0.2em] uppercase text-cream/60 mb-6 flex items-center gap-2 flex-wrap" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-lime cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to="/#services" className="hover:text-lime cursor-pointer">Services</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-lime">Mulch installation</span>
            </nav>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-7">
                <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
                  <span className="w-8 h-px bg-lime" /> Mulch &amp; bed refresh
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
                  Mulch &amp; Pine Straw Installation in Charlotte &amp; Concord, NC
                </h1>
                <p className="mt-6 text-cream/80 max-w-xl text-base md:text-lg leading-relaxed">
                  Fresh mulch and clean bed edges are what make a property look finished. Mainhills
                  installs hardwood mulch, pine straw, and pine bark for homes across Charlotte and
                  Concord, North Carolina, with the beds edged and refreshed rather than simply topped
                  off. To start, text{' '}
                  <a href="sms:+19808997626" className="underline underline-offset-4 hover:text-lime cursor-pointer">980-899-7626</a>{' '}
                  or send the quote form with a square footage estimate.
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
                    alt="Freshly installed dark hardwood mulch in a Charlotte, NC planting bed"
                    title="Mulch installation Charlotte NC"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01 — Mulch & bed refresh */}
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
                  Mulch &amp; bed refresh
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  A bed refresh is more than a new layer of material. It is the whole pass: the old
                  surface cleared, the line along the hardscape redefined, fresh ground cover installed,
                  and the beds left looking intentional from the street.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {refreshed.map((item) => (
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

        {/* Section 02 — Ground cover options */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                  <span>02</span>
                  <span className="w-8 h-px bg-forest/40" />
                  <span>Ground cover</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                  Ground cover options
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  Three materials cover the work, and each behaves differently in a Carolina bed. If you
                  are unsure, Mainhills will recommend the right ground cover for the beds once we have
                  seen them.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {options.map((item) => (
                <article key={item.title} className="bg-cream rounded-lg p-6 md:p-7 flex flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 flex items-center justify-center rounded-full bg-forest text-lime">
                      <i className={`${item.icon} text-lg`} />
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-forest/50">{item.tag}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl mt-5">{item.title}</h3>
                  <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03 — When to mulch */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70 mb-6">
                <span>03</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Timing</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                When to mulch in Charlotte
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Two windows do most of the work in this part of North Carolina. September through
                October is the ideal one: the soil is still warm enough for roots to keep growing while
                a fresh layer of mulch insulates them for the cooler nights ahead.
              </p>
              <p className="mt-4 text-forest/80 text-base md:text-lg leading-relaxed">
                March and April is the other good window. Refreshing beds before summer heat arrives
                means the ground cover is holding moisture and shading the soil through the hottest part
                of the year, rather than breaking down while the beds need it most.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {seasons.map((s) => (
                  <div key={s.window} className="bg-[#eeece0] rounded-lg p-5">
                    <div className="flex items-center gap-2 text-forest font-display text-base">
                      <i className={s.icon} /> {s.window}
                    </div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-forest/50 mt-2">{s.title}</div>
                    <p className="mt-2 text-sm text-forest/70 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-6">
              <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[480px] w-full">
                <img
                  src={EDGE_IMAGE}
                  alt="Mulched bed with a clean edge along a gravel path in Concord, NC"
                  title="Mulch and bed refresh Concord NC"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 04 — Good for */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                <span>04</span>
                <span className="w-8 h-px bg-cream/40" />
                <span>Good for</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight">
                Who a bed refresh is for
              </h2>
              <p className="mt-4 text-cream/75 max-w-2xl text-base md:text-lg leading-relaxed">
                Most of the work Mainhills does on beds is residential, and the list is short and
                practical.
              </p>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm md:text-base">
                {goodFor.map((item) => (
                  <li key={item} className="flex gap-3 bg-cream/5 border border-cream/15 rounded-lg p-4 md:p-5">
                    <i className="ri-check-line text-lime mt-0.5 shrink-0" />
                    <span className="text-cream/85 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/#contact"
                  className="text-sm border-b border-lime pb-1 text-lime hover:text-cream cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Ask about your beds <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05 — Mulch, pine straw or a full cleanup */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                  <span>05</span>
                  <span className="w-8 h-px bg-forest/40" />
                  <span>How it fits together</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                  Mulch, pine straw or a full cleanup?
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  These services overlap more than they compete, and the honest answer is usually the
                  order they should happen in. If overgrowth and leaves have built up, the beds are
                  cleared first — then the fresh ground cover goes down over a surface worth covering.
                  Mulching first and cleaning up afterwards just means paying for material twice.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              <article className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Service</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Lawn care &amp; mowing</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Recurring cuts, crisp edging, trimming, and clipping cleanup — the schedule that keeps
                  the lawn side of the property in line while the beds are handled separately.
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
                <h3 className="font-display text-xl md:text-2xl mt-2">Yard cleanup &amp; leaf removal</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Leaves, overgrowth, and loose debris cleared first, so the beds and edges are ready for
                  a refresh rather than buried.
                </p>
                <Link
                  to="/yard-cleanup"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See yard cleanup <i className="ri-arrow-right-up-line" />
                </Link>
              </article>

              <article className="bg-lime text-forest rounded-lg p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-forest/60">Not sure</div>
                  <h3 className="font-display text-xl md:text-2xl mt-2 leading-snug">
                    Which one does your property need?
                  </h3>
                  <p className="mt-3 text-sm text-forest/80 leading-relaxed">
                    Our FAQ covers the questions homeowners ask most — mowing, mulch, cleanups, and how
                    quotes work. If yours is not there, ask us directly.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to="/faq"
                    className="inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 cursor-pointer whitespace-nowrap"
                  >
                    Read the FAQ <i className="ri-arrow-right-up-line" />
                  </Link>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 cursor-pointer whitespace-nowrap"
                  >
                    Browse the blog <i className="ri-arrow-right-up-line" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 06 — FAQ */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                <span>06</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Answers, plainly</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Mulch questions
              </h2>
              <div className="mt-8 md:mt-10 space-y-6">
                {mulchFaqs.map((f, i) => (
                  <article key={f.q} className="border-t border-forest/20 pt-6">
                    <h3 className="font-display text-lg md:text-xl flex gap-3 items-baseline text-forest">
                      <span className="text-forest/50 text-sm shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span>{f.q}</span>
                    </h3>
                    <p className="text-forest/75 mt-3 text-sm md:text-base leading-relaxed max-w-3xl">{f.a}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 07 — Service area */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                <span>07</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Service area</span>
              </div>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Mulch installation service area
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed max-w-2xl">
                Mainhills installs mulch, pine straw, and pine bark for homes in{' '}
                <strong>Charlotte and Concord, North Carolina</strong>, plus the surrounding areas of the
                greater Charlotte metro. The service area is confirmed before anything is scheduled, so
                send your address or neighborhood with your request and the team will tell you whether
                the property falls inside it.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#eeece0] rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Charlotte, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Beds and foundation plantings across the Charlotte metro.</p>
                </div>
                <div className="bg-[#eeece0] rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Concord, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Concord and nearby communities, including the Speedway corridor.</p>
                </div>
                <div className="bg-[#eeece0] rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-road-map-line text-forest" /> Surrounding areas
                  </div>
                  <p className="mt-2 text-sm text-forest/70">Just outside these cities? Reach out and we will confirm coverage.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 08 — How to request */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                  <span>08</span>
                  <span className="w-8 h-px bg-cream/40" />
                  <span>Getting started</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight">How to request a quote</h2>
                <p className="mt-4 text-cream/75 max-w-2xl text-base md:text-lg leading-relaxed">
                  Mulch installs are quoted per job, after the property has been seen. The process starts
                  with what you can already tell us.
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
                    Request a free quote <i className="ri-arrow-right-up-line" />
                  </Link>
                  <a
                    href="sms:+19808997626"
                    className="px-6 py-4 border border-cream/40 rounded-md hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    <i className="ri-message-3-line" /> Text 980-899-7626
                  </a>
                </div>
              </div>
              <aside className="md:col-span-5">
                <div className="bg-cream/5 border border-cream/15 rounded-lg p-6 md:p-7">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-cream/60">
                    A useful quote comes from
                  </div>
                  <ul className="mt-5 space-y-3 text-sm text-cream/80">
                    <li className="flex gap-2"><i className="ri-check-line text-lime mt-0.5" /> The property address or neighborhood</li>
                    <li className="flex gap-2"><i className="ri-check-line text-lime mt-0.5" /> A square footage estimate</li>
                    <li className="flex gap-2"><i className="ri-check-line text-lime mt-0.5" /> Which beds need attention</li>
                    <li className="flex gap-2"><i className="ri-check-line text-lime mt-0.5" /> Any ground cover you already prefer</li>
                  </ul>
                  <p className="mt-5 text-xs text-cream/55 leading-relaxed">
                    No contract is required. If you are not sure which ground cover suits the beds, say
                    so — that is part of the conversation.
                  </p>
                </div>
              </aside>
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
                  Fresh material, clean edges, a finished look.
                </h2>
                <p className="mt-3 text-forest/75 text-sm md:text-base max-w-lg">
                  Mulch and pine straw installation for homes in Charlotte and Concord, NC. Request a free
                  quote, or call or text 980-899-7626.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
                <Link
                  to="/#contact"
                  className="px-6 py-4 bg-forest text-cream rounded-md font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  Request a free quote <i className="ri-arrow-right-up-line" />
                </Link>
                <Link
                  to="/yard-cleanup"
                  className="px-6 py-4 border border-forest/30 rounded-md hover:bg-cream cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                >
                  <i className="ri-arrow-right-line" /> See yard cleanup
                </Link>
              </div>
            </div>
          </div>
        </section>
      </BlogLayout>
    </>
  );
}