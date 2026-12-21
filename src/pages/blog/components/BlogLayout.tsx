import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

const LOGO =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-cream text-forest min-h-screen flex flex-col">
      {/* Utility strip */}
      <div className="bg-forest text-cream/90 text-xs">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between tracking-wide gap-1">
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-lime inline-block" /> Serving Charlotte & Concord, NC
          </p>
          <a href="sms:+19808997626" className="hover:text-lime cursor-pointer">Text us at 980-899-7626</a>
        </div>
      </div>

      {/* Header */}
      <header className="bg-forest text-cream sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <span className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-lime/15 text-lime flex items-center justify-center">
              <i className="ri-leaf-line text-xl" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-base md:text-lg">Mainhills</div>
              <div className="text-[10px] tracking-[0.2em] uppercase opacity-70 hidden sm:block">Landscaping LLC</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-8 text-sm">
            <Link to="/services" className="hover:text-lime cursor-pointer whitespace-nowrap">Services</Link>
            <Link to="/landscape-transformations" className="hover:text-lime cursor-pointer whitespace-nowrap">Landscaping</Link>
            <Link to="/gallery" className="hover:text-lime cursor-pointer whitespace-nowrap">Our work</Link>
            <Link to="/blog" className="hover:text-lime cursor-pointer whitespace-nowrap">Blog</Link>
            <Link to="/faq" className="hover:text-lime cursor-pointer whitespace-nowrap">FAQ</Link>
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+19808997626" className="text-sm hover:text-lime cursor-pointer whitespace-nowrap"><i className="ri-phone-line mr-1" />980-899-7626</a>
            <Link to="/contact" className="px-4 py-2 rounded-full bg-lime text-forest text-sm font-medium hover:bg-limebright cursor-pointer whitespace-nowrap">Free estimate</Link>
          </div>
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line text-xl`} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-cream/20 px-4 pb-6">
            <nav className="flex flex-col gap-4 pt-4 text-sm">
              <Link to="/services" className="hover:text-lime cursor-pointer" onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link to="/landscape-transformations" className="hover:text-lime cursor-pointer" onClick={() => setMobileMenuOpen(false)}>Landscaping</Link>
              <Link to="/gallery" className="hover:text-lime cursor-pointer" onClick={() => setMobileMenuOpen(false)}>Our work</Link>
              <Link to="/blog" className="hover:text-lime cursor-pointer" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              <Link to="/faq" className="hover:text-lime cursor-pointer" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              <a href="tel:+19808997626" className="hover:text-lime cursor-pointer"><i className="ri-phone-line mr-1" />980-899-7626</a>
              <Link to="/contact" className="px-4 py-2 rounded-full bg-lime text-forest text-sm font-medium text-center cursor-pointer" onClick={() => setMobileMenuOpen(false)}>Free estimate</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-forest-dark text-cream/80 py-10 md:py-14">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={LOGO} alt="Mainhills Landscaping LLC" className="w-10 h-10 md:w-12 md:h-12 rounded-md object-cover" />
              <div className="font-display text-base md:text-lg text-cream">Mainhills Landscaping LLC</div>
            </div>
            <p className="mt-4 text-sm max-w-sm">Landscape design, sod and planting for Charlotte and Concord homes.</p>
          </div>
          <div className="md:col-span-3">
            <div className="text-[11px] tracking-[0.2em] uppercase text-cream/50 mb-4">Reach Mainhills</div>
            <a href="tel:+19808997626" className="block font-display text-2xl text-cream cursor-pointer">980-899-7626</a>
            <a href="sms:+19808997626" className="text-sm hover:text-lime cursor-pointer">Send a text</a>
          </div>
          <div className="md:col-span-4">
            <div className="text-[11px] tracking-[0.2em] uppercase text-cream/50 mb-4">Explore</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/services" className="hover:text-lime cursor-pointer">All services</Link>
              <Link to="/landscape-transformations" className="hover:text-lime cursor-pointer">Landscaping</Link>
              <Link to="/gallery" className="hover:text-lime cursor-pointer">Our work</Link>
              <Link to="/lawn-care" className="hover:text-lime cursor-pointer">Lawn care</Link>
              <Link to="/mulch-installation" className="hover:text-lime cursor-pointer">Mulch &amp; bed refresh</Link>
              <Link to="/blog" className="hover:text-lime cursor-pointer">Blog</Link>
              <Link to="/faq" className="hover:text-lime cursor-pointer">FAQ</Link>
              <Link to="/contact" className="hover:text-lime cursor-pointer">Contact &amp; estimates</Link>
              <a href="https://www.instagram.com/mainhillslandscapingllc" target="_blank" rel="noreferrer" className="hover:text-lime cursor-pointer">Instagram</a>
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-8 md:mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-cream/50 gap-2">
          <p>© 2026 Mainhills Landscaping LLC</p>
          <p>Charlotte & Concord, North Carolina</p>
          <p className="tracking-widest uppercase">Authentic project photography</p>
        </div>
      </footer>
    </div>
  );
}