import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECT_DOSSIERS } from '../data/abhisargaSiteData';
import { ParallaxFrame } from '../components/site/ScrollMotionPrimitives';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

export function ProjectDetailPage({
  slug,
  onNavigate,
  onOpenInquiry,
}: ProjectDetailPageProps) {
  const project =
    PROJECT_DOSSIERS.find((p) => p.slug === slug) ?? PROJECT_DOSSIERS[0];
  const nextProject =
    PROJECT_DOSSIERS.find((p) => p.slug === project.nextSlug) ?? PROJECT_DOSSIERS[0];

  const [galleryIndex, setGalleryIndex] = useState(0);
  const currentSlide = project.gallery[galleryIndex % project.gallery.length];

  const divisionRouteMap: Record<string, string> = {
    Construction: '/construction',
    Development: '/development',
    'Marquee Properties': '/marquee',
    'Architecture & Design': '/architecture',
  };
  const parentRoute = divisionRouteMap[project.division] ?? '/projects';
  const isConstructionSketch = project.division === 'Construction';

  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. Architectural Hero (Complete uncropped plate for Construction sketches) */}
      {isConstructionSketch ? (
        <section className="bg-[#121211] text-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 pb-10 pt-28 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
              <a
                href={parentRoute}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(parentRoute);
                }}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to {project.division}</span>
              </a>
              <span>{project.status}</span>
            </div>

            <h1
              className="mt-6 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
              style={{ fontSize: 'clamp(2.15rem, 6.5vw, 5.75rem)', lineHeight: 0.94 }}
            >
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="w-full border-y border-[#2D2A2A]/10 bg-[#F4F4F2] px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[1440px]"
            >
              <img
                src={project.heroImage}
                alt={project.heroAlt}
                referrerPolicy="no-referrer"
                className="block h-auto w-full object-contain"
              />
            </motion.div>
          </div>
        </section>
      ) : (
        <section className="relative flex min-h-[78vh] max-h-[775px] flex-col justify-end overflow-hidden bg-[#121211] text-white">
          <img
            src={project.heroImage}
            alt={project.heroAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/55" />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-28 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
              <a
                href={parentRoute}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(parentRoute);
                }}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to {project.division}</span>
              </a>
              <span>{project.status}</span>
            </div>

            <h1
              className="mt-6 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6.5rem)', lineHeight: 0.94 }}
            >
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
              {project.summary}
            </p>
          </div>
        </section>
      )}

      {/* 2. YoDezeen Architectural Info Strip */}
      <section className="border-b border-[#2D2A2A]/15 bg-[#E0E0E0] px-6 py-12 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/55">
              Typology
            </p>
            <p className="mt-2 font-sans text-sm font-medium text-[#2D2A2A]">{project.typology}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/55">
              Location &amp; Coordinates
            </p>
            <p className="mt-2 font-sans text-sm font-medium text-[#2D2A2A]">{project.location}</p>
            <p className="mt-0.5 font-mono text-xs text-[#2D2A2A]/65">{project.coordinates}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/55">
              Status
            </p>
            <p className="mt-2 font-sans text-sm font-medium text-[#2D2A2A]">{project.status}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/55">
              Signature Focus
            </p>
            <p className="mt-2 font-sans text-sm font-medium text-[#2D2A2A]">{project.tagline}</p>
          </div>
        </div>
      </section>

      {/* 3. Alternating Asymmetrical Editorial Chapters (01 / 02 / 03) */}
      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px] space-y-24 lg:space-y-32">
          {project.chapters.map((chapter, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={chapter.index}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                    {chapter.index} / {chapter.kicker}
                  </p>
                  <h2
                    className="mt-4 font-display font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A]"
                    style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)', lineHeight: 1.05 }}
                  >
                    {chapter.title}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {chapter.paragraphs.map((p, i) => (
                      <p key={i} className="font-sans text-base leading-relaxed text-[#2D2A2A]/80">
                        {p}
                      </p>
                    ))}
                  </div>
                  {chapter.tags && (
                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#2D2A2A]/15 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/75">
                      {chapter.tags.map((tag, i) => (
                        <span key={tag}>
                          {i > 0 ? '· ' : ''}
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className={isConstructionSketch ? 'border border-[#2D2A2A]/10 bg-[#F4F4F2] p-4 sm:p-6' : ''}>
                    <ParallaxFrame
                      src={chapter.image}
                      alt={chapter.alt}
                      preserveAspect={isConstructionSketch}
                      aspectClass="aspect-[4/3]"
                      yRange={[-14, 14]}
                      zoomRange={[1.04, 1.0]}
                      fallbackTitle={chapter.title}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connectivity & Premium Specs Band when present (e.g., The Hub) */}
      {(project.connectivity || project.specs) && (
        <section className="border-y border-[#2D2A2A]/15 bg-[#EAEAE8] px-6 py-16 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-2">
            {project.connectivity && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                  Connectivity
                </p>
                <ul className="mt-4 divide-y divide-[#2D2A2A]/12 border-y border-[#2D2A2A]/12">
                  {project.connectivity.map((item) => (
                    <li key={item} className="py-3.5 font-display text-lg font-bold uppercase">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.specs && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
                  Premium Specs
                </p>
                <ul className="mt-4 divide-y divide-[#2D2A2A]/12 border-y border-[#2D2A2A]/12">
                  {project.specs.map((item) => (
                    <li key={item} className="py-3.5 font-display text-lg font-bold uppercase">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Interactive Visual Perspective Gallery */}
      <section className="bg-[#181716] px-6 py-24 text-white lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                Visual Perspectives
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                {project.title} Gallery
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous perspective"
                onClick={() =>
                  setGalleryIndex(
                    (prev) => (prev - 1 + project.gallery.length) % project.gallery.length,
                  )
                }
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs tabular-nums text-white/75">
                {`0${(galleryIndex % project.gallery.length) + 1} / 0${project.gallery.length}`}
              </span>
              <button
                type="button"
                aria-label="Next perspective"
                onClick={() => setGalleryIndex((prev) => (prev + 1) % project.gallery.length)}
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className={`mt-8 max-w-4xl ${
              isConstructionSketch
                ? 'border border-white/15 bg-[#F4F4F2] p-4 sm:p-8'
                : 'overflow-hidden bg-[#222120]'
            }`}
          >
            {isConstructionSketch ? (
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-auto w-full object-contain"
                />
              </AnimatePresence>
            ) : (
              <img
                src={currentSlide.image}
                alt={currentSlide.caption}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-white/75">
            <span>{currentSlide.caption}</span>
            <button
              type="button"
              onClick={() => onOpenInquiry(`${project.title} Dossier Request`)}
              className="underline underline-offset-4 text-white hover:opacity-75 cursor-pointer"
            >
              Request Full Project Dossier
            </button>
          </div>
        </div>
      </section>

      {/* 5. YoDezeen Next Project Teaser Band */}
      <section className="border-t border-[#2D2A2A]/15 bg-[#E0E0E0] px-6 py-20 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/55">
              Next Project
            </p>
            <h3
              className="mt-2 font-display font-extrabold uppercase tracking-[-0.02em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
            >
              {nextProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/65">
              {nextProject.location}
            </p>
          </div>

          <a
            href={`/projects/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              setGalleryIndex(0);
              onNavigate(`/projects/${nextProject.slug}`);
            }}
            className="inline-flex items-center gap-3 bg-[#2D2A2A] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E0E0E0] transition-colors hover:bg-[#141414]"
          >
            <span>Explore {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
