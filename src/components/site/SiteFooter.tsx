import { ArrowUpRight } from 'lucide-react';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
  showTalkBand?: boolean;
}

export function SiteFooter({
  onNavigate,
  onOpenInquiry,
  showTalkBand = true,
}: SiteFooterProps) {
  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#121211] text-[#E0E0E0]">
      {showTalkBand && (
        <div className="border-t border-white/10 px-6 py-24 lg:px-12 lg:py-32">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-10 lg:flex-row">
            <span
              className="hidden lg:block font-display font-extrabold uppercase tracking-[-0.04em] text-white/10 select-none"
              style={{ fontSize: 'clamp(4.5rem, 10vw, 10rem)', lineHeight: 0.9 }}
              aria-hidden="true"
            >
              LET&apos;S
            </span>

            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
                Start A Conversation
              </p>
              <h2
                className="mt-3 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
              >
                About Your Project
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Project Consultation')}
                  className="inline-flex items-center gap-3 border border-white/30 bg-white px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] transition-colors duration-150 hover:bg-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>Send Request</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <span
              className="hidden lg:block font-display font-extrabold uppercase tracking-[-0.04em] text-white/10 select-none"
              style={{ fontSize: 'clamp(4.5rem, 10vw, 10rem)', lineHeight: 0.9 }}
              aria-hidden="true"
            >
              TALK
            </span>
          </div>
        </div>
      )}

      {/* Main Editorial Directory */}
      <div className="border-t border-white/12 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Address */}
            <div className="md:col-span-5">
              <a
                href="/"
                onClick={(e) => nav(e, '/')}
                className="font-display text-xl font-extrabold uppercase tracking-[0.24em] text-white hover:opacity-75 transition-opacity"
              >
                ABHISARGA
              </a>
              <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-[#E0E0E0]/75">
                Ultra-premium developments, bespoke architecture, and evolved design solutions
                across global capitals.
              </p>

              <div className="mt-6 space-y-1.5 font-mono text-xs text-[#E0E0E0]/65">
                <p className="uppercase tracking-[0.18em] text-[#E0E0E0]/85">CONNECT · An Ojas Venture</p>
                <p>
                  One Horizon Center, Golf Course Road, DLF Phase 5, Sector 43, Gurugram, Haryana
                  122002, India
                </p>
                <p className="pt-1">
                  <a
                    href="mailto:contact@abhisarga.com"
                    className="text-white underline underline-offset-4 hover:opacity-75"
                  >
                    contact@abhisarga.com
                  </a>
                </p>
              </div>
            </div>

            {/* SECTIONS */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                Sections
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm">
                {[
                  { label: 'Construction', path: '/construction' },
                  { label: 'Development', path: '/development' },
                  { label: 'Marquee', path: '/marquee' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => nav(e, link.path)}
                      className="text-[#E0E0E0]/85 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* EXPERTISE */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                Expertise
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm">
                {[
                  { label: 'Architecture', path: '/architecture' },
                  { label: 'Design', path: '/design' },
                  { label: 'Mgmt', path: '/management' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => nav(e, link.path)}
                      className="text-[#E0E0E0]/85 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* LEGAL & PORTFOLIO */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                Legal &amp; Directory
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm">
                <li>
                  <a
                    href="/projects"
                    onClick={(e) => nav(e, '/projects')}
                    className="text-[#E0E0E0]/85 hover:text-white transition-colors"
                  >
                    All Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    onClick={(e) => nav(e, '/privacy')}
                    className="text-[#E0E0E0]/85 hover:text-white transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => nav(e, '/terms')}
                    className="text-[#E0E0E0]/85 hover:text-white transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50 sm:flex-row sm:items-center">
            <span>© 2024 ABHISARGA GROUP. BEYOND BENCHMARKS.</span>
            <span>Instagram · LinkedIn · Gurugram · Hyderabad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
