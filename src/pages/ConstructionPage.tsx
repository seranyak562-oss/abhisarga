import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECT_DOSSIERS } from '../data/abhisargaSiteData';
import { ParallaxFrame } from '../components/site/ScrollMotionPrimitives';

interface ConstructionPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

export function ConstructionPage({ onNavigate, onOpenInquiry }: ConstructionPageProps) {
  const shloka = PROJECT_DOSSIERS.find((p) => p.slug === 'shloka')!;
  const pravah = PROJECT_DOSSIERS.find((p) => p.slug === 'pravah')!;

  const [shlokaSlide, setShlokaSlide] = useState(0);
  const [pravahSlide, setPravahSlide] = useState(0);

  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. Construction Monumental Hero */}
      <section className="relative flex min-h-[76vh] max-h-[775px] flex-col justify-end overflow-hidden bg-[#121211] text-white">
        <img
          src={shloka.heroImage}
          alt="Abhisarga Construction — Evolved Landmarks"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75">
            Abhisarga Division · Evolved Landmarks
          </p>
          <h1
            className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.75rem, 6.8vw, 6.25rem)', lineHeight: 0.94 }}
          >
            Construction
          </h1>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            Evolved Landmarks. Masterpieces in Steel &amp; Concrete.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 border-t border-white/20 pt-6 font-mono text-xs uppercase tracking-[0.16em]">
            <a href="#shloka" className="underline underline-offset-4 hover:text-white/75">
              01 · Shloka (Completed)
            </a>
            <a href="#pravah" className="underline underline-offset-4 hover:text-white/75">
              02 · Pravah (Ongoing)
            </a>
          </div>
        </div>
      </section>

      {/* 2. PROJECT 01: SHLOKA */}
      <section id="shloka" className="scroll-mt-20 border-b border-[#2D2A2A]/15 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2D2A2A]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                Completed &amp; Delivered · {shloka.location}
              </p>
              <h2
                className="mt-2 font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)', lineHeight: 0.96 }}
              >
                {shloka.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/projects/shloka"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/shloka');
                }}
                className="inline-flex items-center gap-2 bg-[#2D2A2A] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#E0E0E0] hover:bg-[#141414]"
              >
                <span>Full Shloka Monograph</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3 Alternating Editorial Chapters */}
          <div className="mt-16 space-y-20">
            {shloka.chapters.map((chapter, idx) => (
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
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#2D2A2A]/15 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/75">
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
                    fallbackTitle={`Shloka · ${chapter.title}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Shloka Visuals Carousel */}
          <div className="mt-20 border-t border-[#2D2A2A]/15 pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                  Interactive Archive
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                  Shloka Visuals
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous Shloka visual"
                  onClick={() =>
                    setShlokaSlide(
                      (prev) => (prev - 1 + shloka.gallery.length) % shloka.gallery.length,
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center border border-[#2D2A2A]/25 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs tabular-nums">
                  {`0${shlokaSlide + 1} / 0${shloka.gallery.length}`}
                </span>
                <button
                  type="button"
                  aria-label="Next Shloka visual"
                  onClick={() =>
                    setShlokaSlide((prev) => (prev + 1) % shloka.gallery.length)
                  }
                  className="flex h-10 w-10 items-center justify-center border border-[#2D2A2A]/25 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 max-w-4xl overflow-hidden bg-[#1D1C1B]">
              <img
                src={shloka.gallery[shlokaSlide].image}
                alt={shloka.gallery[shlokaSlide].caption}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-[#2D2A2A]/70">
              {shloka.gallery[shlokaSlide].caption}
            </p>
          </div>
        </div>
      </section>

      {/* 3. PROJECT 02: PRAVAH */}
      <section id="pravah" className="scroll-mt-20 bg-[#181716] px-6 py-20 text-[#E0E0E0] lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
                {pravah.status} · {pravah.location}
              </p>
              <h2
                className="mt-2 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)', lineHeight: 0.96 }}
              >
                {pravah.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry('Pravah Construction Dossier')}
                className="border border-white/35 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                Inquire Pravah
              </button>
              <a
                href="/projects/pravah"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/pravah');
                }}
                className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] hover:bg-[#E0E0E0]"
              >
                <span>Full Pravah Monograph</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-16 space-y-20">
            {pravah.chapters.map((chapter, idx) => (
              <div
                key={chapter.index}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                    {chapter.index} / {chapter.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                    {chapter.title}
                  </h3>
                  <div className="mt-5 space-y-3">
                    {chapter.paragraphs.map((p, i) => (
                      <p key={i} className="font-sans text-base leading-relaxed text-[#E0E0E0]/80">
                        {p}
                      </p>
                    ))}
                  </div>
                  {chapter.tags && (
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/15 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-white/75">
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
                    fallbackTitle={`Pravah · ${chapter.title}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Pravah Visuals Carousel */}
          <div className="mt-20 border-t border-white/15 pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                  Interactive Archive
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white">
                  Pravah Visuals
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous Pravah visual"
                  onClick={() =>
                    setPravahSlide(
                      (prev) => (prev - 1 + pravah.gallery.length) % pravah.gallery.length,
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center border border-white/25 hover:bg-white hover:text-[#141414] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs tabular-nums">
                  {`0${pravahSlide + 1} / 0${pravah.gallery.length}`}
                </span>
                <button
                  type="button"
                  aria-label="Next Pravah visual"
                  onClick={() =>
                    setPravahSlide((prev) => (prev + 1) % pravah.gallery.length)
                  }
                  className="flex h-10 w-10 items-center justify-center border border-white/25 hover:bg-white hover:text-[#141414] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 max-w-4xl overflow-hidden bg-[#242322]">
              <img
                src={pravah.gallery[pravahSlide].image}
                alt={pravah.gallery[pravahSlide].caption}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-white/70">
              {pravah.gallery[pravahSlide].caption}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
