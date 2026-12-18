

import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Clock, Search } from "lucide-react";
import {
  ATELIER_PILLARS,
  CREATIVE_PRINCIPLES,
  DISCIPLINES,
  DisciplineItem,
  MARQUEE_DISCIPLINES,
  PACKAGES,
  SELECTED_WORK,
} from "@/data/avoraData";
import {
  CoralSlotButton,
  OdometerNumber,
  ScrambleText,
  ScrollTilt3DCard,
  SwissSectionHeader,
  usePageIntro,
} from "@/components/MotionPrimitives";
import WhatIDoSection from "@/components/WhatIDoSection";
import type * as ThreeScenesModule from "@/components/ThreeScenes";

// Heavy Three.js scenes load on demand so the first paint stays light.
const LazyBookCallSpheres3DCanvas = lazy(() =>
  import("@/components/ThreeScenes").then((m) => ({ default: m.BookCallSpheres3DCanvas }))
);
const LazyHeroAmbientPrismCanvas = lazy(() =>
  import("@/components/ThreeScenes").then((m) => ({ default: m.HeroAmbientPrismCanvas }))
);
const LazyHeroShowreel3DCanvas = lazy(() =>
  import("@/components/ThreeScenes").then((m) => ({ default: m.HeroShowreel3DCanvas }))
);
const LazyIntroBubbles3DCanvas = lazy(() =>
  import("@/components/ThreeScenes").then((m) => ({ default: m.IntroBubbles3DCanvas }))
);
const LazyPlaygroundWaveCanvas = lazy(() =>
  import("@/components/ThreeScenes").then((m) => ({ default: m.PlaygroundWaveCanvas }))
);

const BookCallSpheres3DCanvas = (props: ComponentProps<typeof ThreeScenesModule.BookCallSpheres3DCanvas>) => (
  <Suspense fallback={null}><LazyBookCallSpheres3DCanvas {...props} /></Suspense>
);
const HeroAmbientPrismCanvas = (props: ComponentProps<typeof ThreeScenesModule.HeroAmbientPrismCanvas>) => (
  <Suspense fallback={null}><LazyHeroAmbientPrismCanvas {...props} /></Suspense>
);
const HeroShowreel3DCanvas = (props: ComponentProps<typeof ThreeScenesModule.HeroShowreel3DCanvas>) => (
  <Suspense fallback={null}><LazyHeroShowreel3DCanvas {...props} /></Suspense>
);
const IntroBubbles3DCanvas = (props: ComponentProps<typeof ThreeScenesModule.IntroBubbles3DCanvas>) => (
  <Suspense fallback={null}><LazyIntroBubbles3DCanvas {...props} /></Suspense>
);
const PlaygroundWaveCanvas = (props: ComponentProps<typeof ThreeScenesModule.PlaygroundWaveCanvas>) => (
  <Suspense fallback={null}><LazyPlaygroundWaveCanvas {...props} /></Suspense>
);
import { scrollToSection } from "@/components/LenisProvider";
import type * as InteractiveStagesModule from "@/components/InteractiveStages";

// Interactive wizards/modals load on demand, below the fold.
const LazyConsultationWizard = lazy(() =>
  import("@/components/InteractiveStages").then((m) => ({ default: m.ConsultationWizard }))
);
const LazyDisciplineStageModal = lazy(() =>
  import("@/components/InteractiveStages").then((m) => ({ default: m.DisciplineStageModal }))
);
const LazyProjectOnboardingWizard = lazy(() =>
  import("@/components/InteractiveStages").then((m) => ({ default: m.ProjectOnboardingWizard }))
);
const LazyToolkitExplorer = lazy(() =>
  import("@/components/InteractiveStages").then((m) => ({ default: m.ToolkitExplorer }))
);

const ConsultationWizard = (props: ComponentProps<typeof InteractiveStagesModule.ConsultationWizard>) => (
  <Suspense fallback={null}><LazyConsultationWizard {...props} /></Suspense>
);
const DisciplineStageModal = (props: ComponentProps<typeof InteractiveStagesModule.DisciplineStageModal>) => (
  <Suspense fallback={null}><LazyDisciplineStageModal {...props} /></Suspense>
);
const ProjectOnboardingWizard = () => (
  <Suspense fallback={null}><LazyProjectOnboardingWizard /></Suspense>
);
const ToolkitExplorer = () => (
  <Suspense fallback={null}><LazyToolkitExplorer /></Suspense>
);
import { downloadAvoraCV } from "@/components/NavbarAndOverlays";

const HERO_SHOWCASES = [
  {
    id: "brand",
    brand: "01 // BRANDING & LOGO ARCHITECTURE",
    title: "Identity & Visual Systems",
    subtitle: "MATHEMATICAL LOGOS, TYPOGRAPHY HIERARCHY & EDITABLE CANVA KITS",
    stack: ["LOGO DESIGN", "GOLDEN RATIO", "BRAND IDENTITY", "CANVA / ADOBE", "GUIDELINES"],
    image: "/images/service-branding.jpg",
    disciplineId: "branding",
  },
  {
    id: "apparel",
    brand: "02 // STREETWEAR & CAPSULE CRAFT",
    title: "Apparel & Editorial Print",
    subtitle: "480GSM BOXY SILHOUETTES, SILKSCREEN, PUFF INK & TYVEK TAGS",
    stack: ["OVERSIZED HOODIES", "TECHNICAL PLACEMENTS", "PUFF INK", "WOVEN LABELS", "POSTERS"],
    image: "/images/showcase-apparel.jpg",
    disciplineId: "apparel",
  },
  {
    id: "webgl",
    brand: "03 // UI/UX & LIVING DIGITAL CODE",
    title: "Web Design & WebGL",
    subtitle: "AWWWARDS-CALIBER EXPERIENCES BUILT WITH NEXT.JS, THREE.JS & LENIS",
    stack: ["FIGMA TOKENS", "NEXT.JS / REACT 19", "THREE.JS WEBGL", "FRAMER MOTION", "120 FPS"],
    image: "/images/ribbon-dark.jpg",
    disciplineId: "webdev",
  },
];

