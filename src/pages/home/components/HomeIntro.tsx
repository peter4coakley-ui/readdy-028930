import { Link } from 'react-router-dom';

const pillars = [
  { n: '01', title: 'Design + installation', desc: 'One team from the first idea to the planted, finished landscape.' },
  { n: '02', title: 'Lawns, trees & beds', desc: 'Sod, seed, trees, shrubs and beds planned as one property.' },
  { n: '03', title: 'New builds & older yards', desc: 'Bare ground after construction, or a yard being reworked.' },
];

export default function HomeIntro() {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Landscape design &amp; installation
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              A landscaping company,
              <br />
              <span className="font-italic-serif">not just a mowing crew.</span>
            </h2>
          </div>

          <div className="md:col-span-7 md:pt-3">
            <p className="text-lg md:text-2xl text-forest/85 leading-relaxed max-w-2xl">
              Mainhills designs and installs landscapes — new lawns in sod or seed, trees and shrubs
              planted to fit the property, reworked beds, walkways and patios — for homes across
              Charlotte and Concord.
            </p>
            <p className="mt-5 text-sm md:text-base text-forest/65 leading-relaxed max-w-2xl">
              Most projects start one of two ways. A newly built house with bare, graded ground and no
              planting at all. Or a yard that has been lived in for years: thin grass, overgrown shrubs,
              bed lines that have blurred into the lawn. Both get planned from the ground up — soil and
              grade first, then lawn, then planting — instead of sold as a package.
            </p>
            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-2 text-sm text-forest border-b border-forest pb-1 hover:text-forest/60 cursor-pointer whitespace-nowrap transition-colors"
            >
              Explore every service <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-px bg-forest/10 rounded-xl overflow-hidden">
          {pillars.map((pillar) => (
            <div key={pillar.n} className="bg-white px-6 md:px-8 py-7 md:py-9">
              <div className="text-[10px] tracking-[0.24em] uppercase text-forest/40">{pillar.n}</div>
              <h3 className="font-display text-xl md:text-2xl text-forest mt-3">{pillar.title}</h3>
              <p className="mt-2 text-sm text-forest/60 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}