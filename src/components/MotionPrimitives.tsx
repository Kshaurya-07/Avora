"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SCRAMBLE_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\~&@";
const SCRAMBLE_LOWER = "abcdefghijklmnopqrstuvwxyz0123456789/\\~&";

interface PageIntroContextValue {
  introEnabled: boolean;
  introActive: boolean;
  introSkipped: boolean;
  skipIntro: () => void;
}

const PageIntroContext = createContext<PageIntroContextValue>({
  introEnabled: false,
  introActive: false,
  introSkipped: true,
  skipIntro: () => {},
});

export function usePageIntro() {
  return useContext(PageIntroContext);
}

/**
 * Coordinates initial site entry / refresh choreography on the home stage:
 * - Auto-skips on Esc, top-left Skip pill click, reduced-motion, non-home route, hash jump, or scrolled reload.
 * - Keeps all timings synchronized across Curtain, Navbar, Portrait, Headline wipe, CTAs, and 3D Showreel.
 */
export function PageIntroProvider({
  children,
  isHome = true,
}: {
  children: React.ReactNode;
  isHome?: boolean;
}) {
  const [introSkipped, setIntroSkipped] = useState<boolean>(() => !isHome);
  const [introActive, setIntroActive] = useState<boolean>(() => isHome);
  const [curtainVisible, setCurtainVisible] = useState<boolean>(() => isHome);
  const [showSkipPill, setShowSkipPill] = useState<boolean>(() => isHome);

  const skipIntro = useCallback(() => {
    setIntroSkipped(true);
    setIntroActive(false);
    setCurtainVisible(false);
    setShowSkipPill(false);
  }, []);

  useEffect(() => {
    if (!isHome) {
      skipIntro();
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrolledOrHashed =
      typeof window !== "undefined" &&
      (window.scrollY > 120 || Boolean(window.location.hash));

    if (reducedMotion || scrolledOrHashed) {
      skipIntro();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipIntro();
    };
    const onScroll = () => {
      if (window.scrollY > 140) skipIntro();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });

    const pillTimer = window.setTimeout(() => setShowSkipPill(false), 580);
    const curtainTimer = window.setTimeout(() => setCurtainVisible(false), 740);
    const doneTimer = window.setTimeout(() => setIntroActive(false), 1650);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(pillTimer);
      window.clearTimeout(curtainTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isHome, skipIntro]);

  const value = useMemo(
    () => ({
      introEnabled: isHome,
      introActive,
      introSkipped,
      skipIntro,
    }),
    [isHome, introActive, introSkipped, skipIntro]
  );

  return (
    <PageIntroContext.Provider value={value}>
      {/* Pitch-black opening veil on initial page load / refresh */}
      <AnimatePresence>
        {curtainVisible && !introSkipped && (
          <motion.div
            key="avora-entry-curtain"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.54, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] bg-[#07080a] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Top progress trace dots right before navbar lands (matching video 00:03) */}
      <AnimatePresence>
        {showSkipPill && !introSkipped && (
          <>
            <motion.div
              key="avora-entry-dots"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.9, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: "easeOut" }}
              className="fixed top-4 left-1/2 -translate-x-1/2 z-[72] flex items-center gap-16 pointer-events-none"
            >
              <motion.span
                initial={{ x: -36, scale: 0.6 }}
                animate={{ x: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-1.5 h-1.5 rounded-full bg-white/90"
              />
              <motion.span
                initial={{ x: 36, scale: 0.6 }}
                animate={{ x: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
              />
            </motion.div>

            <motion.button
              key="avora-skip-pill"
              type="button"
              onClick={skipIntro}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="fixed top-3 left-4 md:left-8 z-[75] rounded-md border border-white/25 bg-black/75 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-white/90 hover:border-[var(--accent)] hover:text-white transition-colors cursor-pointer"
            >
              Skip (Esc)
            </motion.button>
          </>
        )}
      </AnimatePresence>

      {children}
    </PageIntroContext.Provider>
  );
}

export function ScrambleText({
  text,
  className = "",
  triggerOnMount = false,
  delayMs = 0,
  durationMs = 500,
  hideUntilStart = false,
  instant = false,
  preserveCase = false,
}: {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
  delayMs?: number;
  durationMs?: number;
  hideUntilStart?: boolean;
  instant?: boolean;
  preserveCase?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const active = triggerOnMount || inView;
  const [started, setStarted] = useState(!hideUntilStart || instant);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (instant) {
      setStarted(true);
      setDisplay(text);
      return;
    }
    if (!active) return;

    let timerId = 0;
    const delayTimer = window.setTimeout(() => {
      setStarted(true);
      let frame = 0;
      const intervalMs = 26;
      const totalFrames = Math.max(8, Math.round(durationMs / intervalMs));
      timerId = window.setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const next = text
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "→" || ch === "↗" || ch === "." || ch === ",") return ch;
            if (idx / text.length < progress) return ch;
            const pool =
              preserveCase && ch >= "a" && ch <= "z" ? SCRAMBLE_LOWER : SCRAMBLE_UPPER;
            return pool[Math.floor(Math.random() * pool.length)];
          })
          .join("");
        setDisplay(next);
        if (frame >= totalFrames) {
          window.clearInterval(timerId);
          setDisplay(text);
        }
      }, intervalMs);
    }, Math.max(0, delayMs));

    return () => {
      window.clearTimeout(delayTimer);
      if (timerId) window.clearInterval(timerId);
    };
  }, [active, text, delayMs, durationMs, instant, preserveCase]);

  return (
    <span
      ref={ref}
      className={`${className} ${hideUntilStart && !started ? "opacity-0" : "opacity-100"} transition-opacity duration-150`}
    >
      {instant ? text : display}
    </span>
  );
}

