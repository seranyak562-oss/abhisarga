import { ArrowLeft } from 'lucide-react';
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '../data/abhisargaSiteData';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="min-h-screen bg-[#E0E0E0] pt-28 pb-24 text-[#2D2A2A]">
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/70 hover:text-[#2D2A2A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return Home</span>
        </a>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
          Abhisarga Group · An Ojas Venture
        </p>
        <h1
          className="mt-3 font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)', lineHeight: 0.98 }}
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#2D2A2A]/60">
          Effective Governance · Gurugram &amp; Hyderabad
        </p>

        <div className="mt-12 divide-y divide-[#2D2A2A]/15 border-y border-[#2D2A2A]/15">
          {sections.map((sec) => (
            <section key={sec.number} className="py-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-[#2D2A2A]/50">
                    {sec.number}
                  </span>
                  <h2 className="mt-1 font-display text-lg font-bold uppercase tracking-tight">
                    {sec.title}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <p className="font-sans text-base leading-relaxed text-[#2D2A2A]/85">
                    {sec.body}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
