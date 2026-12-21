import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS, IMAGES } from '@/data/site';

const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Landscaping', to: '/landscape-transformations' },
  { label: 'Our Work', to: '/gallery' },
  { label: 'Why Mainhills', to: '/#why' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="bg-forest text-cream/85 text-[11px] md:text-xs">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-1 tracking-[0.08em]">
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-lime inline-block" />
            Residential landscaping in Charlotte &amp; Concord, NC
          </p>
          <a href={BUSINESS.smsHref} className="hover:text-lime cursor-pointer whitespace-nowrap">
            Free estimates · Call or text {BUSINESS.phone}
          </a>
        </div>
      </div>

      <header className="bg-white/95 backdrop-blur border-b border-forest/10 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-2 md:py-2.5 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Mainhills Landscaping LLC — home" className="flex items-center cursor-pointer shrink-0">
            <img
              src={IMAGES.logo}
              alt="Mainhills Landscaping LLC logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          <nav className="hidden xl:flex items-center gap-7 text-[13px] text-forest/80">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-forest cursor-pointer whitespace-nowrap transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-5 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="text-sm text-forest hover:text-forest/70 cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line mr-1.5" />
              {BUSINESS.phone}
            </a>
            <Link
              to="/contact"
              className="px-5 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap inline-flex items-center gap-2 transition-colors"
            >
              Request a Free Estimate <i className="ri-arrow-right-line" />
            </Link>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <Link
              to="/contact"
              className="px-3.5 py-2.5 rounded-full bg-forest text-cream text-[12px] font-medium cursor-pointer whitespace-nowrap"
            >
              Free Estimate
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="w-10 h-10 flex items-center justify-center text-forest cursor-pointer"
            >
              <i className={`ri-${open ? 'close' : 'menu'}-line text-2xl`} />
            </button>
          </div>
        </div>

        {open && (
          <div className="xl:hidden border-t border-forest/10 bg-white px-4 pb-6">
            <nav className="flex flex-col pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="py-3.5 border-b border-forest/10 text-[15px] text-forest flex items-center justify-between cursor-pointer"
                >
                  {link.label}
                  <i className="ri-arrow-right-s-line text-forest/40" />
                </Link>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="w-full py-3.5 rounded-full border border-forest/25 text-forest text-sm text-center cursor-pointer"
              >
                <i className="ri-phone-line mr-2" />
                Call {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.smsHref}
                className="w-full py-3.5 rounded-full bg-lime text-forest text-sm font-medium text-center cursor-pointer"
              >
                <i className="ri-message-3-line mr-2" />
                Text for a free estimate
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}