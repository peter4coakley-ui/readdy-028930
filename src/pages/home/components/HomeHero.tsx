import { Link } from 'react-router-dom';
import { BUSINESS, IMAGES } from '@/data/site';

export default function HomeHero() {
  return (
    <section className="relative bg-forest text-cream overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.stripedLawn}
          alt="Even, lush residential lawn with clean mowing lines at a Charlotte NC property"
          title="Landscaping and sod installation in Charlotte NC"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/80 to-forest/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-forest/20" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 w-full pt-14 md:pt-24 pb-12 md:pb-16 min-h-[620px] md:h-[min(100vh,780px)] flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-[10px] md:text-[11px] tracking-[0.26em] uppercase text-lime">
            <span className="w-8 h-px bg-lime" />
            Landscape design, sod &amp; planting · Charlotte &amp; Concord, NC
          </div>

          <h1 className="font-display text-[2.6rem] leading-[1.02] sm:text-5xl lg:text-[4.6rem] mt-5 md:mt-7">
            Transforming outdoor spaces into{' '}
            <span className="font-italic-serif text-lime">something beautiful.</span>
          </h1>

          <p className="mt-6 md:mt-8 text-cream/80 text-base md:text-xl leading-relaxed max-w-xl">
            Full-service landscaping for residential properties across the Charlotte area — landscape
            design, sod installation, seeding, tree and shrub planting, beds, walkways and patios,
            including complete landscapes for new construction.
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
            <Link
              to="/contact"
              className="px-7 py-4 rounded-full bg-lime text-forest font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
            >
              Request a Free Estimate <i className="ri-arrow-right-up-line" />
            </Link>
            <Link
              to="/gallery"
              className="px-7 py-4 rounded-full border border-cream/40 text-cream hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
            >
              See the work <i className="ri-arrow-right-line" />
            </Link>
          </div>

          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs md:text-sm text-cream/65">
            <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 hover:text-lime cursor-pointer">
              <i className="ri-phone-line text-lime" /> {BUSINESS.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <i className="ri-shield-check-line text-lime" /> Free, no-pressure estimates
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-home-4-line text-lime" /> Residential projects
            </span>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/15 bg-forest/40 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-cream/60">
          <span>Landscape design</span>
          <span>Sod &amp; seeding</span>
          <span>Trees &amp; shrubs</span>
          <span className="hidden sm:inline">New construction</span>
          <span>Walkways &amp; patios</span>
          <span className="hidden md:inline">Beds &amp; mulch</span>
        </div>
      </div>
    </section>
  );
}