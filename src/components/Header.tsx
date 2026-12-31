import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled ? 'glass-nav' : 'bg-[#141B3D]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Inline SVG logo mark + single-line brand wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-extrabold tracking-tight text-white transition-colors hover:text-[#8BD450] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141B3D]"
        >
          <BrandLogo size={34} />
          <span>{BRAND.faName}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-sm font-medium text-[#D0D8EB] transition-colors hover:border-[#8BD450] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#8BD450] px-4 py-2 text-sm font-bold text-[#0E132B] transition-all duration-150 hover:bg-[#9BE064] hover:shadow-[0_0_24px_-4px_rgba(139,212,80,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141B3D] md:inline-flex"
          >
            سفارش در اینستاگرام
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-[#8BD450]/50 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#0F1533]/96 backdrop-blur-xl md:hidden"
        >
          <nav
            aria-label="منوی موبایل"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#E2E8F5] transition-colors hover:bg-white/[0.07] hover:text-[#8BD450] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[48px] items-center justify-center rounded-lg bg-[#8BD450] px-5 text-sm font-bold text-[#0E132B] transition-colors hover:bg-[#9BE064] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
            >
              سفارش در اینستاگرام
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
