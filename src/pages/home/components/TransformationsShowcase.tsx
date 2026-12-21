import { Link } from 'react-router-dom';
import { IMAGES } from '@/data/site';

const points = [
  'A new lawn that comes in even — sod, or seed given the right prep',
  'Trees and shrubs placed for shade, screening and long-term scale',
  'Beds shaped with fresh soil, planting and clean edges',
  'Whole-property work planned and installed as one project',
];

export default function TransformationsShowcase() {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <figure className="relative rounded-xl overflow-hidden h-[240px] sm:h-[320px] md:h-[440px]">
                <img
                  src={IMAGES.gravelBefore}
                  alt="Gravel area before landscaping work at a residential property near Charlotte NC"
                  title="Landscape project before"
                  className="w-full h-full object-cover object-top"
                />
                <figcaption className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-white/90 text-forest px-3 py-1.5 rounded-full">
                  Before
                </figcaption>
              </figure>
              <figure className="relative rounded-xl overflow-hidden h-[240px] sm:h-[320px] md:h-[440px]">
                <img
                  src={IMAGES.gravelAfter}
                  alt="Finished gravel walkway with a cleaned edge after a Mainhills landscaping project"
                  title="Landscape project after"
                  className="w-full h-full object-cover object-top"
                />
                <figcaption className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-lime text-forest px-3 py-1.5 rounded-full">
                  After
                </figcaption>
              </figure>
            </div>
            <p className="mt-4 text-xs text-forest/45 leading-relaxed">
              A walkway project from the Mainhills fieldbook — same ground, a purpose it did not have
              before.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Landscape installations
            </div>
            <h2 className="font-display text-3xl md:text-[2.7rem] leading-[1.08] text-forest mt-5">
              The change is usually
              <br />
              <span className="font-italic-serif">a landscape that finally fits.</span>
            </h2>
            <p className="mt-5 text-sm md:text-base text-forest/65 leading-relaxed">
              Most homeowners are not chasing a showpiece. They want the yard to feel resolved — a lawn
              that looks even, planting that gives the house some presence, a path that goes somewhere
              obvious, a bed line that holds.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-forest/75 leading-relaxed">
                  <i className="ri-check-line text-forest mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/landscape-transformations"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest text-cream text-sm hover:bg-forest-dark cursor-pointer whitespace-nowrap transition-colors"
            >
              Explore landscape work <i className="ri-arrow-right-up-line" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}