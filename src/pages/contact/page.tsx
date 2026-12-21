import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import EstimateForm from '@/components/feature/EstimateForm';
import { BUSINESS, IMAGES } from '@/data/site';

const include = [
  'The service or project you have in mind',
  'The property address or neighborhood',
  'A rough square footage, if you know it',
  'Any timing that matters — an event, a listing, a season',
];

export default function Contact() {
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
              <span className="text-forest/70">Contact</span>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
                  <span className="w-8 h-px bg-forest/30" /> Free estimate
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-[3.9rem] leading-[1.03] mt-5">
                  Tell us about <span className="font-italic-serif">the project.</span>
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-forest/70 text-base leading-relaxed">
                  Share the property and what you want to change. Mainhills will follow up to talk
                  through the scope and a practical next step — no obligation, no pressure.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
              <div className="lg:col-span-7">
                <EstimateForm idPrefix="contact-estimate" />
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="rounded-2xl bg-forest text-cream p-6 md:p-8">
                  <div className="text-[10px] tracking-[0.22em] uppercase text-cream/50">Talk to a person</div>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-2 block font-display text-3xl md:text-4xl text-cream hover:text-lime cursor-pointer"
                  >
                    {BUSINESS.phone}
                  </a>
                  <p className="mt-3 text-sm text-cream/65 leading-relaxed">
                    Call or text to talk it through. Texting is often the fastest way to send a photo or
                    a property address.
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-lime text-forest text-sm font-medium hover:bg-limebright cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <i className="ri-phone-line" /> Call now
                    </a>
                    <a
                      href={BUSINESS.smsHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-cream/30 text-cream text-sm hover:bg-cream/10 cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <i className="ri-message-3-line" /> Send a text
                    </a>
                  </div>
                  <a
                    href={BUSINESS.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-lime cursor-pointer"
                  >
                    <i className="ri-instagram-line" /> {BUSINESS.instagramHandle}
                  </a>
                </div>

                <div className="rounded-2xl bg-cream border border-forest/5 p-6 md:p-7">
                  <div className="text-[10px] tracking-[0.22em] uppercase text-forest/45">Service area</div>
                  <h2 className="font-display text-2xl text-forest mt-2">Charlotte &amp; Concord, NC</h2>
                  <p className="mt-2 text-sm text-forest/60 leading-relaxed">
                    Residential landscaping across Charlotte, Concord and the surrounding greater
                    Charlotte area. Send the address and we will confirm coverage.
                  </p>
                  <div className="mt-4 rounded-lg overflow-hidden border border-forest/10 h-48">
                    <iframe
                      title="Mainhills Landscaping service area map"
                      src="https://www.google.com/maps?q=Charlotte,%20NC&output=embed"
                      className="w-full h-full border-0"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
              <div className="md:col-span-4">
                <h2 className="font-display text-xl md:text-2xl text-forest">What to include</h2>
                <p className="mt-2 text-sm text-forest/55 leading-relaxed">
                  A short description is enough to start. These details help us come back with something
                  useful.
                </p>
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {include.map((item) => (
                  <div key={item} className="flex gap-3 rounded-lg border border-forest/10 px-4 py-3.5">
                    <i className="ri-check-line text-forest mt-0.5 shrink-0" />
                    <span className="text-sm text-forest/70 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
              <div className="md:col-span-6">
                <div className="rounded-xl overflow-hidden h-[240px] md:h-[320px]">
                  <img
                    src={IMAGES.edgeWork}
                    alt="Clean landscape edge and finished lawn detail at a residential property in the Charlotte NC area"
                    title="Landscape detail work Charlotte NC"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="md:col-span-6">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-forest/55">
                  <span className="w-8 h-px bg-forest/30" /> Before you send
                </div>
                <h2 className="font-display text-2xl md:text-[2.4rem] leading-[1.1] text-forest mt-4">
                  One conversation is usually enough
                  <br />
                  <span className="font-italic-serif">to know what the project needs.</span>
                </h2>
                <p className="mt-4 text-sm md:text-base text-forest/65 leading-relaxed">
                  You do not need a full plan or a finished idea. Tell us what is not working and where
                  the property is, and we will help shape the scope from there — from a single walkway to
                  a complete outdoor renovation.
                </p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-forest border-b border-forest pb-1 hover:text-forest/60 cursor-pointer whitespace-nowrap transition-colors"
                >
                  See all landscaping services <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}