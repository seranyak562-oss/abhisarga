import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryProject } from '../data/abhisargaData';
import { EditorialImage } from './EditorialImage';

interface ProjectModalProps {
  project: GalleryProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onCommission: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
  onCommission,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto bg-[#E0E0E0] text-[#2D2A2A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2D2A2A]/15 px-6 py-4">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#2D2A2A]/70">
            <span className="tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#2D2A2A]/20 text-[#2D2A2A] transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#181716]">
          <EditorialImage
            src={project.image}
            alt={project.alt}
            fallbackLabel={project.title}
            fallbackSublabel={project.category}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <h3
              id="project-modal-title"
              className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A] sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="mt-4 font-sans text-[15px] leading-relaxed text-[#2D2A2A]/85 sm:text-base">
              {project.summary}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#2D2A2A]/15 pt-5 text-sm text-[#2D2A2A]/85">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#2D2A2A]/50">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between border-t border-[#2D2A2A]/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <dl className="space-y-4 font-sans text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                  Location
                </dt>
                <dd className="mt-1 font-medium">{project.location}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                    Area
                  </dt>
                  <dd className="mt-1 font-medium tabular-nums">{project.area}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                    Completion
                  </dt>
                  <dd className="mt-1 font-medium tabular-nums">{project.year}</dd>
                </div>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                  Material Palette
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-sm text-[#2D2A2A]/85">
                  {project.materials.map((mat, idx) => (
                    <span key={mat}>
                      {idx > 0 && <span className="mr-2 text-[#2D2A2A]/35">·</span>}
                      {mat}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#2D2A2A]/15 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#2D2A2A]/25 transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#2D2A2A]/25 transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onCommission(project.title)}
                className="bg-[#2D2A2A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#E0E0E0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#161515] cursor-pointer"
              >
                Inquire Similar Scope
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
