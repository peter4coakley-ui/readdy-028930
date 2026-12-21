import { Link } from 'react-router-dom';
import { galleryItems } from '@/data/site';

const [heroShot, ...rest] = galleryItems;

export default function WorkPreview() {
  return (
    <section id="work" className="bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Our work
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              Real properties.
              <br />
              <span className="font-italic-serif">Real details.</span>
            </h2>
          </div>
          <p className="text-sm text-forest/60 max-w-sm leading-relaxed">
            Every image on this site comes from a Mainhills project or the company&apos;s public profile.
            No stock scenes, no simulated results.
          </p>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Link
            to="/gallery"
            className="group relative lg:col-span-7 rounded-xl overflow-hidden h-[300px] sm:h-[380px] lg:h-[520px] cursor-pointer block"
          >
            <img
              src={heroShot.image}
              alt={heroShot.alt}
              title={heroShot.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="text-[10px] tracking-[0.22em] uppercase text-lime">{heroShot.category}</div>
              <div className="font-display text-2xl md:text-3xl text-cream mt-1">{heroShot.title}</div>
            </div>
          </Link>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {rest.slice(0, 4).map((item) => (
              <Link
                key={item.title}
                to="/gallery"
                className="group relative rounded-xl overflow-hidden h-[145px] sm:h-[180px] lg:h-[252px] cursor-pointer block"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  title={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-forest/10 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-[9px] tracking-[0.2em] uppercase text-cream/70">{item.category}</div>
                  <div className="text-sm md:text-base font-display text-cream leading-snug mt-0.5">
                    {item.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-forest/25 text-forest text-sm hover:bg-forest hover:text-cream cursor-pointer whitespace-nowrap transition-colors"
          >
            View the full project gallery <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}