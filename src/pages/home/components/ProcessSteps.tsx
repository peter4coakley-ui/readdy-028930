import { Link } from 'react-router-dom';
import { processSteps } from '@/data/site';

export default function ProcessSteps() {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
              <span className="w-8 h-px bg-forest/30" /> How it works
            </div>
            <h2 className="font-display text-3xl md:text-[2.9rem] leading-[1.08] text-forest mt-5">
              Three steps, no runaround.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm md:text-base text-forest/65 leading-relaxed">
              The first conversation is about the property and the result you want. Everything after that
              follows from it.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {processSteps.map((step) => (
            <article
              key={step.n}
              className="relative rounded-xl bg-cream border border-forest/5 p-6 md:p-8 flex flex-col"
            >
              <div className="font-display text-5xl md:text-6xl text-forest/15 leading-none">{step.n}</div>
              <h3 className="font-display text-xl md:text-2xl text-forest mt-5">{step.title}</h3>
              <p className="mt-3 text-sm text-forest/65 leading-relaxed flex-1">{step.desc}</p>
              {step.n === '03' ? (
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-forest border-b border-forest self-start pb-1 hover:text-forest/60 cursor-pointer whitespace-nowrap transition-colors"
                >
                  Start your estimate <i className="ri-arrow-right-up-line" />
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}