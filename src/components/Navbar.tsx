import { useEffect, useState } from 'react';
import { Menu, Plus, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onNavigate?: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Global', href: '#global' },
  { label: 'Studio', href: '#locations' },
];

export function Navbar({ onOpenConsultation, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ease-arch ${
        scrolled
          ? 'bg-[#E0E0E0]/95 text-[#2D2A2A] border-b border-[#2D2A2A]/12 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/55 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={onNavigate ? '/' : '#top'}
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
          className="font-display text-base font-bold tracking-[0.22em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          ABHISARGA
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-70 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-[#2D2A2A] text-[#E0E0E0] hover:bg-[#161515] focus-visible:outline-[#2D2A2A]'
                : 'bg-white/15 text-white border border-white/30 backdrop-blur-sm hover:bg-white hover:text-[#2D2A2A] focus-visible:outline-white'
            }`}
          >
            <span>Let&apos;s Talk</span>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-current"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#2D2A2A]/15 bg-[#E0E0E0] px-6 py-5 text-[#2D2A2A] md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 font-display text-lg font-semibold uppercase tracking-[0.06em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
