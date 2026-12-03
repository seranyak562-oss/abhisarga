import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Plus, X } from 'lucide-react';
import { SITE_NAV_LINKS } from '../../data/abhisargaSiteData';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
  lightHeroBg?: boolean;
}

const FULL_INDEX_ITEMS = [
  {
    index: '01',
    label: 'Home',
    path: '/',
    tagline: 'Built on Excellence · Overview',
    image: 'https://images.pexels.com/photos/12582115/pexels-photo-12582115.jpeg',
  },
  {
    index: '02',
    label: 'Portfolio',
    path: '/projects',
    tagline: 'Shloka · Pravah · The Hub · Marquee · Bodhi',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg',
  },
  ...SITE_NAV_LINKS.map((item, i) => ({
    index: `0${i + 3}`,
    label: item.label,
    path: item.path,
    tagline: item.shortDesc,
    image: item.previewImage,
  })),
];

export function SiteHeader({
  currentPath,
  onNavigate,
  onOpenInquiry,
  lightHeroBg = false,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(FULL_INDEX_ITEMS[0].image);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const useSolidLightBar = scrolled || lightHeroBg;

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ease-arch ${
          menuOpen
            ? 'bg-[#121211] text-white border-b border-white/10'
            : useSolidLightBar
              ? 'bg-[#E0E0E0]/95 text-[#2D2A2A] border-b border-[#2D2A2A]/12 backdrop-blur-md'
              : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-3.5 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-6 lg:px-8 xl:px-12">
          {/* Left Navigation Cluster */}
          <nav
            aria-label="Primary Divisions"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[11px] font-medium uppercase tracking-[0.14em] xl:tracking-[0.16em]"
          >
            {[
              { label: 'Projects', path: '/projects' },
              { label: 'Construction', path: '/construction' },
              { label: 'Development', path: '/development' },
            ].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-70 ${
                    active ? 'underline underline-offset-4' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Center / Mobile-Left Wordmark */}
          <div className="flex items-center justify-start lg:justify-center lg:px-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="font-display text-base font-extrabold uppercase tracking-[0.24em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:text-lg"
            >
              ABHISARGA
            </a>
          </div>

          {/* Right Cluster + Fullscreen Index Trigger */}
          <div className="flex items-center justify-end gap-3 lg:gap-4 xl:gap-5">
            <nav
              aria-label="Design and Architecture"
              className="hidden lg:flex items-center gap-4 xl:gap-6 text-[11px] font-medium uppercase tracking-[0.14em] xl:tracking-[0.16em]"
            >
              {[
                { label: 'Architecture', path: '/architecture' },
                { label: 'Design', path: '/design' },
              ].map((item) => {
                const active = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-70 ${
                      active ? 'underline underline-offset-4' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => onOpenInquiry('General Inquiry')}
              className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 xl:px-4 ${
                useSolidLightBar && !menuOpen
                  ? 'bg-[#2D2A2A] text-[#E0E0E0] hover:bg-[#141414]'
                  : 'border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141414]'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close full navigation index' : 'Open full navigation index'}
              className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                useSolidLightBar && !menuOpen
                  ? 'border-[#2D2A2A]/25 text-[#2D2A2A] hover:bg-[#2D2A2A] hover:text-[#E0E0E0]'
                  : 'border-white/35 text-white hover:bg-white hover:text-[#141414]'
              }`}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* YoDezeen Fullscreen Architectural Navigation Index Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-nav"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site Directory"
            className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#121211] pt-24 pb-10 text-white"
          >
            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-12">
              {/* Left Index List */}
              <nav aria-label="Full Site Navigation" className="lg:col-span-7 flex flex-col justify-center">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {FULL_INDEX_ITEMS.map((item, idx) => {
                    const isCurrent = currentPath === item.path;
                    return (
                      <motion.li
                        key={item.path}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + idx * 0.035,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <a
                          href={item.path}
                          onMouseEnter={() => setHoveredPreview(item.image)}
                          onFocus={() => setHoveredPreview(item.image)}
                          onClick={(e) => handleLinkClick(e, item.path)}
                          className={`group flex items-center justify-between gap-4 py-3.5 sm:py-4 transition-colors ${
                            isCurrent ? 'text-white' : 'text-white/75 hover:text-white'
                          }`}
                        >
                          <div className="flex items-baseline gap-4 min-w-0">
                            <span className="font-mono text-xs tabular-nums text-white/45">
                              {item.index}
                            </span>
                            <span className="font-display text-xl font-bold uppercase tracking-[-0.02em] whitespace-nowrap sm:text-3xl">
                              {item.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="hidden md:inline font-sans text-xs text-white/50 group-hover:text-white/80 transition-colors">
                              {item.tagline}
                            </span>
                            <ArrowUpRight
                              className="h-5 w-5 text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                              aria-hidden="true"
                            />
                          </div>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Right Live Image Preview Pane */}
              <div className="hidden lg:flex lg:col-span-5 flex-col justify-center">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1D1C1B]">
                  <motion.img
                    key={hoveredPreview}
                    src={hoveredPreview}
                    alt="Selected Abhisarga division preview"
                    referrerPolicy="no-referrer"
                    initial={{ scale: 1.07, opacity: 0.65 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/20 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                    <span>Abhisarga Group</span>
                    <span>An Ojas Venture</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legal & Contact Bar */}
            <div className="mx-auto mt-8 flex w-full max-w-[1440px] flex-col gap-4 border-t border-white/12 px-6 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 sm:flex-row sm:items-center sm:justify-between lg:px-12">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="/privacy"
                  onClick={(e) => handleLinkClick(e, '/privacy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy
                </a>
                <a
                  href="/terms"
                  onClick={(e) => handleLinkClick(e, '/terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInquiry('Private Consultation');
                  }}
                  className="underline underline-offset-4 text-white hover:opacity-75 cursor-pointer"
                >
                  Schedule Inquiry
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <span>Gurugram · Hyderabad · London · Dubai</span>
                <a href="mailto:contact@abhisarga.com" className="text-white hover:opacity-75">
                  contact@abhisarga.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
