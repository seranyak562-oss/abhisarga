import { ArrowUpRight } from 'lucide-react';
import {
  MANAGEMENT_SECTORS,
  MANAGEMENT_SPECIALISATIONS,
} from '../data/abhisargaSiteData';
import { ParallaxFrame } from '../components/site/ScrollMotionPrimitives';

interface ManagementPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

export function ManagementPage({ onNavigate, onOpenInquiry }: ManagementPageProps) {
  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. Property Management Hero */}
      <section className="relative flex min-h-[84vh] flex-col justify-end overflow-hidden bg-[#121211] text-white">
        <img
          src={MANAGEMENT_SECTORS[0].image}
          alt="Abhisarga Property Management — ASC Luxury Hospitality & Commercial Portfolio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75">
            ASC · Specialised Asset Stewardship
          </p>
          <h1
            className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.75rem, 6.4vw, 5.75rem)', lineHeight: 0.94 }}
          >
            Property Management
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            ASC is a premier Property Management Company offering all-encompassing services across
            diverse real estate sectors.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenInquiry('ASC Property Management Consultation')}
              className="border border-white/40 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] hover:bg-[#E0E0E0] cursor-pointer"
            >
              Consult With ASC
            </button>
          </div>
        </div>
      </section>

      {/* 2. Four Core Portfolio Sectors */}
      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2D2A2A]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Managed Portfolio
              </p>
              <h2
                className="mt-2 font-display font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
              >
                Four Institutional Sectors
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/65">
              Hospitality · Retail · Residential · Commercial
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            {MANAGEMENT_SECTORS.map((sector) => (
              <article key={sector.index} className="group">
                <ParallaxFrame
                  src={sector.image}
                  alt={sector.title}
                  aspectClass="aspect-[16/10]"
                  yRange={[-20, 20]}
                  fallbackTitle={sector.title}
                />
                <div className="mt-5 flex items-baseline gap-3 border-b border-[#2D2A2A]/15 pb-2">
                  <span className="font-mono text-xs tabular-nums text-[#2D2A2A]/55">
                    {sector.index}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    {sector.title}
                  </h3>
                </div>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#2D2A2A]/80">
                  {sector.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Eight Specialisations + The ASC Goal */}
      <section className="bg-[#181716] px-6 py-24 text-[#E0E0E0] lg:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
                The ASC Goal
              </p>
              <h2
                className="mt-3 font-display font-extrabold uppercase tracking-[-0.025em] text-white"
                style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)', lineHeight: 1.04 }}
              >
                Elevating Value Through Operational Poise
              </h2>
              <p className="mt-5 font-sans text-base leading-relaxed text-[#E0E0E0]/80">
                Every building commissioned or managed under ASC receives disciplined preventive
                maintenance, bespoke tenant hospitality, and long-horizon capital preservation.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-white/15 pt-6">
              <button
                type="button"
                onClick={() => onOpenInquiry('ASC Specialised Management')}
                className="bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] hover:bg-[#E0E0E0] cursor-pointer"
              >
                Consult With ASC
              </button>
              <a
                href="/construction"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/construction');
                }}
                className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#141414]"
              >
                <span>View Construction Landmarks</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              Eight Core Specialisations
            </p>
            <ul className="mt-6 divide-y divide-white/12 border-y border-white/12">
              {MANAGEMENT_SPECIALISATIONS.map((spec, idx) => (
                <li
                  key={spec}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-white/45">
                      {`0${idx + 1}`}
                    </span>
                    <span className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                      {spec}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
