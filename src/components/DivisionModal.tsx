import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { StudioDivision } from '../data/abhisargaData';

interface DivisionModalProps {
  division: StudioDivision | null;
  onClose: () => void;
  onOpenConsultation: (scope: string) => void;
}

export function DivisionModal({
  division,
  onClose,
  onOpenConsultation,
}: DivisionModalProps) {
  useEffect(() => {
    if (!division) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [division, onClose]);

  if (!division) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="division-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#E0E0E0] p-6 text-[#2D2A2A] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2D2A2A]/15 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2D2A2A]/65">
              Abhisarga Group · {division.section}
            </p>
            <h2
              id="division-modal-title"
              className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.02em]"
            >
              {division.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close division info"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2D2A2A]/20 text-[#2D2A2A] transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/70">
          {division.subtitle}
        </p>

        <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#2D2A2A]/85">
          {division.description}
        </p>

        <ul className="mt-6 space-y-2 border-t border-[#2D2A2A]/15 pt-4 text-sm text-[#2D2A2A]/85">
          {division.details.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[#2D2A2A]/50">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex justify-end gap-3 border-t border-[#2D2A2A]/15 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#2D2A2A]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2D2A2A] cursor-pointer hover:bg-[#2D2A2A]/10"
          >
            Close
          </button>
          {division.section !== 'LEGAL' && (
            <button
              type="button"
              onClick={() => {
                const label = division.label;
                onClose();
                onOpenConsultation(label);
              }}
              className="bg-[#2D2A2A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E0E0E0] cursor-pointer hover:bg-[#161515]"
            >
              Connect with Team
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
