import { Link } from 'react-router-dom';
import EstimateForm from '@/components/feature/EstimateForm';
import { BUSINESS, IMAGES } from '@/data/site';

export default function HomeEstimate() {
  return (
    <section id="contact" className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Free estimate
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              Start with the space
              <br />
              <span className="font-italic-serif">you want to change.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm md:text-base text-forest/65 leading-relaxed">
              Tell us the project and where the property is. Mainhills will follow up about the scope and
              a practical next step. There is no obligation and no pressure.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden h-[260px] md:h-[300px]">
              <img
                src={IMAGES.overview}
                alt="Completed residential landscaping with tidy beds, lawn and clean edges in the Charlotte NC area"
                title="Landscaping project Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="text-[10px] tracking-[0.22em] uppercase text-lime">Mainhills Landscaping LLC</div>
                <div className="font-display text-2xl text-cream mt-1">Charlotte &amp; Concord, NC</div>
              </div>
            </div>

            <div className="rounded-2xl bg-cream border border-forest/5 p-6 md:p-7">
              <div className="text-[10px] tracking-[0.22em] uppercase text-forest/45">Prefer to talk it through?</div>
              <a
                href={BUSINESS.phoneHref}
                className="mt-2 block font-display text-2xl md:text-3xl text-forest hover:text-forest/70 cursor-pointer"
              >
                {BUSINESS.phone}
              </a>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS.smsHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-forest/20 text-sm text-forest hover:bg-white cursor-pointer whitespace-nowrap transition-colors"
                >
                  <i className="ri-message-3-line" /> Send a text
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-forest/20 text-sm text-forest hover:bg-white cursor-pointer whitespace-nowrap transition-colors"
                >
                  <i className="ri-map-pin-line" /> Contact &amp; area
                </Link>
              </div>
              <p className="mt-4 text-xs text-forest/50 leading-relaxed">
                Serving residential properties in Charlotte, Concord and the surrounding greater
                Charlotte area.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EstimateForm idPrefix="home-estimate" />
          </div>
        </div>
      </div>
    </section>
  );
}