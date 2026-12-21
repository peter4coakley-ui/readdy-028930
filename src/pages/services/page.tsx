import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import EstimateCta from '@/components/feature/EstimateCta';
import { IMAGES, processSteps, services } from '@/data/site';
import { servicesSchema } from './schema';

const groups = ['Design & build', 'Lawns & planting', 'Groundwork & hardscape', 'Care & finishing'] as const;

export default function Services() {
  return (
    <div className="bg-white text-forest">
      <PageMeta />
      <JsonLd data={servicesSchema} />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="bg-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav className="text-[11px] tracking-[0.18em] uppercase text-forest/45 flex items-center gap-2 flex-wrap mb-8">
              <Link to="/" className="hover:text-forest cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-forest/70">Services</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
                  <span className="w-8 h-px bg-forest/30" /> Full-service landscaping
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-[3.9rem] leading-[1.03] mt-5">
                  Landscaping services in{' '}
                  <span className="font-italic-serif">Charlotte &amp; Concord.</span>
                </h1>
                <p className="mt-6 text-forest/70 text-base md:text-lg leading-relaxed max-w-xl">
                  A dozen services, one company: landscape design, sod and seeding, tree and shrub
                  planting, new construction landscaping, groundwork, walkways, patios, beds and the care
                  that keeps a property looking finished.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="px-6 py-4 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    Request a Free Estimate <i className="ri-arrow-right-up-line" />
                  </Link>
                  <Link
                    to="/gallery"
                    className="px-6 py-4 rounded-full border border-forest/25 text-forest text-sm hover:bg-white cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    See our work <i className="ri-arrow-right-line" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="rounded-xl overflow-hidden h-56 sm:h-72 md:h-[340px]">
                    <img
                      src={IMAGES.gravelAfter}
                      alt="Finished gravel walkway with a clean edge at a residential property in the Charlotte NC area"
                      title="Custom walkway installation Charlotte NC"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden h-56 sm:h-72 md:h-[340px] mt-6 md:mt-10">
                    <img
                      src={IMAGES.stripedLawn}
                      alt="Even residential lawn with clean mowing lines in the Charlotte NC area"
                      title="Sod and lawn installation Charlotte NC"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="text-xs md:text-[13px] text-forest/70 border border-forest/15 rounded-full px-3.5 py-2 hover:border-forest/40 hover:text-forest hover:bg-white cursor-pointer whitespace-nowrap transition-colors"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Services by group */}
        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
            {groups.map((group, groupIndex) => {
              const items = services.filter((service) => service.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className={groupIndex === 0 ? '' : 'mt-14 md:mt-20'}>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-[10px] tracking-[0.24em] uppercase text-forest/40">
                      0{groupIndex + 1}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl text-forest">{group}</h2>
                    <span className="flex-1 h-px bg-forest/10" />
                  </div>

                  <div>
                    {items.map((service, index) => (
                      <article
                        key={service.id}
                        id={service.id}
                        className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7 md:py-8 border-b border-forest/10 scroll-mt-28"
                      >
                        <div className="md:col-span-4 flex items-start gap-4">
                          <span className="w-10 h-10 rounded-full bg-cream text-forest flex items-center justify-center shrink-0">
                            <i className={`${service.icon} text-base`} />
                          </span>
                          <div>
                            <h3 className="font-display text-xl md:text-2xl text-forest leading-snug">
                              {service.title}
                            </h3>
                            <p className="text-xs md:text-[13px] text-forest/45 mt-1.5 leading-snug">
                              {String(index + 1).padStart(2, '0')} · {service.group}
                            </p>
                          </div>
                        </div>

                        <div className="md:col-span-6">
                          <p className="text-sm md:text-base text-forest/65 leading-relaxed">
                            {service.detail}
                          </p>
                          <Link
                            to={service.link ?? '/contact'}
                            className="mt-3 inline-flex items-center gap-2 text-[13px] text-forest border-b border-forest/40 pb-1 hover:border-forest cursor-pointer whitespace-nowrap transition-colors"
                          >
                            {service.link ? 'See the service page' : 'Ask about this service'}
                            <i className="ri-arrow-right-up-line" />
                          </Link>
                        </div>

                        <div className="md:col-span-2">
                          {service.image ? (
                            <div className="rounded-lg overflow-hidden h-24 md:h-28 w-full">
                              <img
                                src={service.image}
                                alt={service.imageAlt ?? service.title}
                                title={service.title}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                          ) : (
                            <div className="rounded-lg bg-cream h-24 md:h-28 w-full flex items-center justify-center">
                              <i className={`${service.icon} text-3xl text-forest/25`} />
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section className="bg-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
                  <span className="w-8 h-px bg-forest/30" /> How it works
                </div>
                <h2 className="font-display text-3xl md:text-[2.6rem] leading-[1.08] text-forest mt-5">
                  From the first message
                  <br />
                  <span className="font-italic-serif">to the plan.</span>
                </h2>
                <p className="mt-5 text-sm text-forest/60 leading-relaxed max-w-sm">
                  No long intake, no sales process. Start with the property and what you want it to do
                  differently.
                </p>
              </div>

              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {processSteps.map((step) => (
                  <div key={step.n} className="bg-white rounded-xl p-5 md:p-6 border border-forest/5">
                    <div className="font-display text-4xl text-forest/15 leading-none">{step.n}</div>
                    <h3 className="font-display text-lg md:text-xl text-forest mt-4">{step.title}</h3>
                    <p className="mt-2 text-sm text-forest/60 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <EstimateCta
          eyebrow="Free estimate"
          title="Not sure which service you need?"
          description="Describe the property — bare ground after a build, a thin or patchy lawn, overgrown beds, or a planting plan you want installed — and Mainhills will point you toward the right scope."
        />
      </main>

      <SiteFooter />
    </div>
  );
}