import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_DIVISIONS, STUDIO_LOCATIONS, type StudioDivision } from '../data/abhisargaData';
import { formatStudioTime } from '../utils/studioLogic';

interface LocationsAndFooterProps {
  onSelectDivision: (division: StudioDivision) => void;
  onOpenConsultation: () => void;
  onNavigate?: (path: string) => void;
}

export function LocationsAndFooter({
  onSelectDivision,
  onOpenConsultation,
}: LocationsAndFooterProps) {
  const [selectedCity, setSelectedCity] = useState<string>(STUDIO_LOCATIONS[0].city);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const sectionDivisions = STUDIO_DIVISIONS.filter((d) => d.section === 'SECTIONS');
  const expertiseDivisions = STUDIO_DIVISIONS.filter((d) => d.section === 'EXPERTISE');
  const legalDivisions = STUDIO_DIVISIONS.filter((d) => d.section === 'LEGAL');

  return (
    <>
      {/* YoDezeen Stacked Studio Cities & Live Clocks */}
      <section
        id="locations"
        className="scroll-mt-20 border-t border-[#2D2A2A]/15 bg-[#E0E0E0] py-20 text-[#2D2A2A] lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col items-center space-y-4">
            {STUDIO_LOCATIONS.map((loc) => {
              const isExpanded = selectedCity === loc.city;
              const localTime = formatStudioTime(now, loc.timeZone);
              return (
                <div key={loc.city} className="w-full max-w-4xl text-center">
                  <div className="inline-flex flex-wrap items-start justify-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCity(loc.city)}
                      aria-expanded={isExpanded}
                      className={`font-display font-extrabold uppercase tracking-[-0.04em] transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D2A2A] ${
                        isExpanded ? 'text-[#2D2A2A]' : 'text-[#2D2A2A]/85 hover:opacity-65'
                      }`}
                      style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.25rem)', lineHeight: 0.94 }}
                    >
                      {loc.city}
                    </button>

                    <div className="flex flex-col items-start pt-1 text-left">
                      <span className="font-mono text-xs tabular-nums text-[#2D2A2A]/85">
                        {localTime}
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2D2A2A]/60">
                        {loc.role}
                      </span>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mx-auto mt-3 max-w-xl border-y border-[#2D2A2A]/15 py-4 text-center">
                          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/65">
                            {loc.country} · {loc.coordinates}
                          </p>
                          <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#2D2A2A]/90">
                            {loc.address}
                          </p>
                          {loc.phone && (
                            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#2D2A2A]">
                              <a
                                href={`mailto:${loc.phone}`}
                                className="underline underline-offset-4 hover:opacity-70"
                              >
                                {loc.phone}
                              </a>
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Architectural Footer */}
      <footer className="border-t border-[#2D2A2A]/15 bg-[#E0E0E0] py-14 text-[#2D2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Venture */}
            <div className="md:col-span-5">
              <h2 className="font-display text-xl font-bold uppercase tracking-[0.22em] text-[#2D2A2A]">
                ABHISARGA
              </h2>
              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#2D2A2A]/80">
                Ultra-premium developments, bespoke architecture, and evolved design solutions across global capitals.
              </p>
              <div className="mt-5 space-y-1 font-mono text-xs text-[#2D2A2A]/70">
                <p className="uppercase tracking-[0.16em]">An Ojas Venture</p>
                <p>One Horizon Center, Golf Course Road, DLF Phase 5, Sector 43, Gurugram, Haryana 122002, India</p>
                <p className="pt-1">
                  <a
                    href="mailto:contact@abhisarga.com"
                    className="font-medium text-[#2D2A2A] underline underline-offset-4 hover:opacity-70"
                  >
                    contact@abhisarga.com
                  </a>
                </p>
              </div>
            </div>

            {/* Sections */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                Sections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                {sectionDivisions.map((div) => (
                  <li key={div.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDivision(div)}
                      className="text-left transition-opacity hover:opacity-65 cursor-pointer"
                    >
                      {div.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                Expertise
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                {expertiseDivisions.map((div) => (
                  <li key={div.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDivision(div)}
                      className="text-left transition-opacity hover:opacity-65 cursor-pointer"
                    >
                      {div.label}
                    </button>
                  </li>
                ))}
                <li>
                  <a href="#top" className="transition-opacity hover:opacity-65">
                    Design
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect & Legal */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                Connect &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="text-left underline underline-offset-4 transition-opacity hover:opacity-65 cursor-pointer"
                  >
                    Schedule a Consultation
                  </button>
                </li>
                {legalDivisions.map((div) => (
                  <li key={div.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDivision(div)}
                      className="text-left transition-opacity hover:opacity-65 cursor-pointer"
                    >
                      {div.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2D2A2A]/15 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/65 sm:flex-row sm:items-center">
            <span>© 2024 ABHISARGA GROUP. BEYOND BENCHMARKS.</span>
            <span>Instagram · LinkedIn · Gurugram</span>
          </div>
        </div>
      </footer>
    </>
  );
}
