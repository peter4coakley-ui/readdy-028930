import { IMAGES, reasons, services } from '@/data/site';

export default function WhyMainhills() {
  return (
    <section id="why" className="bg-forest text-cream">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-lime">
              <span className="w-8 h-px bg-lime" /> Why Mainhills
            </div>
            <h2 className="font-display text-3xl md:text-[2.8rem] leading-[1.08] mt-5">
              Planned from the soil up,
              <br />
              <span className="font-italic-serif text-lime">not pieced together.</span>
            </h2>
            <p className="mt-5 text-cream/70 text-sm md:text-base leading-relaxed max-w-md">
              Most landscaping goes wrong underground or in the gaps — compacted clay that never gets
              corrected, a plant chosen for how it looks in a pot, a plan handed off to a crew that never
              saw it. Keeping design, groundwork and planting under one company is the practical
              advantage.
            </p>

            <div className="mt-8 rounded-xl overflow-hidden">
              <img
                src={IMAGES.crew}
                alt="Mainhills landscaping crew working on a residential property in the Charlotte NC area"
                title="Landscaping crew Charlotte NC"
                className="w-full h-56 md:h-64 object-cover object-top"
              />
            </div>
            <p className="mt-3 text-[10px] tracking-[0.2em] uppercase text-cream/45">
              On site, from the Mainhills fieldbook
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-cream/15 rounded-xl overflow-hidden">
              {reasons.map((reason, index) => (
                <article key={reason.title} className="bg-forest p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-cream/10 text-lime flex items-center justify-center">
                      <i className={`${reason.icon} text-lg`} />
                    </span>
                    <span className="text-[10px] tracking-[0.24em] uppercase text-cream/30">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl mt-5 leading-snug">{reason.title}</h3>
                  <p className="mt-3 text-sm text-cream/65 leading-relaxed">{reason.desc}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="rounded-lg border border-cream/15 py-4">
                <div className="font-display text-lg text-lime">Charlotte</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/45 mt-1">Primary area</div>
              </div>
              <div className="rounded-lg border border-cream/15 py-4">
                <div className="font-display text-lg text-lime">Concord</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/45 mt-1">Primary area</div>
              </div>
              <div className="rounded-lg border border-cream/15 py-4">
                <div className="font-display text-lg text-lime">{services.length}</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/45 mt-1">Services</div>
              </div>
              <div className="rounded-lg border border-cream/15 py-4">
                <div className="font-display text-lg text-lime">1</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/45 mt-1">Team</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}