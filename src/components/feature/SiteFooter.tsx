import { Link } from 'react-router-dom';
import { BUSINESS, IMAGES } from '@/data/site';

const serviceLinks = [
  { label: 'Landscape design & installation', to: '/landscape-transformations' },
  { label: 'Sod installation & seeding', to: '/landscape-transformations' },
  { label: 'Tree & shrub planting', to: '/landscape-transformations' },
  { label: 'New construction landscaping', to: '/landscape-transformations' },
  { label: 'Walkways & patios', to: '/landscape-transformations' },
  { label: 'Mulch & bed refresh', to: '/mulch-installation' },
  { label: 'Lawn care & mowing', to: '/lawn-care' },
];

const companyLinks = [
  { label: 'All services', to: '/services' },
  { label: 'Our work', to: '/gallery' },
  { label: 'Why Mainhills', to: '/#why' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact & free estimate', to: '/contact' },
];

export default function SiteFooter() {
  return (
    <>
      <footer className="bg-forest text-cream/75">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-14 md:pt-20 pb-10 md:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={IMAGES.logo}
                  alt="Mainhills Landscaping LLC"
                  className="w-12 h-12 rounded-full object-cover ring-1 ring-cream/20"
                />
                <div>
                  <div className="font-display text-xl text-cream">Mainhills Landscaping LLC</div>
                  <div className="text-[10px] tracking-[0.22em] uppercase text-cream/50 mt-1">
                    Landscape design, sod &amp; planting
                  </div>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed max-w-sm text-cream/70">
                Landscape design, sod, seeding and planting for homes in Charlotte and Concord, North
                Carolina — with the groundwork, hardscape and ongoing care around it.
              </p>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-cream/80 hover:text-lime cursor-pointer"
              >
                <i className="ri-instagram-line text-lg" /> {BUSINESS.instagramHandle}
              </a>
            </div>

            <div className="md:col-span-3">
              <div className="text-[10px] tracking-[0.24em] uppercase text-cream/45 mb-4">Services</div>
              <ul className="flex flex-col gap-2.5 text-sm">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-lime cursor-pointer transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="text-[10px] tracking-[0.24em] uppercase text-cream/45 mb-4">Company</div>
              <ul className="flex flex-col gap-2.5 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-lime cursor-pointer transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="text-[10px] tracking-[0.24em] uppercase text-cream/45 mb-4">Get in touch</div>
              <a
                href={BUSINESS.phoneHref}
                className="block font-display text-2xl text-cream hover:text-lime cursor-pointer"
              >
                {BUSINESS.phone}
              </a>
              <a href={BUSINESS.smsHref} className="mt-2 inline-block text-sm hover:text-lime cursor-pointer">
                Send a text
              </a>
              <p className="mt-4 text-sm text-cream/60 leading-relaxed">
                Serving Charlotte, Concord and the surrounding greater Charlotte area.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-lime text-forest text-sm font-medium hover:bg-limebright cursor-pointer whitespace-nowrap"
              >
                Free estimate <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-cream/45">
            <p>© 2026 Mainhills Landscaping LLC</p>
            <p>Charlotte &amp; Concord, North Carolina</p>
            <p className="tracking-[0.18em] uppercase">Landscaping, sod &amp; planting</p>
          </div>
        </div>
      </footer>

      {/* Mobile call / text / estimate bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-forest border-t border-cream/15 grid grid-cols-3 text-cream">
        <a href={BUSINESS.phoneHref} className="py-3 flex flex-col items-center gap-0.5 cursor-pointer">
          <i className="ri-phone-line text-lg" />
          <span className="text-[10px] tracking-wide">Call</span>
        </a>
        <a
          href={BUSINESS.smsHref}
          className="py-3 flex flex-col items-center gap-0.5 border-x border-cream/15 cursor-pointer"
        >
          <i className="ri-message-3-line text-lg" />
          <span className="text-[10px] tracking-wide">Text</span>
        </a>
        <Link to="/contact" className="py-3 flex flex-col items-center gap-0.5 bg-lime text-forest cursor-pointer">
          <i className="ri-file-text-line text-lg" />
          <span className="text-[10px] tracking-wide font-medium">Free estimate</span>
        </Link>
      </div>
      <div className="md:hidden h-[58px]" aria-hidden="true" />
    </>
  );
}