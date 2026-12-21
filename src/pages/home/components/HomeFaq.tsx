import { Link } from 'react-router-dom';
import { homeFaqs } from '@/data/site';

export default function HomeFaq() {
  return (
    <section className="bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> Questions
            </div>
            <h2 className="font-display text-3xl md:text-[2.6rem] leading-[1.08] text-forest mt-5">
              Before you
              <br />
              <span className="font-italic-serif">reach out.</span>
            </h2>
            <p className="mt-5 text-sm text-forest/60 leading-relaxed max-w-xs">
              Still unsure whether your project fits? Ask directly — a short description is usually
              enough to know.
            </p>
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm text-forest border-b border-forest pb-1 hover:text-forest/60 cursor-pointer whitespace-nowrap transition-colors"
            >
              Read the full FAQ <i className="ri-arrow-right-line" />
            </Link>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-forest/10 border-y border-forest/10">
              {homeFaqs.map((faq, index) => (
                <details key={faq.q} className="group py-5 md:py-6" open={index === 0}>
                  <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                    <h3 className="font-display text-lg md:text-xl text-forest leading-snug">{faq.q}</h3>
                    <span className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center shrink-0 mt-0.5 group-open:bg-forest group-open:text-cream transition-colors">
                      <i className="ri-add-line text-sm group-open:hidden" />
                      <i className="ri-subtract-line text-sm hidden group-open:inline" />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-forest/65 leading-relaxed max-w-2xl pr-10">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}