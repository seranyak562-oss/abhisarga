import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_DOSSIERS } from '../data/abhisargaSiteData';
import { ParallaxFrame } from '../components/site/ScrollMotionPrimitives';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = ['All', 'Construction', 'Development', 'Marquee Properties', 'Architecture & Design'];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECT_DOSSIERS
      : PROJECT_DOSSIERS.filter((p) => p.division === filter);

  return (
    <div className="bg-[#E0E0E0] pt-24 text-[#2D2A2A]">
      {/* Header matching YoDezeen /projects */}
      <section className="px-6 py-16 text-center lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <h1
            className="font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', lineHeight: 0.96 }}
          >
            All Projects
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[#2D2A2A]/50 sm:text-sm">
            Construction · Development · Marquee · Architecture
          </p>
        </div>
      </section>

      {/* Clean Interactive Filter Strip */}
      <section className="border-y border-[#2D2A2A]/15 bg-[#E0E0E0] px-6 py-4 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2D2A2A] text-[#E0E0E0]'
                      : 'text-[#2D2A2A]/70 hover:bg-[#2D2A2A]/10 hover:text-[#2D2A2A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D2A2A]/55 tabular-nums">
            {visibleProjects.length} Landmarks
          </span>
        </div>
      </section>

      {/* Asymmetrical Masonry-Inspired Architectural Grid */}
      <section className="px-6 py-16 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.slug}
              className={`group flex flex-col justify-between ${
                idx === 1 ? 'md:mt-10' : idx === 3 ? 'lg:-mt-6' : ''
              }`}
            >
              <div>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${project.slug}`);
                  }}
                  className="block"
                >
                  <ParallaxFrame
                    src={project.heroImage}
                    alt={project.heroAlt}
                    aspectClass="aspect-[16/10]"
                    yRange={[-12, 12]}
                    zoomRange={[1.04, 1.0]}
                    fallbackTitle={project.title}
                  />
                </a>

                <div className="mt-4 flex items-center justify-between border-b border-[#2D2A2A]/15 pb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/65">
                  <span>{project.division}</span>
                  <span>{project.status}</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-[#2D2A2A]">
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#2D2A2A]/60">
                  {project.location}
                </p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#2D2A2A]/75">
                  {project.summary}
                </p>
              </div>

              <a
                href={`/projects/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/projects/${project.slug}`);
                }}
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] underline underline-offset-4 hover:opacity-65"
              >
                <span>View Monograph</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
