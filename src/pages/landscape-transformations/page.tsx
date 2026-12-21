import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import {
  transformationFaqs,
  transformationServiceSchema,
  transformationFaqSchema,
} from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

const BEFORE_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ccefbca9-771e-4e18-8d30-22bfdaf3c30c_compressed_IMG_0385.webp';

const LAWN_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp';

const CREW_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const services = [
  {
    icon: 'ri-pencil-ruler-2-line',
    title: 'Landscape design & installation',
    desc: 'The plan for the property and the crew that plants it. Where beds sit, which trees and shrubs go in, how the space is used, and what the finished yard should feel like from the street.',
  },
  {
    icon: 'ri-layout-grid-line',
    title: 'Sod installation',
    desc: 'A lawn that arrives already grown. Sod is the practical answer when you want an instant, even surface rather than waiting on seed — and the prep underneath is what decides whether it takes.',
  },
  {
    icon: 'ri-seedling-line',
    title: 'Lawn seeding',
    desc: 'Seeding a thin, patchy or bare lawn back into shape. The work is in the groundwork and the timing, so the new grass gets a real chance instead of a quick scatter and hope.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Tree & shrub planting',
    desc: 'The planting that gives a yard structure, shade and screening. Placement, spacing at maturity and soil prep are worked out so the landscape still fits the property years from now.',
  },
  {
    icon: 'ri-building-2-line',
    title: 'New construction landscaping',
    desc: 'A first full landscape for a newly built home — grade and soil corrected, a lawn of sod or seed, foundation beds shaped, and trees and shrubs planted around the house.',
  },
  {
    icon: 'ri-road-map-line',
    title: 'Walkways & patios',
    desc: 'A defined path from the drive to the door, or a patio that gives an unused corner of the yard a purpose — planned around how you actually move through the space.',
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
    desc: 'Mainhills will connect with you about the details, the scope, and a practical path forward.',
  },
];

const scope = [
  'Refreshing a lawn that has gone thin or patchy',
  'Reworking front beds that never looked finished',
  'Adding a walkway or patio to an unused part of the yard',
  'Tidying an overgrown space before a larger project',
  'One-time projects, not only year-round care',
  'Single-family homes in Charlotte and Concord, NC',
];

