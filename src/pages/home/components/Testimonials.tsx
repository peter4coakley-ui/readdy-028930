import { testimonials } from '@/data/site';

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Homeowner feedback
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              What customers say
              <br />
              <span className="font-italic-serif">after the work is done.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm md:text-base text-forest/65 leading-relaxed">
              The same themes come up again and again: showing up when scheduled, answering messages,
              and finishing the details properly.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {testimonials.slice(0, 3).map((review) => (
            <figure
              key={review.name}
              className="rounded-xl bg-cream border border-forest/5 p-6 md:p-7 flex flex-col"
            >
              <i className="ri-double-quotes-l text-3xl text-forest/20" />
              <blockquote className="mt-4 text-sm md:text-base text-forest/75 leading-relaxed flex-1">
                {review.quote}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-forest/10">
                <div className="font-display text-lg text-forest">{review.name}</div>
                <div className="text-[10px] tracking-[0.18em] uppercase text-forest/50 mt-1">
                  {review.town}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {testimonials.slice(3).map((review) => (
            <figure
              key={review.name}
              className="rounded-xl border border-forest/10 p-6 md:p-7 flex gap-4 items-start"
            >
              <i className="ri-double-quotes-l text-2xl text-forest/20 shrink-0 mt-1" />
              <div>
                <blockquote className="text-sm text-forest/75 leading-relaxed">{review.quote}</blockquote>
                <figcaption className="mt-4 text-[10px] tracking-[0.18em] uppercase text-forest/50">
                  {review.name} · {review.town}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}