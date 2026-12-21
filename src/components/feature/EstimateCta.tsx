import { Link } from 'react-router-dom';
import { BUSINESS, IMAGES } from '@/data/site';

interface EstimateCtaProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export default function EstimateCta({
  eyebrow = 'Start the conversation',
  title = 'Tell us what the space should become.',
  description = 'Share the project and the property location, and Mainhills will come back with a practical next step. Free estimates for homes in Charlotte and Concord, NC.',
}: EstimateCtaProps) {
  return (
    <section className="relative bg-forest text-cream overflow-hidden">
      <img
        src={IMAGES.stripedLawn}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/60" />
      <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 py-14 md:py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-lime">
            <span className="w-8 h-px bg-lime" /> {eyebrow}
          </div>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.05] mt-5">{title}</h2>
          <p className="mt-5 text-cream/75 text-base md:text-lg leading-relaxed max-w-xl">{description}</p>
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
            <Link
              to="/contact"
              className="px-6 py-4 rounded-full bg-lime text-forest font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
            >
              Request a Free Estimate <i className="ri-arrow-right-up-line" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="px-6 py-4 rounded-full border border-cream/35 hover:bg-cream/10 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
            >
              <i className="ri-phone-line" /> {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}