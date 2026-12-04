import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  FEATURED_DIVISIONS,
  HERO_LANDMARKS,
  HOME_CONTENT,
  PROJECT_DOSSIERS,
  SCOPE_PILLARS,
} from '../data/abhisargaSiteData';
import { STUDIO_LOCATIONS } from '../data/abhisargaData';
import { formatStudioTime } from '../utils/studioLogic';
import { validateInquirySubmission } from '../utils/siteRouter';
import {
  KineticTicker,
  ParallaxFrame,
  WordScrubStatement,
} from '../components/site/ScrollMotionPrimitives';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

export function HomePage({ onNavigate, onOpenInquiry }: HomePageProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [pinnedIdx, setPinnedIdx] = useState(0);
  const [activeScopeId, setActiveScopeId] = useState(SCOPE_PILLARS[0].id);
  const [now, setNow] = useState(() => new Date());

  // Inquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Residential Projects');
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  const pinnedSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pinnedProgress } = useScroll({
    target: pinnedSectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(pinnedProgress, 'change', (latest) => {
    const idx = Math.min(
      PROJECT_DOSSIERS.length - 1,
      Math.max(0, Math.floor(latest * PROJECT_DOSSIERS.length)),
    );
    if (idx !== pinnedIdx) {
      setPinnedIdx(idx);
    }
  });

  useEffect(() => {
    const clockTimer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const rotTimer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_LANDMARKS.length);
    }, 6500);
    return () => window.clearInterval(rotTimer);
  }, []);

  const currentSlide = HERO_LANDMARKS[activeSlideIdx];
  const activeScope = SCOPE_PILLARS.find((p) => p.id === activeScopeId) ?? SCOPE_PILLARS[0];
  const currentPinned = PROJECT_DOSSIERS[pinnedIdx];
  const currentPinnedHero =
    HERO_LANDMARKS.find((h) => h.slug === currentPinned.slug)?.image ?? currentPinned.heroImage;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateInquirySubmission({ name, email, interest });
    if (!result.valid) {
      setFormErrors(result.errors);
      setSubmittedRef(null);
      return;
    }
    setFormErrors({});
    const code = `ABH-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. YODEZEEN 100vh Fullscreen Interactive Landmark Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#111110] text-white"
      >
        <motion.div
          style={{ y: heroBgY }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={`${currentSlide.name} — ${currentSlide.location}`}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1.01 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-black/85" />
        </motion.div>

        {/* Top spacer for fixed nav */}
        <div className="h-20" />

        {/* Center / Editorial Headline */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col px-6 py-12 lg:px-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75"
          >
            Architecture · Construction · Development · Marquee · Design
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-4xl font-display font-extrabold uppercase tracking-[-0.03em] text-white text-balance"
            style={{ fontSize: 'clamp(2.75rem, 6.8vw, 6.25rem)', lineHeight: 0.95 }}
          >
            {HOME_CONTENT.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl font-sans text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {HOME_CONTENT.heroSubtitle}
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="/construction"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/construction');
              }}
              className="inline-flex items-center gap-2 border border-white/40 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] transition-colors hover:bg-[#E0E0E0]"
            >
              <span>Construction</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/development"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/development');
              }}
              className="inline-flex items-center gap-2 border border-white/40 bg-black/35 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#141414]"
            >
              <span>Development</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Bottom Landmark Metadata + Interactive 5-Project Selector */}
        <div className="relative z-10 border-t border-white/15 bg-black/35 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <span className="font-display font-bold uppercase tracking-[0.12em] text-white">
                {currentSlide.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
                {currentSlide.location}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                {currentSlide.status}
              </span>
              <a
                href={currentSlide.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(currentSlide.route);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white underline underline-offset-4 hover:opacity-75"
              >
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div
              role="tablist"
              aria-label="Featured Landmarks"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:flex-nowrap"
            >
              {HERO_LANDMARKS.map((item, idx) => {
                const active = idx === activeSlideIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`relative pb-1 font-mono text-[11px] uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-opacity cursor-pointer ${
                      active
                        ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-white'
                        : 'text-white/55 hover:text-white/85'
                    }`}
                  >
                    {`0${idx + 1} ${item.name}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. YoDezeen Monumental Centered Word-Scrub Manifesto */}
      <section className="bg-[#E0E0E0] px-6 py-28 lg:px-12 lg:py-40">
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
            {HOME_CONTENT.whoWeAreKicker} · {HOME_CONTENT.kineticBanner}
          </p>
          <WordScrubStatement
            text="WE DESIGN BESPOKE SOLUTIONS ACROSS CONSTRUCTION ARCHITECTURE AND INTERIOR DESIGN"
            className="mt-8 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A] sm:text-5xl lg:text-6xl leading-[1.02]"
          />
        </div>
      </section>

      {/* 3. YoDezeen Clean Editorial Split — Who We Are */}
      <section className="border-t border-[#2D2A2A]/12 bg-[#E0E0E0] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="border border-[#2D2A2A]/10 bg-[#F4F4F2] p-3 sm:p-5">
              <ParallaxFrame
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90&w=2400"
                alt="Abhisarga architectural elevation and masterplan study"
                preserveAspect
                yRange={[-14, 14]}
                fallbackTitle="Abhisarga Studio"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center lg:pl-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D2A2A]/60">
              01 · {HOME_CONTENT.whoWeAreKicker}
            </span>
            <h2
              className="mt-5 font-display font-bold uppercase tracking-[-0.025em] text-[#2D2A2A] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 3rem)', lineHeight: 1.08 }}
            >
              {HOME_CONTENT.whoWeAreHeadline}
            </h2>
            <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-[#2D2A2A]/80">
              {HOME_CONTENT.whoWeAreBody}
            </p>
            <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#2D2A2A]/70">
              {HOME_CONTENT.scopeHeadline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center gap-3 bg-[#2D2A2A] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#E0E0E0] transition-colors hover:bg-[#141414]"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/design"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/design');
                }}
                className="inline-flex items-center gap-2 border border-[#2D2A2A]/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A] transition-colors hover:bg-[#2D2A2A] hover:text-[#E0E0E0]"
              >
                <span>Explore Design Studio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. YODEZEEN Pinned Full-Bleed Sticky Portfolio Showcase (Desktop Scroll Choreography) */}
      <section
        ref={pinnedSectionRef}
        aria-label="Flagship Landmarks Showcase"
        className="relative bg-[#141414] text-white lg:h-[340vh]"
      >
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-full lg:items-center lg:justify-center lg:overflow-hidden">
          <div className="relative h-[74vh] max-h-[760px] w-full overflow-hidden lg:h-full">
            <AnimatePresence mode="sync">
              <motion.img
                key={currentPinned.slug}
                src={currentPinnedHero}
                alt={currentPinned.heroAlt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1.0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

            <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pb-10 pt-24 lg:px-12 lg:pb-14 lg:pt-24">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
                  Selected Works · 0{pinnedIdx + 1} / 0{PROJECT_DOSSIERS.length}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
                  {currentPinned.division}
                </span>
              </div>

              <div className="my-auto flex flex-col items-start">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/75">
                  {currentPinned.location} · {currentPinned.status}
                </p>
                <h2
                  className="mt-3 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.96 }}
                >
                  {currentPinned.title}
                </h2>
                <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/80">
                  {currentPinned.summary}
                </p>
                <a
                  href={`/projects/${currentPinned.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${currentPinned.slug}`);
                  }}
                  className="mt-7 inline-flex items-center gap-3 border border-white/40 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] transition-colors hover:bg-[#E0E0E0]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <div className="flex flex-wrap gap-5">
                  {PROJECT_DOSSIERS.map((proj, idx) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => setPinnedIdx(idx)}
                      className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-opacity cursor-pointer ${
                        idx === pinnedIdx
                          ? 'text-white underline underline-offset-4'
                          : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      {`0${idx + 1} ${proj.title}`}
                    </button>
                  ))}
                </div>
                <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                  Scroll To Advance Portfolio
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Ticker */}
      <KineticTicker phrase={HOME_CONTENT.kineticBanner} />

      {/* 5. Original Abhisarga 3 Core Vertical Cards (Asymmetrical Architectural Grid) */}
      <section className="bg-[#E0E0E0] px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2D2A2A]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Verticals &amp; Capabilities
              </p>
              <h2
                className="mt-3 font-display font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1 }}
              >
                Core Practice Pillars
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#2D2A2A]/75">
              Holistic execution spanning structural construction, invite-only marquee properties,
              and timeless bespoke interiors.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {FEATURED_DIVISIONS.map((card, idx) => (
              <article
                key={card.id}
                className={`group flex flex-col justify-between ${
                  idx === 1 ? 'lg:mt-12' : ''
                }`}
              >
                <div>
                  <a
                    href={card.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(card.route);
                    }}
                    className="block"
                  >
                    <ParallaxFrame
                      src={card.image}
                      alt={`${card.title} — ${card.kicker}`}
                      aspectClass="aspect-[4/5]"
                      zoomRange={[1.04, 1.0]}
                      yRange={[-14, 14]}
                      overlay={
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 transition-opacity duration-300 group-hover:opacity-90" />
                      }
                      fallbackTitle={card.title}
                    />
                  </a>

                  <div className="mt-5 flex items-baseline justify-between border-b border-[#2D2A2A]/15 pb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#2D2A2A]/55">
                      {`0${idx + 1}`}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/65">
                      {card.title}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-[#2D2A2A]">
                    {card.kicker}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#2D2A2A]/75">
                    {card.summary}
                  </p>
                </div>

                <a
                  href={card.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(card.route);
                  }}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] underline underline-offset-4 hover:opacity-65"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. YODEZEEN "WE DO / OUR SCOPE" Interactive Discipline Switcher */}
      <section className="border-t border-[#2D2A2A]/15 bg-[#191817] px-6 py-24 text-[#E0E0E0] lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              {HOME_CONTENT.scopeKicker}
            </p>
            <h2
              className="mt-3 font-display font-bold uppercase tracking-[-0.02em] text-white text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1 }}
            >
              {HOME_CONTENT.scopeHeadline}
            </h2>

            <div className="mt-8 overflow-hidden bg-[#242322]">
              <motion.img
                key={activeScope.id}
                src={activeScope.image}
                alt={activeScope.headline}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.45, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="border-t border-white/10 p-6">
                <p className="font-display text-lg font-bold uppercase text-white">
                  {activeScope.headline}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#E0E0E0]/75">
                  {activeScope.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {activeScope.metrics.map((m, i) => (
                    <span key={m}>
                      {i > 0 ? '· ' : ''}
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <ul className="divide-y divide-white/12 border-y border-white/12">
              {SCOPE_PILLARS.map((pillar) => {
                const isActive = pillar.id === activeScopeId;
                return (
                  <li key={pillar.id}>
                    <div
                      onMouseEnter={() => setActiveScopeId(pillar.id)}
                      className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveScopeId(pillar.id)}
                        className="flex items-baseline gap-5 text-left cursor-pointer"
                      >
                        <span className="font-mono text-xs tabular-nums text-white/45">
                          {pillar.index}
                        </span>
                        <span
                          className={`font-display text-3xl font-extrabold uppercase tracking-[-0.02em] transition-colors sm:text-5xl ${
                            isActive ? 'text-white' : 'text-white/45 hover:text-white/80'
                          }`}
                        >
                          {pillar.title}
                        </span>
                      </button>

                      <a
                        href={pillar.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(pillar.route);
                        }}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/80 underline underline-offset-4 hover:text-white"
                      >
                        <span>Explore Division</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Global Footprint + Studio Clocks (YoDezeen Map/Directory Band) */}
      <section className="border-t border-[#2D2A2A]/15 bg-[#E0E0E0] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2D2A2A]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Global Capitals
              </p>
              <h2
                className="mt-2 font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.75rem)', lineHeight: 1 }}
              >
                Studio Locations
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A]/70">
              Hyderabad · Gurugram · New Delhi · Mumbai · Dubai · London
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#2D2A2A]/15 bg-[#2D2A2A]/15 sm:grid-cols-2 lg:grid-cols-5">
            {STUDIO_LOCATIONS.map((loc) => (
              <div key={loc.city} className="flex flex-col justify-between bg-[#E0E0E0] p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#2D2A2A]/65">
                    <span>{loc.country}</span>
                    <span className="tabular-nums font-medium text-[#2D2A2A]">
                      {formatStudioTime(now, loc.timeZone)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-[#2D2A2A]">
                    {loc.city}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2D2A2A]/60">
                    {loc.role}
                  </p>
                </div>
                <p className="mt-6 font-sans text-xs leading-relaxed text-[#2D2A2A]/80">
                  {loc.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Abhisarga Direct Inquire Form + Hyderabad Advantage */}
      <section
        id="inquire"
        className="border-t border-[#2D2A2A]/15 bg-[#EAEAE8] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                {HOME_CONTENT.inquireKicker}
              </p>
              <h2
                className="mt-4 font-display font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A] text-balance"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', lineHeight: 1.04 }}
              >
                {HOME_CONTENT.inquireHeadline}
              </h2>
              <div className="mt-8 space-y-2 font-sans text-sm text-[#2D2A2A]/80">
                <p className="font-semibold">{HOME_CONTENT.inquireHeadquarters}</p>
                <p>
                  <a
                    href={`mailto:${HOME_CONTENT.inquireEmail}`}
                    className="underline underline-offset-4 hover:opacity-70"
                  >
                    {HOME_CONTENT.inquireEmail}
                  </a>
                </p>
                <p className="font-mono text-xs tabular-nums">{HOME_CONTENT.inquirePhone}</p>
              </div>
            </div>

            <div className="mt-10 border-t border-[#2D2A2A]/15 pt-6">
              <a
                href="/management"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/management');
                }}
                className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] underline underline-offset-4 hover:opacity-70"
              >
                <span>{HOME_CONTENT.hyderabadCta} · Property Management</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#E0E0E0] border border-[#2D2A2A]/15 p-8 sm:p-10">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#2D2A2A]">
              Project &amp; Private Consultation Inquiry
            </h3>

            {submittedRef ? (
              <div className="mt-6 border border-[#2D2A2A]/20 bg-[#EAEAE8] p-6">
                <div className="flex items-center gap-3 text-[#2D2A2A]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                    Inquiry Logged · Reference {submittedRef}
                  </span>
                </div>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#2D2A2A]/80">
                  Thank you, {name}. Our advisory desk in Hyderabad &amp; Gurugram will review your{' '}
                  <strong>{interest}</strong> request and reach out to{' '}
                  <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setName('');
                    setEmail('');
                  }}
                  className="mt-5 border border-[#2D2A2A] px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#2D2A2A] hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="home-inquiry-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="home-inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full border border-[#2D2A2A]/25 bg-[#F4F4F2] px-4 py-3 font-sans text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
                  />
                  {formErrors.name && (
                    <p className="mt-1.5 font-sans text-xs text-red-700">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="home-inquiry-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full border border-[#2D2A2A]/25 bg-[#F4F4F2] px-4 py-3 font-sans text-sm text-[#2D2A2A] placeholder:text-[#2D2A2A]/40 focus:border-[#2D2A2A] focus:outline-none"
                  />
                  {formErrors.email && (
                    <p className="mt-1.5 font-sans text-xs text-red-700">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="home-inquiry-interest"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/75"
                  >
                    Interest
                  </label>
                  <select
                    id="home-inquiry-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-2 w-full border border-[#2D2A2A]/25 bg-[#F4F4F2] px-4 py-3 font-sans text-sm text-[#2D2A2A] focus:border-[#2D2A2A] focus:outline-none"
                  >
                    <option value="Residential Projects">Residential Projects</option>
                    <option value="Commercial Spaces">Commercial Spaces</option>
                    <option value="Corporate Inquiry">Corporate Inquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="bg-[#2D2A2A] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E0E0E0] transition-colors hover:bg-[#141414] cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(interest)}
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D2A2A]/70 underline underline-offset-4 hover:text-[#2D2A2A] cursor-pointer"
                  >
                    Open Full Consultation Modal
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
