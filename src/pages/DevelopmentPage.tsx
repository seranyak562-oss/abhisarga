import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECT_DOSSIERS } from '../data/abhisargaSiteData';
import { validateInquirySubmission } from '../utils/siteRouter';
import { ParallaxFrame } from '../components/site/ScrollMotionPrimitives';

interface DevelopmentPageProps {
  onNavigate: (path: string) => void;
}

export function DevelopmentPage({ onNavigate }: DevelopmentPageProps) {
  const theHub = PROJECT_DOSSIERS.find((p) => p.slug === 'the-hub')!;
  const [slideIdx, setSlideIdx] = useState(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateInquirySubmission({
      name,
      email,
      interest: 'Commercial Spaces — The Hub',
    });
    if (!res.valid) {
      setErrors(res.errors);
      setSubmittedRef(null);
      return;
    }
    setErrors({});
    setSubmittedRef(`HUB-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. Development Monumental Hero */}
      <section className="relative flex min-h-[76vh] max-h-[775px] flex-col justify-end overflow-hidden bg-[#121211] text-white">
        <img
          src={theHub.heroImage}
          alt={theHub.heroAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75">
            Development · Innovative Spaces
          </p>
          <h1
            className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.75rem, 6.8vw, 6.25rem)', lineHeight: 0.94 }}
          >
            Development
          </h1>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            Shaping Future Skylines. Re-Inventing Luxurious Spaces.
          </p>
        </div>
      </section>

      {/* 2. Featured Development: THE HUB */}
      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2D2A2A]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                {theHub.status} · {theHub.location}
              </p>
              <h2
                className="mt-2 font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', lineHeight: 0.95 }}
              >
                THE HUB
              </h2>
            </div>

            <a
              href="/projects/the-hub"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects/the-hub');
              }}
              className="inline-flex items-center gap-2 bg-[#2D2A2A] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#E0E0E0] hover:bg-[#141414]"
            >
              <span>View Full Hub Monograph</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-16 space-y-20">
            {theHub.chapters.map((chapter, idx) => (
              <div
                key={chapter.index}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                    {chapter.index} / {chapter.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-[#2D2A2A]">
                    {chapter.title}
                  </h3>
                  <div className="mt-5 space-y-3">
                    {chapter.paragraphs.map((p, i) => (
                      <p key={i} className="font-sans text-base leading-relaxed text-[#2D2A2A]/80">
                        {p}
                      </p>
                    ))}
                  </div>
                  {chapter.tags && (
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#2D2A2A]/15 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/75">
                      {chapter.tags.map((t, ti) => (
                        <span key={t}>
                          {ti > 0 ? '· ' : ''}
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <ParallaxFrame
                    src={chapter.image}
                    alt={chapter.alt}
                    aspectClass="aspect-[4/3]"
                    yRange={[-14, 14]}
                    fallbackTitle={chapter.title}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Connectivity & Premium Specs */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#2D2A2A]/15 pt-14 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Connectivity
              </p>
              <ul className="mt-4 divide-y divide-[#2D2A2A]/12 border-y border-[#2D2A2A]/12">
                {theHub.connectivity?.map((item, i) => (
                  <li key={item} className="flex items-center justify-between py-4">
                    <span className="font-display text-xl font-bold uppercase">{item}</span>
                    <span className="font-mono text-xs text-[#2D2A2A]/55">{`0${i + 1}`}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Premium Specs
              </p>
              <ul className="mt-4 divide-y divide-[#2D2A2A]/12 border-y border-[#2D2A2A]/12">
                {theHub.specs?.map((item, i) => (
                  <li key={item} className="flex items-center justify-between py-4">
                    <span className="font-display text-xl font-bold uppercase">{item}</span>
                    <span className="font-mono text-xs text-[#2D2A2A]/55">{`0${i + 1}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Gallery: The Hub Perspective */}
      <section className="bg-[#181716] px-6 py-24 text-white lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                Gallery
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                The Hub Perspective
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous perspective"
                onClick={() =>
                  setSlideIdx((p) => (p - 1 + theHub.gallery.length) % theHub.gallery.length)
                }
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs tabular-nums text-white/75">
                {`0${slideIdx + 1} / 0${theHub.gallery.length}`}
              </span>
              <button
                type="button"
                aria-label="Next perspective"
                onClick={() => setSlideIdx((p) => (p + 1) % theHub.gallery.length)}
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 max-w-5xl overflow-hidden bg-[#222120]">
            <img
              src={theHub.gallery[slideIdx].image}
              alt={theHub.gallery[slideIdx].caption}
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <p className="mt-3 font-mono text-xs text-white/70">
            {theHub.gallery[slideIdx].caption}
          </p>
        </div>
      </section>

      {/* 4. Register Interest Form */}
      <section className="bg-[#EAEAE8] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
              Interested?
            </p>
            <h2
              className="mt-3 font-display font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)' }}
            >
              Register Your Interest
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#2D2A2A]/75">
              Register your interest for our premium properties at The Hub, Madhapur.
            </p>
          </div>

          <div className="lg:col-span-7 border border-[#2D2A2A]/15 bg-[#E0E0E0] p-8">
            {submittedRef ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#2D2A2A]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                    Interest Registered · {submittedRef}
                  </span>
                </div>
                <p className="font-sans text-sm text-[#2D2A2A]/80">
                  Our Development leasing &amp; investment desk will contact {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setName('');
                    setEmail('');
                  }}
                  className="border border-[#2D2A2A] px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  New Registration
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dev-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/70"
                  >
                    Name
                  </label>
                  <input
                    id="dev-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-2 w-full border border-[#2D2A2A]/25 bg-[#F4F4F2] px-4 py-3 font-sans text-sm focus:border-[#2D2A2A] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="dev-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/70"
                  >
                    Email
                  </label>
                  <input
                    id="dev-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="mt-2 w-full border border-[#2D2A2A]/25 bg-[#F4F4F2] px-4 py-3 font-sans text-sm focus:border-[#2D2A2A] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="bg-[#2D2A2A] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E0E0E0] hover:bg-[#141414] cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
