import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { GALLERY_PROJECTS, type GalleryProject } from '../data/abhisargaData';
import { cycleGalleryIndex, filterGalleryByCategory } from '../utils/studioLogic';
import { EditorialImage } from './EditorialImage';

interface DesignGallerySectionProps {
  onSelectProject: (project: GalleryProject) => void;
}

const CATEGORIES = ['All', 'Residence', 'Architecture', 'Interior', 'Decor'];

export function DesignGallerySection({ onSelectProject }: DesignGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const stageTrackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const visibleProjects = filterGalleryByCategory(GALLERY_PROJECTS, activeCategory);
  const safeIndex = activeIndex < visibleProjects.length ? activeIndex : 0;
  const activeProject = visibleProjects[safeIndex] ?? GALLERY_PROJECTS[0];

  // YoDezeen-style sticky scroll progression through all projects when viewing All
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (activeCategory !== 'All' || visibleProjects.length <= 1) return;
    const nextIdx = Math.min(
      visibleProjects.length - 1,
      Math.max(0, Math.floor(latest * visibleProjects.length)),
    );
    setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
  });

  // Scroll-scrubbed continuous zoom, vertical, and lateral image motion across the sticky track
  const plateImageScale = useTransform(
    smoothScroll,
    [0, 0.25, 0.5, 0.75, 1],
    [1.12, 1.04, 1.12, 1.04, 1.12],
  );
  const plateImageY = useTransform(smoothScroll, [0, 0.5, 1], ['-3.5%', '0.5%', '-3.5%']);
  const plateImageX = useTransform(smoothScroll, [0, 0.5, 1], ['-1.2%', '1.2%', '-0.8%']);

  const scrollToProjectBand = (idx: number, total: number) => {
    if (!stageTrackRef.current || activeCategory !== 'All' || total <= 1) return;
    const rect = stageTrackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = stageTrackRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetFraction = (idx + 0.15) / total;
    window.scrollTo({
      top: trackTop + scrollable * Math.min(0.95, targetFraction),
      behavior: 'smooth',
    });
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const handleStep = (direction: 'prev' | 'next') => {
    const nextIdx = cycleGalleryIndex(safeIndex, direction, visibleProjects.length);
    setActiveIndex(nextIdx);
    scrollToProjectBand(nextIdx, visibleProjects.length);
  };

  const handleCardSelect = (project: GalleryProject) => {
    const idx = visibleProjects.findIndex((p) => p.id === project.id);
    if (idx >= 0) {
      setActiveIndex(idx);
      scrollToProjectBand(idx, visibleProjects.length);
    } else {
      setActiveCategory('All');
      const allIdx = GALLERY_PROJECTS.findIndex((p) => p.id === project.id);
      setActiveIndex(allIdx >= 0 ? allIdx : 0);
    }
  };

  const isMultiScroll = activeCategory === 'All' && visibleProjects.length > 1;

  return (
    <section id="gallery" className="scroll-mt-20 bg-[#E0E0E0] pb-24 text-[#2D2A2A] lg:pb-32">
      {/* Gallery Header + Controls */}
      <div className="mx-auto max-w-[1440px] px-6 pb-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-t border-[#2D2A2A]/15 pt-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2D2A2A]/65">
              Portfolio · Scroll to Advance
            </p>
            <h2
              className="mt-2 font-display font-bold uppercase tracking-[-0.03em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)', lineHeight: 1 }}
            >
              Design Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter design gallery by category"
              className="flex flex-wrap items-center gap-1 border border-[#2D2A2A]/15 bg-[#D7D7D5] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A] ${
                      isActive
                        ? 'bg-[#2D2A2A] text-[#E0E0E0]'
                        : 'text-[#2D2A2A]/75 hover:text-[#2D2A2A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Controls + Tabular Index */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tabular-nums tracking-[0.16em] text-[#2D2A2A]/70">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Previous gallery project"
                onClick={() => handleStep('prev')}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#2D2A2A]/25 text-[#2D2A2A] transition-colors duration-150 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next gallery project"
                onClick={() => handleStep('next')}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#2D2A2A]/25 text-[#2D2A2A] transition-colors duration-150 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* YoDezeen Signature Sticky Full-Bleed Scroll Showcase Track */}
      <div
        ref={stageTrackRef}
        className={isMultiScroll ? 'relative h-[280vh] w-full' : 'relative w-full'}
      >
        <div
          className={`${
            isMultiScroll ? 'sticky top-16 h-[calc(100vh-4rem)] min-h-[520px]' : 'relative h-[72vh] min-h-[500px] max-h-[820px]'
          } w-full overflow-hidden bg-[#181716]`}
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 will-change-transform"
            >
              <motion.div
                style={{ scale: plateImageScale, y: plateImageY, x: plateImageX }}
                className="h-full w-full will-change-transform"
              >
                <EditorialImage
                  src={activeProject.image}
                  alt={activeProject.alt}
                  fallbackLabel={activeProject.title}
                  fallbackSublabel={activeProject.category}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Measured gradient scrim for centered typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/50"
          />

          {/* Scroll Progress Track Indicator (right edge subtle bar) */}
          {isMultiScroll && (
            <div
              aria-hidden="true"
              className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex"
            >
              {visibleProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  aria-label={`Jump to ${proj.title}`}
                  onClick={() => handleCardSelect(proj)}
                  className={`w-0.5 transition-all duration-300 cursor-pointer ${
                    idx === safeIndex ? 'h-8 bg-white' : 'h-4 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col items-center justify-center px-6 text-center text-white lg:px-12">
            <motion.div
              key={`meta-${activeProject.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-white/85">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.location}</span>
              </div>

              <h3
                className="mt-3 font-display font-extrabold uppercase tracking-[-0.03em] text-white text-balance"
                style={{ fontSize: 'clamp(2.5rem, 6.2vw, 6rem)', lineHeight: 0.96 }}
              >
                {activeProject.title}
              </h3>

              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/85 sm:text-base">
                {activeProject.summary}
              </p>

              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="mt-7 inline-flex items-center gap-2 bg-[#E0E0E0] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                View Project
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 4-Column Architectural Index Strip Below Spotlight */}
      <div className="mx-auto mt-6 max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <div
                key={project.id}
                className={`group flex flex-col border transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#2D2A2A] bg-[#D5D5D2]'
                    : 'border-[#2D2A2A]/15 bg-[#E0E0E0] hover:border-[#2D2A2A]/45'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleCardSelect(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1C1B] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
                  aria-label={`Spotlight ${project.title}`}
                >
                  <EditorialImage
                    src={project.image}
                    alt={project.alt}
                    fallbackLabel={project.title}
                    fallbackSublabel={project.category}
                    className="h-full w-full object-cover transition-transform duration-500 ease-arch group-hover:scale-105"
                  />
                </button>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/65">
                      <span className="tabular-nums">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>
                    <h4 className="mt-1 truncate font-display text-lg font-bold tracking-[-0.02em] text-[#2D2A2A]">
                      {project.title}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2D2A2A]/20 text-[#2D2A2A] transition-colors duration-150 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
