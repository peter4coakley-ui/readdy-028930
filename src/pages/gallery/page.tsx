import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import EstimateCta from '@/components/feature/EstimateCta';
import { IMAGES, galleryItems } from '@/data/site';

const categories = ['All', 'Walkways', 'Lawn installation', 'Beds', 'Renovations', 'Lawn care', 'Installation', 'Detail'];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((item) => item.category === active)),
    [active],
  );

  const selected = lightbox === null ? null : galleryItems[lightbox];

  return (
    <div className="bg-white text-forest">
      <PageMeta />
      <SiteHeader />

      <main>
        <section className="bg-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <nav className="text-[11px] tracking-[0.18em] uppercase text-forest/45 flex items-center gap-2 flex-wrap mb-8">
              <Link to="/" className="hover:text-forest cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-forest/70">Our work</span>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
                  <span className="w-8 h-px bg-forest/30" /> Project gallery
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-[3.9rem] leading-[1.03] mt-5">
                  The work, <span className="font-italic-serif">as it actually looks.</span>
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-forest/70 text-base leading-relaxed">
                  Lawns, bed lines, walkways and the finishing details — photographed on completed
                  Mainhills properties around Charlotte and Concord, NC.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Before / after */}
        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-14 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
              <div>
                <div className="text-[10px] tracking-[0.24em] uppercase text-forest/45">Before &amp; after</div>
                <h2 className="font-display text-2xl md:text-4xl leading-tight text-forest mt-2">
                  A walkway that finally goes somewhere.
                </h2>
              </div>
              <p className="text-sm text-forest/55 max-w-sm leading-relaxed">
                Same ground, same house. The change is a clean edge, a defined path and a surface that
                reads as finished.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              <figure className="relative rounded-xl overflow-hidden h-[280px] sm:h-[380px] md:h-[460px]">
                <img
                  src={IMAGES.gravelBefore}
                  alt="Gravel walkway area before landscaping work at a residential property near Charlotte NC"
                  title="Walkway project before"
                  className="w-full h-full object-cover object-top"
                />
                <figcaption className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-white/90 text-forest px-3 py-1.5 rounded-full">
                  Before
                </figcaption>
              </figure>
              <figure className="relative rounded-xl overflow-hidden h-[280px] sm:h-[380px] md:h-[460px]">
                <img
                  src={IMAGES.gravelAfter}
                  alt="Finished gravel walkway with a crisp clean edge after a Mainhills project"
                  title="Walkway project after"
                  className="w-full h-full object-cover object-top"
                />
                <figcaption className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-lime text-forest px-3 py-1.5 rounded-full">
                  After
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Gallery grid */}
        <section className="bg-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-14 md:py-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
              <h2 className="font-display text-2xl md:text-4xl text-forest">Completed projects</h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    className={`px-3.5 py-2 rounded-full text-xs md:text-[13px] cursor-pointer whitespace-nowrap border transition-colors ${
                      active === category
                        ? 'bg-forest text-cream border-forest'
                        : 'bg-white text-forest/65 border-forest/10 hover:border-forest/30'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item) => {
                const index = galleryItems.indexOf(item);
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setLightbox(index)}
                    className="group relative rounded-xl overflow-hidden h-[260px] md:h-[300px] text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      title={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-[9px] tracking-[0.22em] uppercase text-lime">{item.category}</div>
                      <div className="font-display text-lg md:text-xl text-cream mt-1">{item.title}</div>
                    </div>
                    <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream/90 text-forest flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="ri-expand-diagonal-line text-sm" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <EstimateCta
          eyebrow="Your property next"
          title="Want results like these on your own yard?"
          description="Tell us what you are picturing — a new lawn, a clearer path, a patio, or a whole-property refresh — and we will work out a practical scope."
        />
      </main>

      <SiteFooter />

      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-forest/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close image"
            className="absolute top-4 right-4 md:top-8 md:right-8 w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream/20 flex items-center justify-center cursor-pointer"
          >
            <i className="ri-close-line text-2xl" />
          </button>
          <div className="max-w-5xl w-full" onClick={(event) => event.stopPropagation()}>
            <img
              src={selected.image}
              alt={selected.alt}
              className="w-full max-h-[72vh] object-contain rounded-lg"
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] tracking-[0.22em] uppercase text-lime">{selected.category}</div>
                <div className="font-display text-xl md:text-2xl text-cream mt-1">{selected.title}</div>
              </div>
              <Link
                to="/contact"
                className="shrink-0 px-5 py-3 rounded-full bg-lime text-forest text-sm font-medium hover:bg-limebright cursor-pointer whitespace-nowrap"
              >
                Request an estimate
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}