export default function AvoraHomePage() {
  const { introEnabled, introSkipped } = usePageIntro();
  const shouldChoreograph = introEnabled && !introSkipped;
  const [stageDiscipline, setStageDiscipline] = useState<DisciplineItem | null>(null);
  const [activePipelineTab, setActivePipelineTab] = useState<0 | 1 | 2>(2);
  const [consultationKey, setConsultationKey] = useState<string>("logo");
  const [studioClock, setStudioClock] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setStudioClock(`${formatted} IST`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // 1. Sticky Bubble Stack Scroll Progress (00:02 - 00:11 in reference video)
  const introRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start start", "end end"],
  });
  const line1Y = useTransform(introProgress, [0, 0.18], [90, 0]);
  const line1Op = useTransform(introProgress, [0, 0.14], [0, 1]);

  const line2Y = useTransform(introProgress, [0.18, 0.4], [110, 0]);
  const line2Op = useTransform(introProgress, [0.18, 0.36], [0, 1]);

  const line3Y = useTransform(introProgress, [0.4, 0.62], [110, 0]);
  const line3Op = useTransform(introProgress, [0.4, 0.58], [0, 1]);

  const line4Y = useTransform(introProgress, [0.62, 0.82], [110, 0]);
  const line4Op = useTransform(introProgress, [0.62, 0.78], [0, 1]);

  const introExitScale = useTransform(introProgress, [0.84, 1], [1, 0.84]);
  const introExitOp = useTransform(introProgress, [0.86, 1], [1, 0.25]);

  // 2. Cinema-Door Clip-Path Expanding Portal (01:24 - 01:27 in reference video)
  const portalRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: portalProgress } = useScroll({
    target: portalRef,
    offset: ["start end", "center center"],
  });
  const portalClipPath = useTransform(
    portalProgress,
    [0, 1],
    ["inset(4% 31% 4% 31% round 24px)", "inset(0% 0% 0% 0% round 16px)"]
  );

  const handleJumpConsultation = (key: string) => {
    setConsultationKey(key);
    scrollToSection("consultation");
  };

  return (
    <main className="relative bg-[var(--stage-bg)] text-[var(--stage-ink)]">
      {/* =================================================================
          00. SECTION | HERO (Exact Avora Copy + Halftone + 3D + Showreel)
      ================================================================= */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full bg-[var(--stage-bg)] overflow-x-clip pt-[60px] flex flex-col justify-between"
      >
        <motion.div
          initial={shouldChoreograph ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={shouldChoreograph ? { duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] } : { duration: 0.12 }}
          className="absolute inset-0 tex-halftone-dark pointer-events-none z-[2] opacity-60"
        />

        {/* Three.js Ambient Spatial Prism & Particles */}
        <motion.div
          initial={shouldChoreograph ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={shouldChoreograph ? { duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] } : { duration: 0.12 }}
          className="absolute inset-0 z-[1] pointer-events-none"
        >
          <HeroAmbientPrismCanvas className="w-full h-full" />
        </motion.div>

        {/* Centerpiece Editorial Portrait */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <motion.img
            src="/images/hero-editorial.jpg"
            alt=""
            initial={shouldChoreograph ? { opacity: 0, scale: 1.06 } : false}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={
              shouldChoreograph
                ? { duration: 1.5, delay: 0, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.14 }
            }
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
          />
          {/* Readability scrims: darker at top (nav/pill) and bottom (copy/CTAs),
              clear through the middle so the graphic stays full-screen. */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--stage-bg)]/70 via-transparent to-[var(--stage-bg)]/85" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[var(--stage-bg)]/80 to-transparent" />
        </div>

        {/* Left Margin Coordinate Ticks (Positioned cleanly between Top Pill and Bio Copy) */}
        <div className="hidden xl:flex flex-col justify-between absolute left-6 top-[195px] bottom-[340px] z-20 pointer-events-none font-mono text-[11px] text-[var(--stage-ink-muted)] opacity-70">
          {[
            { label: "// 00.01°", delay: 0.24 },
            { label: "// 00.02°", delay: 0.34 },
            { label: "// 00.03°", delay: 0.44 },
          ].map((tick) => (
            <motion.div
              key={tick.label}
              initial={shouldChoreograph ? { opacity: 0, x: -10 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={
                shouldChoreograph
                  ? { duration: 0.42, delay: tick.delay, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.12 }
              }
              className="flex items-center gap-3"
            >
              <span className="w-4 h-[1px] bg-current opacity-55" />
              <ScrambleText
                text={tick.label}
                triggerOnMount
                delayMs={tick.delay * 1000}
                durationMs={420}
                instant={!shouldChoreograph}
              />
            </motion.div>
          ))}
        </div>

        {/* Top Row: Left Discipline Pill + Right Studio Metric Counter */}
        <div className="relative z-20 max-w-[1740px] w-full mx-auto px-5 md:px-14 pt-8 md:pt-12 flex items-start justify-between gap-6">
          <div className="overflow-hidden">
            <motion.div
              initial={shouldChoreograph ? { y: "120%", opacity: 0 } : false}
              animate={{ y: "0%", opacity: 1 }}
              transition={
                shouldChoreograph
                  ? { duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.14 }
              }
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--stage-border)] bg-[var(--stage-pill)] backdrop-blur-sm px-4 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--stage-ink)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <ScrambleText
                text="Multidisciplinary Designer & Web Developer"
                triggerOnMount
                delayMs={780}
                durationMs={700}
                instant={!shouldChoreograph}
              />
            </motion.div>
          </div>

          <motion.div
            initial={shouldChoreograph ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldChoreograph
                ? { duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.14 }
            }
            className="hidden md:block text-right select-none"
          >
            <div className="type-display font-semibold tracking-[-0.055em] leading-none text-4xl lg:text-5xl text-[var(--stage-ink)]">
              <OdometerNumber
                target={7}
                startFrom={0}
                padStart={2}
                suffix="+"
                triggerOnMount
                delayMs={850}
                durationMs={1400}
                instant={!shouldChoreograph}
              />
            </div>
            <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--stage-ink-muted)]">
              <ScrambleText
                text="CORE DISCIPLINES"
                triggerOnMount
                delayMs={950}
                durationMs={700}
                instant={!shouldChoreograph}
              />
              <span className="block text-[var(--stage-ink)]/80">
                <ScrambleText
                  text="IDENTITY · APPAREL · UI/UX · WEBGL"
                  triggerOnMount
                  delayMs={1020}
                  durationMs={700}
                  instant={!shouldChoreograph}
                />
              </span>
            </div>
          </motion.div>
        </div>

        {/* Center Overlapping Display Headline (Masked Upward Wipe) */}
        <div className="relative z-20 max-w-[1740px] w-full mx-auto px-5 md:px-12 my-auto py-10 sm:py-12 text-center select-none pointer-events-none">
          <h1 className="type-display font-semibold tracking-[-0.055em] leading-[0.98] text-[clamp(2.35rem,10.5vw,3.4rem)] sm:text-[5.5rem] lg:text-[7.5rem] xl:text-[8.8rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={shouldChoreograph ? { y: "115%", opacity: 0 } : false}
                animate={{ y: "0%", opacity: 1 }}
                transition={
                  shouldChoreograph
                    ? { duration: 1.05, delay: 0.38, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0.14 }
                }
                className="text-[var(--stage-ink)] block will-change-transform"
              >
                DESIGN. DEVELOP.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={shouldChoreograph ? { y: "115%", opacity: 0 } : false}
                animate={{ y: "0%", opacity: 1 }}
                transition={
                  shouldChoreograph
                    ? { duration: 1.05, delay: 0.5, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0.14 }
                }
                className="block will-change-transform"
              >
                <span className="text-[var(--accent)]">CREATE.</span>{" "}
                <span className="text-[var(--stage-ink)]">IMPACT.</span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Bottom Row: Exact Avora Copy/CTAs + Interactive 3D Showreel with Frosted Hover Pill */}
        <div className="relative z-20 max-w-[1740px] w-full mx-auto px-5 md:px-14 pb-8 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <motion.p
              initial={shouldChoreograph ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldChoreograph
                  ? { duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.12 }
              }
              className="text-base sm:text-lg text-[var(--stage-ink-muted)] leading-relaxed"
            >
              <ScrambleText
                text="I turn ideas into powerful brands, memorable visuals and modern digital experiences. From identity and apparel to UI/UX and fully functional websites."
                triggerOnMount
                delayMs={1000}
                durationMs={800}
                hideUntilStart={shouldChoreograph}
                instant={!shouldChoreograph}
                preserveCase
              />
            </motion.p>

            {/* Studio Live Time Readout (Enters Early per Reference) */}
            <motion.div
              initial={shouldChoreograph ? { opacity: 0, x: -8 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={
                shouldChoreograph
                  ? { duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.12 }
              }
              className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-ink-muted)] flex items-center gap-2.5"
            >
              <span className="w-3 h-[1px] bg-[var(--accent)]" />
              <span>OUR TIME {studioClock}</span>
              <span className="opacity-45">·</span>
              <span>UTC+5:30 INDIA</span>
            </motion.div>

            <div className="flex flex-wrap items-center gap-3">
              <CoralSlotButton
                label="Start a Project"
                onClick={() => scrollToSection("onboarding")}
                introShellDelay={0.32}
                introTextDelay={0.94}
                skipIntro={!shouldChoreograph}
              />
              <CoralSlotButton
                label="Book a Consultation"
                variant="silver"
                onClick={() => scrollToSection("consultation")}
                introShellDelay={0.4}
                introTextDelay={1.0}
                skipIntro={!shouldChoreograph}
              />
              <motion.button
                type="button"
                initial={shouldChoreograph ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={
                  shouldChoreograph
                    ? { duration: 0.35, delay: 1.04 }
                    : { duration: 0.12 }
                }
                onClick={() => scrollToSection("consultation")}
                className="font-mono text-xs text-[var(--stage-ink-muted)] hover:text-[var(--accent)] transition-colors px-2 py-2 cursor-pointer"
              >
                <ScrambleText
                  text="Not sure what you need? → Let’s talk"
                  triggerOnMount
                  delayMs={1040}
                  durationMs={420}
                  instant={!shouldChoreograph}
                  preserveCase
                />
              </motion.button>
            </div>

            <div className="relative pt-3 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase text-[var(--stage-ink-muted)]">
              <motion.div
                initial={shouldChoreograph ? { scaleX: 0 } : false}
                animate={{ scaleX: 1 }}
                transition={
                  shouldChoreograph
                    ? { duration: 0.6, delay: 0.94, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0.12 }
                }
                style={{ transformOrigin: "left" }}
                className="absolute top-0 inset-x-0 h-[1px] bg-[var(--stage-border)]"
              />
              <motion.div
                initial={shouldChoreograph ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={shouldChoreograph ? { duration: 0.35, delay: 1.0 } : { duration: 0.12 }}
              >
                <span className="text-[var(--accent)] mr-2">PHILOSOPHY</span>
                <ScrambleText
                  text="IDEA → DESIGN → EXPERIENCE → DEVELOPMENT"
                  triggerOnMount
                  delayMs={1000}
                  durationMs={460}
                  instant={!shouldChoreograph}
                />
              </motion.div>
              <motion.button
                type="button"
                initial={shouldChoreograph ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={shouldChoreograph ? { duration: 0.35, delay: 1.06 } : { duration: 0.12 }}
                onClick={() => scrollToSection("services")}
                className="inline-flex items-center gap-1.5 text-[var(--stage-ink)] hover:text-[var(--accent)] cursor-pointer"
              >
                Explore Disciplines <ArrowDown size={13} />
              </motion.button>
            </div>
          </div>

          {/* Interactive 3D Showreel Card with Masked Unfold + Frosted Glass Hover Overlay */}
          <div className="w-full max-w-[360px]">
            <motion.div
              initial={shouldChoreograph ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={shouldChoreograph ? { duration: 0.38, delay: 0.84 } : { duration: 0.12 }}
              className="flex items-center gap-3 font-mono text-[10px] uppercase text-[var(--stage-ink-muted)] mb-2"
            >
              <ScrambleText
                text="THREE.JS WEBGL"
                triggerOnMount
                delayMs={860}
                durationMs={400}
                instant={!shouldChoreograph}
              />
              <span className="h-[1px] flex-1 bg-[var(--stage-border)]" />
              <ScrambleText
                text="INTERACTIVE"
                triggerOnMount
                delayMs={920}
                durationMs={400}
                instant={!shouldChoreograph}
              />
            </motion.div>
            <motion.button
              type="button"
              initial={
                shouldChoreograph
                  ? { clipPath: "inset(100% 0% 0% 0% round 16px)", opacity: 0, y: 14 }
                  : false
              }
              animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1, y: 0 }}
              transition={
                shouldChoreograph
                  ? { duration: 0.65, delay: 0.88, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 0.14 }
              }
              onClick={() => scrollToSection("playground")}
              className="group relative w-full h-[196px] rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#23272c] via-[#17191d] to-[#0b0c0e] shadow-2xl cursor-pointer block"
            >
              <HeroShowreel3DCanvas className="w-full h-full" />
              {/* Frosted Glass Hover Pill matching video 01:42 */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 bg-stage-bg/25 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2 font-mono text-[11px] text-white shadow-lg">
                  <Search size={13} />
                  <span>EXPLORE 3D LAB</span>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase text-white/75 pointer-events-none">
                <span>AVORA // 3D RUNTIME</span>
                <span className="text-[var(--accent)] group-hover:translate-x-0.5 transition-transform">
                  PLAYGROUND ↗
                </span>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* =================================================================
          01. SECTION | STICKY STACKING BUBBLE INTRO (00:02 - 00:11 in video)
          Uses AVORA's own 4 philosophy words stacked over fixed 3D bubbles
      ================================================================= */}
      <section
        ref={introRef}
        className="relative bg-[var(--surface-card)] text-[var(--ink)] h-[270vh] overflow-x-clip"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Fixed Three.js 3D Bubbles Field */}
          <div className="absolute inset-0 pointer-events-none">
            <IntroBubbles3DCanvas className="w-full h-full" />
          </div>

          {/* 4-Line Cumulative Stack matching 00:03 -> 00:10 */}
          <motion.div
            style={{ scale: introExitScale, opacity: introExitOp }}
            className="relative z-10 flex flex-col items-center justify-center text-center px-4 select-none pointer-events-none leading-[0.98]"
          >
            <motion.div
              style={{ y: line1Y, opacity: line1Op }}
              className="type-display font-semibold tracking-[-0.06em] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-[var(--ink)]"
            >
              we design
            </motion.div>
            <motion.div
              style={{ y: line2Y, opacity: line2Op }}
              className="type-display font-semibold tracking-[-0.06em] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-[var(--ink)]"
            >
              we develop
            </motion.div>
            <motion.div
              style={{ y: line3Y, opacity: line3Op }}
              className="type-display font-semibold tracking-[-0.06em] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-[var(--accent)]"
            >
              we create
            </motion.div>
            <motion.div
              style={{ y: line4Y, opacity: line4Op }}
              className="type-display font-semibold tracking-[-0.06em] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-[var(--ink)]"
            >
              living impact
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          02. SECTION | FULL-BLEED DISCIPLINE SHOWCASES + CORAL CURSOR (00:11 - 00:17)
      ================================================================= */}
      <section className="relative z-20 bg-[var(--stage-bg)]">
        {HERO_SHOWCASES.map((proj) => (
          <div
            key={proj.id}
            data-cursor-label="OPEN LIVE STAGE"
            role="button"
            tabIndex={0}
            aria-label={`Open ${proj.title} stage`}
            onClick={() => {
              const found = DISCIPLINES.find((d) => d.id === proj.disciplineId);
              if (found) setStageDiscipline(found);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const found = DISCIPLINES.find((d) => d.id === proj.disciplineId);
                if (found) setStageDiscipline(found);
              }
            }}
            className="relative h-[90vh] min-h-[580px] w-full overflow-hidden border-b border-[var(--stage-border)] cursor-pointer group"
          >
            <img
              src={proj.image}
              alt={proj.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" />

            <div className="relative z-10 max-w-[1740px] mx-auto h-full px-5 md:px-10 py-10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-white/95 bg-black/45 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                  {proj.brand}
                </span>
                <div className="hidden sm:block w-56 h-3 tex-barcode-dark opacity-70" />
              </div>

              <div className="text-center max-w-4xl mx-auto">
                <h2 className="type-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.05em] text-white">
                  {proj.title}
                </h2>
                <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-wider text-white/85">
                  {proj.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 font-mono text-[11px] uppercase text-white/80">
                <div className="space-y-0.5">
                  {proj.stack.map((tech) => (
                    <div key={tech}>{tech}</div>
                  ))}
                </div>
                <div className="text-right text-white/80">CLICK TO INSPECT</div>
              </div>
            </div>
          </div>
        ))}

        {/* Connector Bar */}
        <div className="bg-[var(--stage-bg)] border-b border-[var(--stage-border)]">
          <div className="max-w-[1740px] mx-auto px-5 md:px-10 py-10 flex items-center justify-between gap-6">
            <span className="font-mono text-xs sm:text-sm text-[var(--stage-ink-muted)] uppercase">
              IDEA → CODE
            </span>
            <div className="h-[1px] flex-1 bg-[var(--stage-border)]" />
            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="inline-flex items-center gap-3 group cursor-pointer"
            >
              <span className="w-10 h-10 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={16} />
              </span>
              <span className="font-sans text-sm text-[var(--stage-ink)] group-hover:text-[var(--accent)] transition-colors">
                07 Disciplines
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. SECTION | CREATIVE DISCIPLINES MARQUEE
      ================================================================= */}
      <section className="relative z-20 bg-[var(--stage-bg)] py-24 overflow-hidden border-b border-[var(--stage-border)]">
        <img
          src="/images/ribbon-dark.jpg"
          alt="3D Obsidian Ribbon"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div className="absolute inset-0 tex-halftone-dark pointer-events-none" />

        <div className="relative z-10">
          <div className="max-w-[1740px] mx-auto px-5 md:px-10 mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="font-mono text-xs uppercase text-[var(--accent)]">
              Creative Disciplines & Focus
            </div>
            <div className="font-mono text-xs sm:text-sm uppercase text-[var(--stage-ink-muted)]">
              DESIGNING FOR PEOPLE, BRANDS & DIGITAL EXPERIENCES.
            </div>
          </div>
          <div className="border-y border-[var(--stage-border)] py-6 bg-stage-bg-2/75 backdrop-blur-sm">
            <div className="animate-marquee gap-10 items-center font-mono text-sm uppercase tracking-wider text-[var(--stage-ink)]">
              {[...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES].map(
                (item, idx) => (
                  <span key={`${item}-${idx}`} className="flex items-center gap-10">
                    <span>{item}</span>
                    <span className="text-[var(--accent)]">/</span>
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          04. SECTION | GIANT "services" + 7 STICKY CROSS-BLURRING CARDS (00:24 - 00:40)
      ================================================================= */}
      {/* =================================================================
          04. SECTION | GIANT "services" + WHAT I DO (EXACT AVORA 2-COL STICKY 3D STAGE)
      ================================================================= */}
      <WhatIDoSection onJumpConsultation={handleJumpConsultation} />

      {/* =================================================================
          05. SECTION | DESIGNED. THEN BUILT. + PLAYGROUND (00:40 - 00:43)
      ================================================================= */}
      <section className="relative z-20 tex-process-glow text-[var(--stage-ink)] py-28 md:py-36 border-t border-[var(--stage-border)]">
        <SwissSectionHeader
          theme="dark"
          railLabel="ART & ENGINEERING"
          title="DESIGNED. THEN BUILT."
          lead="AVORA doesn't just draw static mockups in Figma. Every visual system, interface layout, and typographic cadence is engineered to translate seamlessly into high-performance, accessible, and responsive code."
        />

        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-14 space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--stage-ink-muted)] border-b border-[var(--stage-border)] pb-4">
            <span>avora.design/experience-runtime</span>
            <span className="text-[var(--accent)]">
              DISCIPLINE FLOW: DESIGN FILE → COMPONENTS → CODE → INTERACTION → LIVE EXPERIENCE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pipeline Stage Switcher */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap gap-2">
                {[
                  { idx: 0 as const, label: "01 Design Spec" },
                  { idx: 1 as const, label: "02 Architecture" },
                  { idx: 2 as const, label: "03 Living Experience" },
                ].map((t) => (
                  <button
                    key={t.idx}
                    type="button"
                    onClick={() => setActivePipelineTab(t.idx)}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase border cursor-pointer transition-colors ${
                      activePipelineTab === t.idx
                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                        : "bg-[var(--stage-pill)] text-[var(--stage-ink-muted)] border-[var(--stage-border)] hover:border-accent/40 hover:text-[var(--stage-ink)]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="rounded-3xl bg-[var(--stage-glass)] backdrop-blur-md border border-[var(--stage-border)] p-7 space-y-4 shadow-sm">
                {activePipelineTab === 0 && (
                  <>
                    <div className="font-mono text-xs text-[var(--accent)]">STAGE 01 // FIGMA ARTIFACT</div>
                    <h3 className="text-3xl font-medium">Mathematical Vectors & Layout Grids</h3>
                    <p className="text-sm text-[var(--stage-ink-muted)] leading-relaxed">
                      Auto-layout hierarchies, fluid rem/ch typography scales, design token variables,
                      and multi-state component variants.
                    </p>
                  </>
                )}
                {activePipelineTab === 1 && (
                  <>
                    <div className="font-mono text-xs text-[var(--accent)]">STAGE 02 // CODE ARCHITECTURE</div>
                    <h3 className="text-3xl font-medium">Clean, Modular TypeScript & WebGL</h3>
                    <p className="text-sm text-[var(--stage-ink-muted)] leading-relaxed">
                      Zero bloat, pure type safety, customized Tailwind CSS utility layers, and
                      GPU-accelerated Framer Motion physics.
                    </p>
                  </>
                )}
                {activePipelineTab === 2 && (
                  <>
                    <div className="font-mono text-xs text-[var(--accent)]">STAGE 03 // LIVE EXPERIENCE</div>
                    <h3 className="text-3xl font-medium">Living, Breathing Digital Universe</h3>
                    <p className="text-sm text-[var(--stage-ink-muted)] leading-relaxed">
                      The final production website responds fluidly to mouse movement, scroll depth,
                      and touch interaction with silky tactile feedback.
                    </p>
                  </>
                )}
              </div>

              <CoralSlotButton
                label="BOOK A CONSULTATION"
                onClick={() => scrollToSection("consultation")}
              />
            </div>

            {/* Right Glass Scramble Cards (00:41 - 00:42) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  num: "//01",
                  title: "DESIGN SPEC",
                  bullets: ["8pt Geometric Baseline Grid", "Optical Letter-Spacing Calibrations"],
                },
                {
                  num: "//02",
                  title: "CODE ARCHITECTURE",
                  bullets: ["React 18 / 19 Server & Client", "TypeScript + Three.js Engine"],
                },
                {
                  num: "//03",
                  title: "MOTION PHYSICS",
                  bullets: ["Lenis Smooth Inertia Scroll", "Sub-second WebGL Budgets (120 FPS)"],
                },
                {
                  num: "//04",
                  title: "LIVE EXPERIENCE",
                  bullets: ["99+ Lighthouse Core Web Vitals", "Awwwards-Caliber Production UI"],
                },
              ].map((card) => (
                <div
                  key={card.num}
                  className="rounded-2xl bg-[var(--stage-glass)] backdrop-blur-md border border-[var(--stage-border)] p-6 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--stage-border)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span className="font-mono text-xs text-[var(--stage-ink-muted)]">{card.num}</span>
                  </div>
                  <h4 className="font-mono text-lg tracking-tight text-[var(--stage-ink)]">
                    <ScrambleText text={card.title} />
                  </h4>
                  <div className="space-y-1.5 text-xs text-[var(--stage-ink-muted)]">
                    {card.bullets.map((b) => (
                      <div key={b} className="flex items-start gap-2">
                        <span className="text-[var(--accent)]">+</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PLAYGROUND. Interactive Spotlight Card (00:43) */}
          <div
            id="playground"
            className="rounded-3xl border border-[var(--stage-border)] bg-[var(--stage-glass)] overflow-hidden shadow-sm"
          >
            <div className="relative h-[380px] w-full">
              <PlaygroundWaveCanvas className="absolute inset-0" />
              <div className="relative z-10 h-full p-8 md:p-10 flex flex-col justify-between pointer-events-none">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-stage-bg/85 border border-[var(--stage-border)] px-4 py-1.5 font-mono text-[11px] uppercase text-[var(--accent)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                  EXPERIMENTAL SPACE // GENERATIVE LABORATORY
                </span>
                <div className="max-w-2xl">
                  <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--stage-ink)]">
                    PLAYGROUND. — THE PLAYGROUND IS LOADING.
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--stage-ink-muted)] mt-2">
                    Not everything I create is client work. Move your cursor above to perturb the field.
                  </p>
                </div>
              </div>
            </div>
            <div className="px-8 py-4 border-t border-[var(--stage-border)] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--stage-ink-muted)]">
              <span>EXPLORING: TYPOGRAPHY • GLSL • THREE.JS • GARMENT PATTERNS</span>
              <span className="text-[var(--accent)]">Living Interactive Canvas</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          06. SECTION | KINETIC BENTO — CREATIVE PRINCIPLES + MY TOOLKIT (00:46 - 00:51)
      ================================================================= */}
      <section className="relative z-20 bg-[var(--surface-light)] text-[var(--ink)] py-28 md:py-36">
        <SwissSectionHeader
          theme="light"
          railLabel="STANDARDS & TOOLS"
          title="CREATIVE PRINCIPLES."
          lead="The foundational convictions guiding every brand identity, print placement, and interactive digital universe created by AVORA."
        />

        {/* Kinetic 6-Card Swiss Bento Grid matching 00:47 - 00:51 */}
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Animated Satellite Dot Orbit (00:48) */}
          <div className="rounded-3xl bg-[var(--surface-card)] border border-black/10 p-7 flex flex-col justify-between min-h-[340px]">
            <div className="text-3xl font-medium tracking-[-0.04em] leading-tight">
              <div>we design.</div>
              <div>we develop.</div>
              <div className="text-[var(--accent)]">we create.</div>
            </div>

            <div className="my-6 flex items-center justify-center relative h-28">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="relative w-36 h-16 flex items-center justify-between"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-[var(--surface-dark)]" />
                <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent)]" />
              </motion.div>
              <div className="absolute w-16 h-16 rounded-full bg-white shadow-lg border border-black/10 flex items-center justify-center">
                <span className="w-3.5 h-3.5 rounded-full bg-[var(--surface-dark)]" />
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 flex justify-between font-mono text-[11px] uppercase text-[#5c6063]">
              <span className="text-[var(--accent)]">01 // {CREATIVE_PRINCIPLES[0].tag}</span>
              <span>{CREATIVE_PRINCIPLES[0].title}</span>
            </div>
          </div>

          {/* Card 2: Staggered Pill Drop-In on Dotted Grid (00:47) */}
          <div className="rounded-3xl bg-[var(--surface-muted)] border border-black/10 p-7 flex flex-col justify-between min-h-[340px]">
            <div className="flex items-start justify-between">
              <div className="text-2xl font-medium tracking-tight leading-snug">
                {CREATIVE_PRINCIPLES[1].title}
              </div>
              <span className="font-mono text-sm font-semibold text-[var(--accent)]">
                02 // TACTILE
              </span>
            </div>

            <div className="rounded-2xl bg-white/75 border border-black/10 p-4 space-y-2 tex-halftone-light overflow-hidden">
              {[
                { k: "07", v: "CREATIVE DISCIPLINES" },
                { k: "480", v: "GSM COMBED COTTON" },
                { k: "60", v: "FPS THREE.JS WEBGL" },
                { k: "0%", v: "TRANSLATION LOSS" },
              ].map((pill, i) => (
                <motion.div
                  key={pill.v}
                  initial={{ opacity: 0, y: -16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-sm border border-black/10 mr-2"
                >
                  <span className="px-1.5 py-0.5 rounded bg-[#5c6063] text-white font-mono text-[10px]">
                    {pill.k}
                  </span>
                  <span className="font-mono text-[10px] text-[#5c6063]">{pill.v}</span>
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-[#5c6063]">{CREATIVE_PRINCIPLES[1].desc}</p>
          </div>

          {/* Card 3: Spinning Dotted Ring around AVORA® (00:49) */}
          <div className="rounded-3xl bg-[var(--surface-card)] border border-black/10 p-7 flex flex-col justify-between min-h-[340px]">
            <div>
              <div className="font-mono text-[11px] uppercase text-[#797d82]">
                {CREATIVE_PRINCIPLES[2].tag}
              </div>
              <div className="text-2xl font-medium tracking-tight mt-1">
                {CREATIVE_PRINCIPLES[2].title}
              </div>
            </div>

            <div className="my-4 flex items-center justify-center relative">
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                viewBox="0 0 120 120"
                className="w-36 h-36 text-[#797d82]/40"
              >
                {Array.from({ length: 3 }).map((_, ri) => {
                  const r = 30 + ri * 11;
                  const count = 14 + ri * 6;
                  return Array.from({ length: count }).map((__, di) => {
                    const a = (di / count) * Math.PI * 2;
                    return (
                      <circle
                        key={`${ri}-${di}`}
                        cx={Number((60 + Math.cos(a) * r).toFixed(2))}
                        cy={Number((60 + Math.sin(a) * r).toFixed(2))}
                        r={1.6}
                        fill="currentColor"
                      />
                    );
                  });
                })}
              </motion.svg>
              <span className="absolute font-sans font-semibold text-xl text-[var(--accent)]">
                avora®
              </span>
            </div>

            <p className="text-xs text-[#5c6063]">{CREATIVE_PRINCIPLES[2].desc}</p>
          </div>
        </div>

        {/* Full Interactive MY TOOLKIT Explorer */}
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-14">
          <div className="mb-8">
            <div className="font-mono text-xs uppercase text-[var(--accent)]">
              Craft & Capabilities // Selected Instruments
            </div>
            <h3 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--ink)] mt-1">
              MY TOOLKIT.
            </h3>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2 max-w-2xl">
              Calibrated instruments for visual and digital craft. Click or hover any tool below to
              inspect its exact implementation, relevant service, and why AVORA selects it.
            </p>
          </div>
          <div className="rounded-3xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] p-2 sm:p-4">
            <ToolkitExplorer />
          </div>
        </div>
      </section>

      {/* =================================================================
          07. SECTION | DESIGNER. DEVELOPER. CREATOR. — SCROLL 3D TILT CARDS (01:00 - 01:04)
      ================================================================= */}
      <section
        id="about"
        className="relative z-20 bg-[var(--stage-bg)] text-[var(--stage-ink)] py-28 md:py-36 border-t border-[var(--stage-border)] overflow-hidden"
      >
        <div className="absolute inset-0 tex-halftone-dark pointer-events-none" />

        <div className="relative z-10">
          <SwissSectionHeader
            theme="dark"
            railLabel="ATELIER PROFILE"
            title="DESIGNER. DEVELOPER. CREATOR."
            lead="AVORA is a multidisciplinary design and web development practice focused on creating meaningful visual and digital experiences. The work moves fluidly between brands, graphics, apparel, interfaces and websites. Guided by an uncompromising commitment to craftsmanship: turning ideas into things people can actually see, use and remember."
          />

          <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-10 flex flex-wrap gap-3">
            <CoralSlotButton label="More About AVORA" href="/about" />
            <CoralSlotButton label="Download CV" variant="silver" onClick={downloadAvoraCV} />
          </div>

          {/* 4 Scroll-Driven 3D Perspective Cards — Custom AVORA Studio Artboards */}
          <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ATELIER_PILLARS.map((card) => (
              <ScrollTilt3DCard
                key={card.id}
                className="h-[420px] flex flex-col justify-between rounded-2xl overflow-hidden border border-[var(--stage-border)] bg-[#1b1e25] cursor-pointer group"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 tex-halftone-dark pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14171d] via-[#1a1d24]/75 to-[#1d2028]/60" />

                {/* Top Relevant AVORA Discipline Artboard Graphic */}
                <div className="relative z-10 p-5 pt-6">
                  {card.id === "multidisciplinary" && (
                    <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-sm p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/65">
                        <span className="text-[var(--accent)]">AVORA // 07 CRAFTS</span>
                        <span>SYSTEM</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                        {["Logo", "Branding", "Graphic", "Apparel", "UI/UX", "Web Design", "WebGL"].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 rounded-md bg-white/8 border border-white/10 text-white/90"
                            >
                              {tag}
                            </span>
                          )
                        )}
                      </div>
                      <div className="h-2 w-full tex-barcode-dark opacity-60 pt-1" />
                    </div>
                  )}

                  {card.id === "design-first" && (
                    <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-sm p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/65">
                        <span className="text-[var(--accent)]">Φ 1.618 // 8PT GRID</span>
                        <span>SPECIMEN</span>
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="type-display text-4xl font-semibold tracking-tight text-white">
                          Aa
                        </span>
                        <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-[var(--accent)] fill-none">
                          <circle cx="32" cy="32" r="24" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                          <polygon points="32,12 52,48 12,48" strokeWidth="1.8" />
                          <circle cx="32" cy="34" r="7" stroke="#ffffff" strokeWidth="1.4" />
                        </svg>
                      </div>
                      <div className="font-mono text-[10px] text-white/65">
                        KERNING: OPTICAL · MATERIAL: 480 GSM
                      </div>
                    </div>
                  )}

                  {card.id === "engineering" && (
                    <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-sm p-4 space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[var(--accent)]">NEXT.JS + THREE.JS</span>
                        <span className="text-[#81ff28]">● 120 FPS</span>
                      </div>
                      <div className="rounded-lg bg-black/55 border border-white/10 p-2.5 font-mono text-[10px] leading-relaxed text-white/85">
                        <div>
                          <span className="text-[var(--accent)]">const</span> scene ={" "}
                          <span className="text-[#62b9c4]">new</span> THREE.Scene();
                        </div>
                        <div>
                          <span className="text-[var(--accent)]">await</span> renderRuntime(120);
                        </div>
                      </div>
                      <div className="flex items-center justify-between font-mono text-[9px] text-white/60">
                        <span>TYPESCRIPT • LENIS</span>
                        <span>99+ VITALS</span>
                      </div>
                    </div>
                  )}

                  {card.id === "direct-atelier" && (
                    <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-sm p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/65">
                        <span className="text-[var(--accent)]">KS // FOUNDER LED</span>
                        <span>DIRECT 1:1</span>
                      </div>
                      <div className="text-center py-2 border-y border-white/10">
                        <div className="font-sans text-xl font-semibold tracking-[-0.04em] text-white">
                          AVORA<sup className="text-[10px] text-[var(--accent)] ml-0.5">®</sup>
                        </div>
                        <div className="font-mono text-[9px] text-white/70 mt-1">
                          IDEA → DESIGN → EXPERIENCE → CODE
                        </div>
                      </div>
                      <div className="font-mono text-[9px] text-white/65 text-center">
                        DESIGNER + DEVELOPER DIRECT COLLABORATION
                      </div>
                    </div>
                  )}
                </div>

                {/* Frosted Glass Hover Overlay matching Create® card at 01:04 */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 backdrop-blur-md bg-[#181b21]/80 p-6 flex flex-col justify-between z-20">
                  <div className="font-mono text-[11px] uppercase text-[var(--accent)]">{card.num}</div>
                  <div className="text-right">
                    <div className="text-5xl font-semibold tracking-tight text-white">
                      {card.stat}
                    </div>
                    <p className="text-xs text-white/85 mt-2 max-w-[190px] ml-auto">{card.desc}</p>
                  </div>
                </div>

                <div className="relative z-10 mt-auto p-5 flex flex-col justify-end">
                  <div className="font-mono text-[10px] uppercase text-[var(--accent)] mb-1">
                    {card.num}
                  </div>
                  <div className="font-semibold text-xl text-white">{card.title}</div>
                  <p className="text-xs text-white/75 mt-1">{card.desc}</p>
                </div>
              </ScrollTilt3DCard>
            ))}
          </div>

          <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-14 pt-8 border-t border-[var(--stage-border)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <div className="font-mono text-[11px] uppercase text-[var(--accent)] mb-1">
                Creative Horizon
              </div>
              <div className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--stage-ink)]">
                ALWAYS CREATING. ALWAYS EXPLORING.
              </div>
            </div>
            <p className="md:col-span-7 text-sm sm:text-base text-[var(--stage-ink-muted)]">
              Every project begins with radical curiosity and ends with precision execution. No
              formulaic shortcuts, only intentional design.
            </p>
          </div>
        </div>
      </section>


      {/* =================================================================
          07B. SECTION | SELECTED WORK. (Real shipped projects)
      ================================================================= */}
      <section id="work" className="relative z-20 bg-[var(--surface-card)] text-[var(--ink)] py-28 md:py-36 border-t border-black/10">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-3">
                SELECTED WORK
              </div>
              <h2 className="type-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.06em] leading-[0.95] text-[var(--ink)]">
                REAL PROJECTS. LIVE NOW.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Not mockups — products designed, built and shipped end to end.
              Open any of them, or read the code on GitHub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
            {SELECTED_WORK.map((work) => (
              <div
                key={work.id}
                className="relative rounded-2xl p-6 flex flex-col justify-between bg-white border border-black/12 shadow-sm hover:shadow-md hover:border-black/25 hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                    {work.category}
                  </div>
                  <h3 className="type-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] mb-3">
                    {work.name}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {work.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-black/15 text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-5 font-mono text-xs uppercase">
                  <a
                    href={work.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent)] hover:opacity-75"
                  >
                    Live Site →
                  </a>
                  <a
                    href={work.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink-muted)] hover:opacity-75"
                  >
                    GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          08. SECTION | CHOOSE YOUR CONSULTATION. (Centered 7-Discipline Wizard)
      ================================================================= */}
      <section id="consultation" className="relative z-20 bg-[var(--surface-light)] text-[var(--ink)] py-28">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
            <h2 className="type-display font-semibold tracking-[-0.06em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl text-[var(--ink)]">
              CHOOSE YOUR CONSULTATION.
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Every creative discipline requires different thinking. Select your focus below to open
              a personally calibrated consultation form calibrated to your exact project scope.
            </p>
          </div>
          <ConsultationWizard
            selectedDisciplineKey={consultationKey}
            onSelectDisciplineKey={setConsultationKey}
          />
        </div>
      </section>

      {/* =================================================================
          09. SECTION | LET'S BUILD SOMETHING. (4-Column Engagement Scopes Grid)
      ================================================================= */}
      <section id="packages" className="relative z-20 bg-[var(--surface-card)] text-[var(--ink)] py-28 md:py-36 border-t border-black/10">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-3">
                ENGAGEMENT SCOPES
              </div>
              <h2 className="type-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.06em] leading-[0.95] text-[var(--ink)]">
                LET&apos;S BUILD SOMETHING.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Curated creative partnerships tailored to your stage. Transparent scopes, clear
              deliverables, and obsessive attention to detail without opaque agency markups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch pt-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all ${
                  pkg.popular
                    ? "bg-white border-2 border-[var(--ink)] shadow-xl hover:-translate-y-0.5"
                    : "bg-[var(--surface-card)] border border-black/12 shadow-sm hover:shadow-md hover:border-black/25"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[var(--surface-dark)] text-white font-mono text-[10px] uppercase tracking-wider shadow-sm whitespace-nowrap">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {pkg.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                      <Clock size={12} />
                      {pkg.timeline}
                    </span>
                  </div>

                  <div className="pt-5 pb-4 border-b border-black/8">
                    <h3 className="type-display text-2xl font-semibold tracking-tight text-[var(--ink)]">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                      {pkg.tagline}
                    </p>
                  </div>

                  <div className="py-5 space-y-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      INCLUDED DELIVERABLES:
                    </div>
                    {pkg.deliverables.map((d) => (
                      <div
                        key={d}
                        className="flex items-start gap-2 text-xs text-[var(--ink)] leading-relaxed"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                            pkg.popular ? "bg-[var(--accent)]" : "bg-black/40"
                          }`}
                        />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/8">
                  <button
                    type="button"
                    onClick={() => scrollToSection("onboarding")}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-xs uppercase transition-colors cursor-pointer ${
                      pkg.popular
                        ? "bg-[var(--surface-dark)] text-white hover:bg-[var(--accent)]"
                        : "bg-[var(--surface-muted)] text-[var(--ink)] border border-black/12 hover:bg-[var(--surface-dark)] hover:text-white"
                    }`}
                  >
                    <span>Request a Quote</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          10. SECTION | START A PROJECT. (5-Step Onboarding Wizard)
      ================================================================= */}
      <section id="onboarding" className="relative z-20 bg-[var(--surface-light)] py-24 px-5 md:px-10">
        <div className="max-w-[1740px] mx-auto">
          <ProjectOnboardingWizard />
        </div>
      </section>

      {/* =================================================================
          11. SECTION | HAVE AN IDEA? LET'S BUILD IT. (01:24 - 01:27 Cinema-Door ClipPath Reveal)
      ================================================================= */}
      <section
        id="contact"
        ref={portalRef}
        className="relative z-20 bg-[var(--surface-card)] text-[var(--ink)] min-h-[150vh] py-12"
      >
        <div className="sticky top-[70px] h-[84vh] max-w-[1740px] mx-auto px-4 md:px-10 flex items-center justify-center">
          <motion.div
            style={{ clipPath: portalClipPath }}
            className="relative w-full h-full overflow-hidden border border-black/10 bg-gradient-to-br from-[var(--surface-muted)] via-[var(--surface-card)] to-[var(--surface-light)] shadow-2xl"
          >
            <div className="absolute inset-0 pointer-events-none">
              <BookCallSpheres3DCanvas className="w-full h-full" />
            </div>

            <div className="relative z-10 h-full p-8 md:p-14 flex flex-col justify-between">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                New Commissions Welcome
              </div>

              <div className="max-w-4xl space-y-6">
                <h2 className="type-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.05em] leading-[1.02] text-[var(--ink)]">
                  HAVE AN IDEA? LET’S <span className="text-[var(--accent)]">BUILD</span> IT.
                </h2>
                <p className="text-base sm:text-lg text-[#5c6063] max-w-2xl">
                  Whether you need a logo, website, apparel graphics, digital product or complete
                  visual identity — let’s create something meaningful together.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <CoralSlotButton
                    label="Start a Project"
                    onClick={() => scrollToSection("onboarding")}
                  />
                  <CoralSlotButton
                    label="Email AVORA"
                    variant="silver"
                    href="mailto:kshaurya0708@gmail.com"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#5c6063]">
                <span className="w-2 h-2 rounded-full bg-[#81ff28]" />
                Currently accepting select Q3 / Q4 partnerships
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <DisciplineStageModal
        discipline={stageDiscipline}
        onClose={() => setStageDiscipline(null)}
        onStartConsultation={handleJumpConsultation}
      />
    </main>
  );
}
