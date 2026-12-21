import { Link } from 'react-router-dom';
import { services, type ServiceItem } from '@/data/site';

const featuredIds = [
  'landscape-design',
  'sod-installation',
  'lawn-seeding',
  'tree-shrub-planting',
  'new-construction',
  'yard-renovations',
];

const secondaryIds = ['walkways', 'patios', 'grading', 'mulch', 'residential-landscaping', 'lawn-care'];

export default function ServicesShowcase() {
  const featured = featuredIds
    .map((id) => services.find((service) => service.id === id))
    .filter((service): service is ServiceItem => Boolean(service));
  const secondary = secondaryIds
    .map((id) => services.find((service) => service.id === id))
    .filter((service): service is ServiceItem => Boolean(service));

  return (
    <section id="services" className="bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> What we do
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              Landscaping services,
              <br />
              <span className="font-italic-serif">start to finish.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm md:text-base text-forest/65 leading-relaxed">
              Design and planting at the center, with the groundwork beneath it and the hardscape and
              care around it — so the whole property reads as one considered landscape.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {featured.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-xl overflow-hidden flex flex-col border border-forest/5"
            >
              <div className="relative h-56 md:h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt ?? service.title}
                  title={`${service.title} in Charlotte and Concord, NC`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-[9px] md:text-[10px] tracking-[0.2em] uppercase bg-cream/90 text-forest px-2.5 py-1 rounded-full">
                  {service.group}
                </span>
                <h3 className="absolute bottom-4 left-4 right-4 font-display text-xl md:text-2xl text-cream leading-snug">
                  {service.title}
                </h3>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col">
                <p className="text-sm text-forest/65 leading-relaxed flex-1">{service.short}</p>
                <Link
                  to={service.link ?? '/contact'}
                  className="mt-5 inline-flex items-center gap-2 text-[13px] text-forest border-b border-forest/40 self-start pb-1 hover:border-forest cursor-pointer whitespace-nowrap transition-colors"
                >
                  Learn more <i className="ri-arrow-right-up-line" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 md:mt-6 bg-white rounded-xl border border-forest/5 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="text-[10px] tracking-[0.24em] uppercase text-forest/45">Also part of the work</div>
              <h3 className="font-display text-xl md:text-2xl text-forest mt-2">
                The layers that make a landscape hold together.
              </h3>
            </div>
            <Link
              to="/services"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-forest text-cream text-sm hover:bg-forest-dark cursor-pointer whitespace-nowrap transition-colors"
            >
              All services <i className="ri-arrow-right-up-line" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {secondary.map((service) => (
              <Link
                key={service.id}
                to={service.link ?? '/contact'}
                className="flex items-start gap-3 rounded-lg border border-forest/10 px-4 py-3.5 hover:border-forest/30 hover:bg-cream/50 cursor-pointer transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-cream text-forest flex items-center justify-center shrink-0">
                  <i className={`${service.icon} text-sm`} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-forest leading-snug">{service.title}</span>
                  <span className="block text-xs text-forest/50 mt-1 leading-snug">{service.short}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}