export function SplitBlurHeading({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const words = text.split(" ");

  return (
    <h3 ref={ref} className={className}>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className="inline-block mr-[0.26em] whitespace-nowrap">
          {word.split("").map((char, ci) => (
            <motion.span
              key={`${char}-${ci}`}
              initial={{ opacity: 0, filter: "blur(10px)", y: 14 }}
              animate={
                inView
                  ? { opacity: 1, filter: "blur(0px)", y: 0 }
                  : { opacity: 0, filter: "blur(10px)", y: 14 }
              }
              transition={{
                duration: 0.48,
                delay: (wi * 3 + ci) * 0.016,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h3>
  );
}

/**
 * Sticky Cross-Blur Card (00:26–00:39 in reference video):
 * Sticks at top: 72px and progressively blurs + fades + scales back as the next card scrolls over.
 */
export function StickyCrossBlurCard({
  children,
  className = "",
  onClick,
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  const filter = useTransform(
    scrollYProgress,
    [0.25, 0.95],
    ["blur(0px)", "blur(12px)"]
  );
  const opacity = useTransform(scrollYProgress, [0.3, 0.98], [1, 0.15]);
  const scale = useTransform(scrollYProgress, [0.25, 0.98], [1, 0.95]);

  return (
    <div ref={wrapperRef} className="relative min-h-[78vh] pb-16">
      <motion.div
        style={{ filter, opacity, scale }}
        onClick={onClick}
        data-cursor-label={cursorLabel}
        className={`sticky top-[74px] origin-top will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-Linked 3D Perspective Card (01:01–01:04 in reference video):
 * Rotates smoothly from perspective(1200px) rotateY(24deg) into rotateY(0deg) as it scrolls into view,
 * and tilts slightly on pointer hover.
 */
export function ScrollTilt3DCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotateY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ perspective: "1200px" }}
      className="h-full"
    >
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateY: hovered ? 10 : rotateY,
          scale: hovered ? 1.02 : scale,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`relative transition-shadow duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function OdometerNumber({
  target,
  suffix = "",
  startFrom = 10,
  className = "",
  triggerOnMount = false,
  delayMs = 0,
  durationMs = 1200,
  padStart = 0,
  instant = false,
}: {
  target: number;
  suffix?: string;
  startFrom?: number;
  className?: string;
  triggerOnMount?: boolean;
  delayMs?: number;
  durationMs?: number;
  padStart?: number;
  instant?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const active = triggerOnMount || inView;
  const [val, setVal] = useState(instant ? target : startFrom);

  useEffect(() => {
    if (instant) {
      setVal(target);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const delayTimer = window.setTimeout(() => {
      const startTime = performance.now();

      function tick(now: number) {
        const elapsed = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = Math.round(startFrom + (target - startFrom) * eased);
        setVal(current);
        if (elapsed < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }
      rafId = requestAnimationFrame(tick);
    }, Math.max(0, delayMs));

    return () => {
      window.clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, target, startFrom, delayMs, durationMs, instant]);

  const formatted = padStart > 0 ? String(val).padStart(padStart, "0") : String(val);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}

export function SwissSectionHeader({
  railLabel,
  title,
  lead,
  theme = "light",
}: {
  railLabel: string;
  title: string;
  lead: string;
  theme?: "dark" | "light";
}) {
  const isDark = theme === "dark";

  return (
    <div className="w-full max-w-[1740px] mx-auto px-5 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Rail */}
        <div className="lg:col-span-3 pt-2">
          <div
            className={`h-[1px] w-full mb-4 ${
              isDark ? "bg-[var(--stage-border)]" : "bg-black/15"
            }`}
          />
          <div className="inline-block">
            <div
              className={`font-mono text-xs tracking-[-0.03em] uppercase ${
                isDark ? "text-[var(--stage-ink-muted)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <ScrambleText text={railLabel} />
            </div>
            <div
              className={`h-2.5 w-24 mt-2 ${
                isDark ? "tex-hatched-dark" : "tex-hatched-light"
              }`}
            />
          </div>
        </div>

        {/* Right Editorial Header */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-0 flex-1">
              <span className="inline-block w-5 h-[2px] bg-[var(--accent)]" />
              <span
                className={`h-[1px] flex-1 ${
                  isDark ? "bg-[var(--stage-border)]" : "bg-black/10"
                }`}
              />
            </div>
            <span className="ml-6 font-sans font-semibold text-sm tracking-tight text-[var(--accent)]">
              avora<sup className="text-[9px] ml-0.5">®</sup>
            </span>
          </div>

          <h2
            className={`type-display font-medium tracking-[-0.06em] leading-[1.02] text-4xl sm:text-6xl lg:text-[5rem] max-w-4xl ${
              isDark ? "text-[var(--stage-ink)]" : "text-[var(--ink)]"
            }`}
          >
            {title}
          </h2>

          <p
            className={`mt-6 text-lg sm:text-xl leading-[1.4] tracking-[-0.02em] max-w-2xl ${
              isDark ? "text-[var(--stage-ink-muted)]" : "text-[var(--ink-muted)]"
            }`}
          >
            <span className="opacity-45 mr-2">———</span>
            {lead}
          </p>

          <div
            className={`mt-10 h-3 w-full ${
              isDark ? "tex-barcode-dark" : "tex-barcode-light"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export function CoralSlotButton({
  label,
  onClick,
  href,
  variant = "coral",
  className = "",
  type = "button",
  introShellDelay,
  introTextDelay,
  skipIntro = true,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "coral" | "silver" | "dark";
  className?: string;
  type?: "button" | "submit";
  introShellDelay?: number;
  introTextDelay?: number;
  skipIntro?: boolean;
}) {
  const styles =
    variant === "coral"
      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
      : variant === "silver"
        ? "bg-[var(--surface-muted)] text-[var(--ink)] hover:bg-[var(--surface-card)] border border-black/10"
        : "bg-[var(--surface-dark)] text-white border border-black/10 hover:opacity-90";

  const hasIntro = introShellDelay !== undefined && !skipIntro;
  const textDelaySec = introTextDelay ?? 0.78;

  const inner = (
    <motion.span
      initial={hasIntro ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={
        hasIntro
          ? { duration: 0.24, delay: textDelaySec }
          : { duration: 0.12 }
      }
      className="relative inline-flex items-center gap-3 leading-none"
    >
      <span className="relative inline-block overflow-hidden h-[1.15em]">
        <span className="block leading-[1.15em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {introShellDelay !== undefined ? (
            <ScrambleText
              text={label}
              triggerOnMount
              delayMs={textDelaySec * 1000}
              durationMs={440}
              hideUntilStart={!skipIntro}
              instant={skipIntro}
            />
          ) : (
            label
          )}
        </span>
        <span
          aria-hidden="true"
          className="block leading-[1.15em] absolute inset-x-0 top-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
        >
          {label}
        </span>
      </span>
      <ArrowRight
        size={15}
        className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${
          variant === "silver" ? "text-[var(--accent)]" : ""
        }`}
      />
    </motion.span>
  );

  const sharedClass = `group inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-mono text-xs uppercase tracking-[0.04em] transition-colors cursor-pointer ${styles} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        initial={hasIntro ? { opacity: 0, y: 18, scale: 0.96 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          hasIntro
            ? { duration: 0.42, delay: introShellDelay, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0.14 }
        }
        onClick={(e) => {
          if (href.startsWith("/")) {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent("avora-navigate", { detail: href }));
          }
          onClick?.();
        }}
        className={sharedClass}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      initial={hasIntro ? { opacity: 0, y: 18, scale: 0.96 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        hasIntro
          ? { duration: 0.42, delay: introShellDelay, ease: [0.16, 1, 0.3, 1] }
          : { duration: 0.14 }
      }
      onClick={onClick}
      className={sharedClass}
    >
      {inner}
    </motion.button>
  );
}

export function CustomProjectCursor() {
  const [cursor, setCursor] = useState({
    active: false,
    label: "EXPLORE",
    x: -200,
    y: -200,
  });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor-label]"
      ) as HTMLElement | null;
      if (target) {
        setCursor({
          active: true,
          label: target.dataset.cursorLabel || "VIEW",
          x: e.clientX,
          y: e.clientY,
        });
      } else {
        setCursor((prev) => (prev.active ? { ...prev, active: false } : prev));
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!cursor.active) return null;

  return (
    <div
      className="fixed pointer-events-none z-[90] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-28 h-28 rounded-full bg-accent/95 text-white shadow-xl transition-transform duration-100 ease-out"
      style={{ left: cursor.x, top: cursor.y }}
    >
      <div className="flex flex-col items-center justify-center text-center px-2">
        <ArrowRight size={22} className="mb-1.5" />
        <span className="font-mono text-[10px] tracking-[0.08em] uppercase leading-tight">
          {cursor.label}
        </span>
      </div>
    </div>
  );
}
