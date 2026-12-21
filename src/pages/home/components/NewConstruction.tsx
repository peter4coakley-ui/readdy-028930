import { Link } from 'react-router-dom';
import { IMAGES } from '@/data/site';

const points = [
  'Soil and grade corrected after the build',
  'Sod or seed for a lawn that reads established',
  'Foundation beds shaped and planted to soften the house',
  'Trees and shrubs placed for shade, screening and long-term scale',
];

export default function NewConstruction() {
  return (
    <section className="bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden h-[300px] sm:h-[400px] lg:h-[520px]">
              <img
                src={IMAGES.overview}
                alt="Landscaped front yard with lawn and planting beds at a newly built residential home in the Charlotte NC area"
                title="New construction landscaping Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> New construction
            </div>
            <h2 className="font-display text-3xl md:text-[2.7rem] leading-[1.08] text-forest mt-5">
              A new house comes with
              <br />
              <span className="font-italic-serif">bare ground, not a landscape.</span>
            </h2>
            <p className="mt-5 text-sm md:text-base text-forest/65 leading-relaxed">
              New builds are usually graded, compacted and stripped of topsoil, with no beds, no trees
              and no lawn. That is the point where landscaping should start — before the yard settles
              into something you have to undo later.
            </p>
            <p className="mt-4 text-sm md:text-base text-forest/65 leading-relaxed">
              Mainhills installs that first landscape for new homes: grade and soil corrected, a lawn of
              sod or seed, foundation beds shaped, and trees and shrubs planted to suit the house as it
              matures as well as on the day they go in.
            </p>

            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-forest/75 leading-relaxed">
                  <i className="ri-check-line text-forest mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-forest/45 leading-relaxed max-w-md">
              Working from a builder handoff or a home you have just moved into — the scope is worked
              out from what the site already has.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
              >
                Plan a new-build landscape <i className="ri-arrow-right-up-line" />
              </Link>
              <Link
                to="/services"
                className="px-6 py-3.5 rounded-full border border-forest/25 text-forest text-sm hover:bg-white cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors"
              >
                See the services <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}