export default function LandscapeTransformations() {
  return (
    <>
      <PageMeta
        title="Landscape Design & Outdoor Transformations | Charlotte NC"
        description="Sod installation, lawn seeding, yard renovations, landscape design, walkways and patios for Charlotte and Concord, NC. Request a quote from Mainhills."
      />
      <JsonLd data={transformationServiceSchema} />
      <JsonLd data={transformationFaqSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav
              className="text-xs tracking-[0.2em] uppercase text-cream/60 mb-6 flex items-center gap-2 flex-wrap"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-lime cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to="/#services" className="hover:text-lime cursor-pointer">Services</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-lime">Outdoor transformations</span>
            </nav>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-7">
                <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
                  <span className="w-8 h-px bg-lime" /> Landscaping &amp; outdoor transformations
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
                  Landscaping &amp; Outdoor Transformations in Charlotte &amp; Concord, NC
                </h1>
                <p className="mt-6 text-cream/80 max-w-xl text-base md:text-lg leading-relaxed">
                  Mainhills designs and installs landscapes. That covers landscape design, sod
                  installation, lawn seeding, tree and shrub planting, new construction landscaping, yard
                  renovations, walkways and patios — for homes in Charlotte and Concord, North Carolina.
                  Some projects start with a yard that needs reworking. Others start with bare ground
                  after a build and no planting at all. Tell us what the space should become and where the
                  work is, and we will take it from there.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Link
                    to="/#contact"
                    className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                  >
                    Start with a quote request <i className="ri-arrow-right-up-line" />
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
                    alt="Finished gravel walkway and defined bed edge at a residential property in the Charlotte, NC area"
                    title="Landscape transformations Charlotte NC"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01 — What a transformation covers */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70">
                  <span>01</span>
                  <span className="w-8 h-px bg-forest/40" />
                  <span>What the work covers</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                  What an outdoor transformation includes
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  The aim is straightforward: take the space you have and make it work better. Sometimes
                  that means a new lawn. Sometimes it means a walkway that finally makes the front of the
                  property make sense. Often it is a few of these done together, in an order that holds
                  up.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {services.map((item) => (
                <article key={item.title} className="bg-white rounded-lg p-6 md:p-7 flex flex-col">
                  <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#eeece0] text-forest">
                    <i className={`${item.icon} text-lg`} />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl mt-5">{item.title}</h3>
                  <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">{item.desc}</p>
                </article>
              ))}
            </div>

            <p className="mt-8 text-sm text-forest/60 max-w-2xl leading-relaxed">
              Not every project is a full build. A single bed rebuild or a reseeded section of lawn is a
              perfectly normal scope — the point is that the work matches the property rather than a
              package.
            </p>
          </div>
        </section>

        {/* Section 02 — Before and after */}
        <section className="bg-[#eeece0] py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <figure className="relative rounded-lg overflow-hidden h-52 sm:h-64 md:h-[360px]">
                  <img
                    src={BEFORE_IMAGE}
                    alt="Walkway area before the work started at a residential property near Charlotte, NC"
                    title="Landscaping project before"
                    className="w-full h-full object-cover object-top"
                  />
                  <figcaption className="absolute bottom-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-forest/70 text-cream px-2 py-1 rounded">
                    Before
                  </figcaption>
                </figure>
                <figure className="relative rounded-lg overflow-hidden h-52 sm:h-64 md:h-[360px]">
                  <img
                    src={HERO_IMAGE}
                    alt="Finished gravel walkway with a cleaned edge after a Mainhills outdoor project"
                    title="Landscaping project after"
                    className="w-full h-full object-cover object-top"
                  />
                  <figcaption className="absolute bottom-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-lime text-forest px-2 py-1 rounded">
                    After
                  </figcaption>
                </figure>
              </div>
              <p className="mt-4 text-xs text-forest/55 leading-relaxed">
                A gravel walkway project from the Mainhills fieldbook. Same ground, a clearer purpose.
              </p>
            </div>
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70 mb-6">
                <span>02</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>From an idea to a finished space</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                The change is usually<br />
                <span className="font-italic-serif">a clearer outdoor space.</span>
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Most homeowners are not chasing a showpiece. They want the yard to feel resolved: a lawn
                that looks even, a path that goes somewhere obvious, a bed line that holds, a corner of
                the property that finally has a reason to be there.
              </p>
              <p className="mt-4 text-forest/80 text-base md:text-lg leading-relaxed">
                That is why the useful first question is not &ldquo;what can we add?&rdquo; but &ldquo;what
                is not working?&rdquo; A thin lawn under a shade tree, a walkway that disappears in the
                grass, a patio that was never quite finished — the fix usually follows from naming the
                problem honestly.
              </p>
              <Link
                to="/#work"
                className="mt-8 inline-flex items-center gap-2 text-sm border-b border-forest pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
              >
                See more of the work <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 03 — How a project starts */}
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/80">
                <span>03</span>
                <span className="w-8 h-px bg-cream/40" />
                <span>A clear next step</span>
              </div>
            </div>
            <div className="md:col-span-6">
              <h2 className="font-display text-2xl md:text-4xl leading-tight">
                How a project starts
              </h2>
              <p className="mt-4 text-cream/75 max-w-xl text-base md:text-lg leading-relaxed">
                There is no long intake process. The first step is simply telling us what you are
                thinking about and where the property is.
              </p>
              <div className="mt-10 md:mt-12 space-y-8">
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
            </div>
            <aside className="md:col-span-3">
              <div className="rounded-lg overflow-hidden bg-cream p-2 md:p-3">
                <img
                  src={CREW_IMAGE}
                  alt="Mainhills crew working on a residential landscape in the Charlotte NC area"
                  title="Landscaping crew Charlotte NC"
                  className="w-full h-48 md:h-72 object-cover object-top rounded"
                />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-cream/60">
                Work in progress, from the fieldbook
              </p>
            </aside>
          </div>
        </section>

        {/* Section 04 — Scope and who it's for */}
        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-forest/70 mb-6">
                <span>04</span>
                <span className="w-8 h-px bg-forest/40" />
                <span>Good for</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest">
                Improving an existing yard,<br />
                <span className="font-italic-serif">or starting a new space.</span>
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed">
                Both routes are normal work here. Some properties need to be brought back to a starting
                point before anything new goes in — overgrowth cleared, beds reset, a lawn rebuilt. Others
                are ready for the next layer: a walkway, a patio, a redesigned front bed.
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-forest/80">
                {scope.map((item) => (
                  <li key={item} className="flex gap-2">
                    <i className="ri-check-line text-forest mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-6">
              <div className="rounded-lg overflow-hidden h-64 sm:h-80 md:h-[460px] w-full">
                <img
                  src={LAWN_IMAGE}
                  alt="Even, freshly cut residential lawn with a clean edge near Concord, NC"
                  title="Yard renovation Concord NC"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 05 — Related services */}
        <section className="bg-[#eeece0] py-12 md:py-20">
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
                  A project usually lands next to ongoing care
                </h2>
                <p className="mt-4 text-forest/80 max-w-2xl text-base md:text-lg leading-relaxed">
                  A transformation is a moment in time; the property still has to be kept afterwards.
                  Mainhills handles both, so the work after the project is not a separate search.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              <article className="bg-cream rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Ongoing</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Lawn care &amp; mowing</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Consistent cuts, crisp edging, trimming and clipping cleanup once the lawn is in place.
                </p>
                <Link
                  to="/lawn-care"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See lawn care <i className="ri-arrow-right-up-line" />
                </Link>
              </article>

              <article className="bg-cream rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">Bed work</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Mulch &amp; bed refresh</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Fresh ground cover and clean bed lines to finish the planting areas a project leaves
                  behind.
                </p>
                <Link
                  to="/mulch-installation"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See mulch work <i className="ri-arrow-right-up-line" />
                </Link>
              </article>

              <article className="bg-cream rounded-lg p-6 md:p-7 flex flex-col">
                <div className="text-[10px] tracking-[0.25em] uppercase text-forest/50">First pass</div>
                <h3 className="font-display text-xl md:text-2xl mt-2">Yard cleanup</h3>
                <p className="mt-3 text-sm text-forest/70 leading-relaxed flex-1">
                  Overgrowth, leaves and debris cleared so the ground is ready for whatever comes next.
                </p>
                <Link
                  to="/yard-cleanup"
                  className="mt-5 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap"
                >
                  See yard cleanup <i className="ri-arrow-right-up-line" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Section 06 — FAQ */}
        <section className="bg-cream py-12 md:py-20">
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
                Project questions
              </h2>
              <div className="mt-8 md:mt-10 space-y-6">
                {transformationFaqs.map((f, i) => (
                  <article key={f.q} className="border-t border-forest/20 pt-6">
                    <h3 className="font-display text-lg md:text-xl flex gap-3 items-baseline text-forest">
                      <span className="text-forest/50 text-sm shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{f.q}</span>
                    </h3>
                    <p className="text-forest/75 mt-3 text-sm md:text-base leading-relaxed max-w-3xl">
                      {f.a}
                    </p>
                  </article>
                ))}
              </div>
              <p className="mt-8 text-sm text-forest/60">
                More questions about how Mainhills works?{' '}
                <Link to="/faq" className="underline underline-offset-4 hover:text-forest cursor-pointer">
                  Read the full FAQ
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Section 07 — Service area */}
        <section className="bg-[#eeece0] py-12 md:py-20">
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
                Landscaping service area
              </h2>
              <p className="mt-5 text-forest/80 text-base md:text-lg leading-relaxed max-w-2xl">
                Mainhills works on residential properties in{' '}
                <strong>Charlotte and Concord, North Carolina</strong>, along with the surrounding areas
                of the greater Charlotte metro. Coverage is confirmed before anything is scheduled, so
                send your address or neighborhood with the request and we will tell you whether the
                property falls inside the area.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Charlotte, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">
                    Homes across the Charlotte metro, from close-in neighborhoods to the suburbs.
                  </p>
                </div>
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-map-pin-2-line text-forest" /> Concord, NC
                  </div>
                  <p className="mt-2 text-sm text-forest/70">
                    Concord and nearby communities, including the Speedway corridor.
                  </p>
                </div>
                <div className="bg-cream rounded-lg p-5">
                  <div className="flex items-center gap-2 text-forest font-display text-lg">
                    <i className="ri-road-map-line text-forest" /> Surrounding areas
                  </div>
                  <p className="mt-2 text-sm text-forest/70">
                    Just outside these cities? Reach out and we will confirm coverage.
                  </p>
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
                <p className="text-xs tracking-[0.25em] uppercase text-cream/60 mb-3">
                  Ready when you are
                </p>
                <h2 className="font-display text-2xl md:text-4xl leading-tight max-w-xl">
                  Tell us what the space should do.
                </h2>
                <p className="mt-3 text-cream/75 text-sm md:text-base max-w-lg">
                  Landscaping and outdoor transformations for homes in Charlotte and Concord, NC. Share
                  the service and the location, or call or text 980-899-7626 to talk it through.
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