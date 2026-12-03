import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { validateConsultationForm, type ConsultationInput } from '../utils/studioLogic';

interface ConsultationModalProps {
  open: boolean;
  initialScope?: string;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Interiors',
  'Architecture',
  'Lifestyle',
  'Lighting',
  'Art & Curation',
  'Furniture & Furnishings',
  'Turnkey Residence',
  'Monograph & Private Inquiry',
];

export function ConsultationModal({
  open,
  initialScope = 'Interiors',
  onClose,
}: ConsultationModalProps) {
  const [form, setForm] = useState<ConsultationInput>({
    name: '',
    email: '',
    scope: initialScope,
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, scope: initialScope || 'Interiors' }));
  }, [initialScope]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      scope: 'Interiors',
      location: '',
      message: '',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-[#E0E0E0] p-6 text-[#2D2A2A] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2D2A2A]/15 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2D2A2A]/65">
              Abhisarga Studio · Gurugram
            </p>
            <h2
              id="consultation-modal-title"
              className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] sm:text-3xl"
            >
              Begin a Conversation
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close consultation modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2D2A2A]/20 text-[#2D2A2A] transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#2D2A2A] text-[#E0E0E0]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[-0.02em]">
              Inquiry Received
            </h3>
            <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-[#2D2A2A]/80">
              Thank you, {form.name}. Our Gurugram design desk has logged your inquiry for{' '}
              <span className="font-semibold text-[#2D2A2A]">{form.scope}</span> and will respond via{' '}
              <span className="font-medium text-[#2D2A2A]">{form.email}</span> within 24 hours.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-8 bg-[#2D2A2A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#E0E0E0] transition-colors hover:bg-[#161515] cursor-pointer"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                >
                  Full Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Mehta"
                  className="mt-1.5 w-full border border-[#2D2A2A]/25 bg-[#EBEBE9] px-3.5 py-2.5 text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-[#9B1C1C]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="consult-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                >
                  Email Address *
                </label>
                <input
                  id="consult-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full border border-[#2D2A2A]/25 bg-[#EBEBE9] px-3.5 py-2.5 text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-[#9B1C1C]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-scope"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                >
                  Design Scope *
                </label>
                <select
                  id="consult-scope"
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  className="mt-1.5 w-full border border-[#2D2A2A]/25 bg-[#EBEBE9] px-3.5 py-2.5 text-sm text-[#2D2A2A] focus:border-[#2D2A2A] focus:outline-none"
                >
                  {SCOPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.scope && (
                  <p className="mt-1 text-xs font-medium text-[#9B1C1C]" role="alert">
                    {errors.scope}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="consult-location"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                >
                  Project City
                </label>
                <input
                  id="consult-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Gurugram / New Delhi / Mumbai"
                  className="mt-1.5 w-full border border-[#2D2A2A]/25 bg-[#EBEBE9] px-3.5 py-2.5 text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="consult-message"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
              >
                Project Brief *
              </label>
              <textarea
                id="consult-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share approximate area, timeline, and architectural vision..."
                className="mt-1.5 w-full border border-[#2D2A2A]/25 bg-[#EBEBE9] px-3.5 py-2.5 text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-[#9B1C1C]" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2D2A2A]/15 pt-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/65">
                Direct: contact@abhisarga.com
              </span>
              <button
                type="submit"
                className="bg-[#2D2A2A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E0E0E0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#151414] cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
