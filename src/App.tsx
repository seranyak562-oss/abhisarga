import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { PROJECT_DOSSIERS } from './data/abhisargaSiteData';
import { getRouteSeo, parseAppRoute, type AppRoute } from './utils/siteRouter';
import { SiteEntrance } from './components/site/SiteEntrance';
import { SiteHeader } from './components/site/SiteHeader';
import { SiteFooter } from './components/site/SiteFooter';
import { ConsultationModal } from './components/ConsultationModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ConstructionPage } from './pages/ConstructionPage';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { MarqueePage } from './pages/MarqueePage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { ManagementPage } from './pages/ManagementPage';
import { LegalPage } from './pages/LegalPage';
import { DesignPage } from './pages/DesignPage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return { name: 'home', path: '/' };
    return parseAppRoute(window.location.pathname);
  });
  const [hasEnteredViaSite, setHasEnteredViaSite] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryScope, setInquiryScope] = useState('General Inquiry');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Sync browser History back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseAppRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update dynamic document SEO metadata per active route
  useEffect(() => {
    const matchedProject =
      route.name === 'project-detail'
        ? PROJECT_DOSSIERS.find((p) => p.slug === route.slug)?.title
        : undefined;
    const seo = getRouteSeo(route, matchedProject);
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [route]);

  // Lenis silky inertial scroll across redesigned routes (skipping on /design to preserve it untouched)
  useEffect(() => {
    if (route.name === 'design') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [route.name]);

  const navigate = useCallback((targetPath: string) => {
    const parsed = parseAppRoute(targetPath);
    setHasEnteredViaSite(true);
    if (window.location.pathname !== parsed.path) {
      window.history.pushState({}, '', parsed.path);
    }
    setRoute(parsed);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openInquiry = useCallback((scope = 'General Inquiry') => {
    setInquiryScope(scope);
    setInquiryOpen(true);
  }, []);

  // CRITICAL: Preserve previously approved /design page visually and functionally unchanged
  if (route.name === 'design') {
    return (
      <DesignPage
        onNavigate={navigate}
        skipEntrance={hasEnteredViaSite}
      />
    );
  }

  const lightHeroPage =
    route.name === 'projects' || route.name === 'privacy' || route.name === 'terms';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E0E0E0] text-[#2D2A2A]">
        {/* Architectural Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#2D2A2A]/75 pointer-events-none"
        />

        <SiteEntrance onComplete={() => setHasEnteredViaSite(true)} />

        <SiteHeader
          currentPath={route.path}
          onNavigate={navigate}
          onOpenInquiry={openInquiry}
          lightHeroBg={lightHeroPage}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={route.path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {route.name === 'home' && (
              <HomePage onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.name === 'projects' && <ProjectsPage onNavigate={navigate} />}
            {route.name === 'project-detail' && (
              <ProjectDetailPage
                slug={route.slug}
                onNavigate={navigate}
                onOpenInquiry={openInquiry}
              />
            )}
            {route.name === 'construction' && (
              <ConstructionPage onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.name === 'development' && <DevelopmentPage onNavigate={navigate} />}
            {route.name === 'marquee' && (
              <MarqueePage onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.name === 'architecture' && (
              <ArchitecturePage onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.name === 'management' && (
              <ManagementPage onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.name === 'privacy' && <LegalPage mode="privacy" onNavigate={navigate} />}
            {route.name === 'terms' && <LegalPage mode="terms" onNavigate={navigate} />}
          </motion.main>
        </AnimatePresence>

        <SiteFooter
          onNavigate={navigate}
          onOpenInquiry={openInquiry}
          showTalkBand={route.name !== 'privacy' && route.name !== 'terms'}
        />

        <ConsultationModal
          open={inquiryOpen}
          initialScope={inquiryScope}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
