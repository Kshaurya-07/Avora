"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\~&@";

export function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 18;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx / text.length < progress) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");
      setDisplay(next);
      if (frame >= totalFrames) {
        clearInterval(timer);
        setDisplay(text);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [inView, text]);

  return (
    <span ref={ref} className={className}>
      {display}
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
}: {
  target: number;
  suffix?: string;
  startFrom?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(startFrom);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const startTime = performance.now();
    const duration = 1200;

    function tick(now: number) {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(startFrom + (target - startFrom) * eased);
      setVal(current);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, startFrom]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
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
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "coral" | "silver" | "dark";
  className?: string;
  type?: "button" | "submit";
}) {
  const styles =
    variant === "coral"
      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
      : variant === "silver"
        ? "bg-[var(--surface-muted)] text-[var(--ink)] hover:bg-[var(--surface-card)] border border-black/10"
        : "bg-[var(--surface-dark)] text-white border border-black/10 hover:opacity-90";

  const inner = (
    <span className="relative inline-flex items-center gap-3 leading-none">
      <span className="relative inline-block overflow-hidden h-[1.15em]">
        <span className="block leading-[1.15em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {label}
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
    </span>
  );

  const sharedClass = `group inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-mono text-xs uppercase tracking-[0.04em] transition-colors cursor-pointer ${styles} ${className}`;

  if (href) {
    return (
      <a
        href={href}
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
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClass}>
      {inner}
    </button>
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
