import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  GALLERY_PROJECTS,
  type GalleryProject,
  type StudioDivision,
} from '../data/abhisargaData';
import { cycleGalleryIndex } from '../utils/studioLogic';
import { EntranceOverlay } from '../components/EntranceOverlay';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { PhilosophySection } from '../components/PhilosophySection';
import { DesignGallerySection } from '../components/DesignGallerySection';
import { ExpertiseSection } from '../components/ExpertiseSection';
import { GlobalAndMonographSection } from '../components/GlobalAndMonographSection';
import { LocationsAndFooter } from '../components/LocationsAndFooter';
import { ProjectModal } from '../components/ProjectModal';
import { ConsultationModal } from '../components/ConsultationModal';
import { DivisionModal } from '../components/DivisionModal';

interface DesignPageProps {
  onNavigate?: (path: string) => void;
  skipEntrance?: boolean;
}

export function DesignPage({ onNavigate, skipEntrance = false }: DesignPageProps) {
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationScope, setConsultationScope] = useState<string>('Interiors');
  const [activeDivision, setActiveDivision] = useState<StudioDivision | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const openConsultation = (scope = 'Interiors') => {
    setConsultationScope(scope);
    setConsultationOpen(true);
  };

  const handleModalProjectNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIdx = GALLERY_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = cycleGalleryIndex(
      currentIdx >= 0 ? currentIdx : 0,
      direction,
      GALLERY_PROJECTS.length,
    );
    setSelectedProject(GALLERY_PROJECTS[nextIdx]);
  };

  const handleDivisionClick = (division: StudioDivision) => {
    if (onNavigate) {
      const routeMap: Record<string, string> = {
        construction: '/construction',
        development: '/development',
        marquee: '/marquee',
        architecture: '/architecture',
        management: '/management',
        privacy: '/privacy',
        terms: '/terms',
      };
      const target = routeMap[division.id];
      if (target) {
        onNavigate(target);
        return;
      }
    }
    setActiveDivision(division);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E0E0E0] text-[#2D2A2A]">
        {/* Architectural Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#2D2A2A]/75 pointer-events-none"
        />

        <EntranceOverlay skip={skipEntrance} />
        <Navbar
          onOpenConsultation={() => openConsultation('Interiors')}
          onNavigate={onNavigate}
        />

        <main>
          <HeroSection />
          <PhilosophySection />
          <DesignGallerySection onSelectProject={setSelectedProject} />
          <ExpertiseSection onInquireDiscipline={(scope) => openConsultation(scope)} />
          <GlobalAndMonographSection onOpenConsultation={openConsultation} />
          <LocationsAndFooter
            onSelectDivision={handleDivisionClick}
            onOpenConsultation={() => openConsultation('Interiors')}
            onNavigate={onNavigate}
          />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleModalProjectNavigate}
          onCommission={() => {
            setSelectedProject(null);
            openConsultation('Turnkey Residence');
          }}
        />

        <ConsultationModal
          open={consultationOpen}
          initialScope={consultationScope}
          onClose={() => setConsultationOpen(false)}
        />

        <DivisionModal
          division={activeDivision}
          onClose={() => setActiveDivision(null)}
          onOpenConsultation={openConsultation}
        />
      </div>
    </MotionConfig>
  );
}
