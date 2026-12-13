"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Grid,
  Monitor,
  Moon,
  RefreshCw,
  RotateCw,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
} from "lucide-react";
import { DISCIPLINES, DisciplineItem } from "@/data/avoraData";
import { SplitBlurHeading } from "./MotionPrimitives";

const BRANDING_SWATCHES = [
  { hex: "#1f2229", name: "Matte Slate" },
  { hex: "#f6f5f2", name: "Studio Linen" },
  { hex: "#ec745c", name: "Terracotta Coral" },
  { hex: "#62b9c4", name: "Nordic Teal" },
];

const GRAPHIC_POSTERS = [
  {
    id: "01",
    edition: "Edition 01/03",
    title: "KINETIC RESONANCE",
    sub: "THE SILENCE OF TYPOGRAPHY",
    loc: "TOKYO VISUAL EXPERIMENT",
    bg: "bg-[#1f2229] text-white",
    accent: "text-[var(--accent)]",
  },
  {
    id: "02",
    edition: "Edition 02/03",
    title: "ARCHITECTURAL VOID",
    sub: "FORM FOLLOWS CONTEMPLATION",
    loc: "BERLIN DESIGN SYMPOSIUM",
    bg: "bg-[#f3efe8] text-[#23262e]",
    accent: "text-[var(--accent)]",
  },
  {
    id: "03",
    edition: "Edition 03/03",
    title: "NEO CHRONICLES",
    sub: "LIGHT REFRACTION & BOUNDARIES",
    loc: "DIGITAL ANTHOLOGY",
    bg: "bg-gradient-to-br from-[#2a252c] via-[#1f2229] to-[#3a2626] text-white",
    accent: "text-[var(--accent)]",
  },
];

export default function WhatIDoSection({
  onJumpConsultation,
}: {
  onJumpConsultation: (consultationKey: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Subtle 3D tilt following pointer across the sticky stage
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // 01 Logo states
  const [logoMode, setLogoMode] = useState<"Symbol" | "Monogram" | "Wordmark" | "Responsive">("Symbol");
  const [logoGrid, setLogoGrid] = useState(true);
  const [logoDarkCanvas, setLogoDarkCanvas] = useState(true);

  // 02 Branding states
  const [brandGrid, setBrandGrid] = useState(true);
  const [brandLockup, setBrandLockup] = useState<"Primary" | "Icon Mark" | "Editorial">("Primary");
  const [brandSwatch, setBrandSwatch] = useState(BRANDING_SWATCHES[2]);

  // 03 Graphic states
  const [posterIdx, setPosterIdx] = useState(0);

  // 04 Apparel states
  const [garmentFront, setGarmentFront] = useState(false);
  const [garmentSpec, setGarmentSpec] = useState<"hoodie" | "tee">("hoodie");

  // 05 UI/UX states
  const [uiDevice, setUiDevice] = useState<"Mobile" | "Tablet" | "Desktop">("Desktop");

  // 06 Web Design states
  const [webViewport, setWebViewport] = useState<"1440px" | "768px" | "375px">("1440px");

  // 07 Web Dev states
  const [devTab, setDevTab] = useState<"tokens" | "react" | "live">("live");
  const [sheenOn, setSheenOn] = useState(true);
  const [runtimeCount, setRuntimeCount] = useState(1);

  const displayId = hoveredId ?? activeId;
  const stageItem: DisciplineItem =
    DISCIPLINES.find((d) => d.id === displayId) ?? DISCIPLINES[0];
  const isPreviewing = Boolean(hoveredId && hoveredId !== activeId);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-ny * 3.5).toFixed(2)), ry: Number((nx * 4.5).toFixed(2)) });
  };

  return (
    <section
      id="services"
      className="relative z-20 bg-[var(--surface-light)] text-[var(--ink)] border-b border-black/10"
    >
      {/* Oversized Edge-to-Edge Wordmark Transition + AVORA WHAT I DO Header */}
      <div className="max-w-[1740px] mx-auto px-4 md:px-10 pt-16 pb-10">
        <h2 className="type-display font-semibold tracking-[-0.075em] leading-[0.82] text-[18vw] xl:text-[14rem] text-[var(--ink)] lowercase select-none mb-6">
          services
        </h2>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-black/10 pt-8 relative">
          <span className="absolute -top-[1px] left-0 w-10 h-[2px] bg-[var(--accent)]" />
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] block mb-3">
              Capability Demonstrations // What AVORA Can Create
            </span>
            <SplitBlurHeading
              text="WHAT I DO."
              className="type-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.055em] leading-none text-[var(--ink)]"
            />
          </div>
          <div className="max-w-md text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            <span className="font-medium text-[var(--ink)]">
              Design, develop and everything in between.
            </span>{" "}
            Hover or select a discipline below to transform the studio stage with live geometry,
            swatches, blueprints, and responsive interfaces.
          </div>
        </div>
      </div>

      {/* =====================================================================
          AVORA 2-COLUMN STICKY 3D INTERACTIVE STAGE ARCHITECTURE
      ===================================================================== */}
      <div className="max-w-[1740px] mx-auto px-4 md:px-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: 7 Interactive Accordion Discipline Cards */}
          <div
            className="lg:col-span-5 flex flex-col space-y-2"
            onMouseLeave={() => setHoveredId(null)}
          >
            {DISCIPLINES.map((item) => {
              const isActive = item.id === activeId;
              const isHovered = item.id === hoveredId && !isActive;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(item.id);
                    }
                  }}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 border cursor-pointer ${
                    isActive
                      ? "bg-surface-card border-accent/45 shadow-md translate-x-1 ring-1 ring-accent/15"
                      : isHovered
                        ? "bg-surface-card/90 border-black/15 shadow-sm translate-x-0.5"
                        : "bg-transparent border-transparent hover:bg-surface-card/65 hover:border-black/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-mono font-bold tracking-wider transition-colors ${
                          isActive ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div>
                        <h3 className="type-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-muted)] mt-1">{item.subtitle}</p>

                        {(isHovered || isActive) && (
                          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            <span>{item.tag}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`shrink-0 mt-1 transition-transform duration-300 ${
                        isActive
                          ? "text-[var(--ink)] translate-x-1 rotate-90"
                          : isHovered
                            ? "text-[var(--ink)] translate-x-0.5"
                            : "text-black/30"
                      }`}
                    />
                  </div>

                  {/* Expanded Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-black/10 space-y-3">
                          <p className="text-xs text-ink/80 leading-relaxed">
                            {item.description}
                          </p>
                          <div className="grid grid-cols-1 gap-1.5 pt-1">
                            {item.bullets.map((b) => (
                              <div
                                key={b}
                                className="flex items-center gap-2 text-[11px] font-mono text-[var(--ink-muted)]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onJumpConsultation(item.consultationKey);
                              }}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer"
                            >
                              <span>{item.ctaLabel.replace(" ↗", "")}</span>
                              <ArrowUpRight size={13} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Sticky Pinned 3D Interactive Studio Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-3 [perspective:1200px]">
            {/* Top Status Bar */}
            <div className="rounded-xl bg-surface-card/85 backdrop-blur-sm border border-black/10 px-4 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink)]">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span>
                  {isPreviewing ? "PREVIEWING" : "ACTIVE DISCIPLINE"} // {stageItem.title}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                Interactive Studio Canvas
              </span>
            </div>

            {/* Pointer-Reactive 3D Stage Card */}
            <motion.div
              onMouseMove={handleStageMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.6 }}
              className="w-full min-h-[520px] [transform-style:preserve-3d]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={stageItem.id}
                  initial={{ opacity: 0, y: 14, rotateX: 4, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, rotateX: -3, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#d9d9d9] bg-surface-card shadow-sm overflow-hidden min-h-[520px] flex flex-col justify-between"
                >
                  {/* =====================================================
                      STAGE 01: LOGO DESIGN
                  ===================================================== */}
                  {stageItem.id === "logo" && (
                    <div
                      className={`p-6 sm:p-8 flex-1 flex flex-col justify-between transition-colors duration-300 ${
                        logoDarkCanvas
                          ? "bg-[var(--surface-dark)] text-white"
                          : "bg-surface-card text-[var(--ink)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider opacity-85">
                          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                          <span>MATHEMATICAL LOGO CONSTRUCTION</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setLogoGrid((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-current/20 px-3 py-1.5 font-mono text-[10px] uppercase hover:border-[var(--accent)] cursor-pointer"
                          >
                            <Grid size={12} />
                            Grid: {logoGrid ? "Active" : "Off"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setLogoDarkCanvas((v) => !v)}
                            aria-label="Toggle Black and White Contrast"
                            className="rounded-lg border border-current/20 p-1.5 hover:border-[var(--accent)] cursor-pointer"
                          >
                            {logoDarkCanvas ? <Sun size={14} /> : <Moon size={14} />}
                          </button>
                        </div>
                      </div>

                      <div className="relative my-5 h-[310px] rounded-2xl border border-current/15 flex items-center justify-center overflow-hidden p-5">
                        {logoGrid && (
                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25">
                            <div className="w-60 h-60 rounded-full border border-dashed border-current" />
                            <div className="absolute w-40 h-40 rounded-full border border-current/60" />
                            <div className="absolute inset-x-0 h-[1px] bg-current/40" />
                            <div className="absolute inset-y-0 w-[1px] bg-current/40" />
                          </div>
                        )}

                        {logoMode === "Symbol" && (
                          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                            <svg viewBox="0 0 120 120" className="w-36 h-36 stroke-current fill-none">
                              <circle cx="60" cy="60" r="46" strokeWidth="1" strokeDasharray="4 4" />
                              <polygon points="60,16 100,92 20,92" stroke="var(--accent)" strokeWidth="3" />
                              <circle cx="60" cy="66" r="16" strokeWidth="2" />
                            </svg>
                            <div className="hidden sm:block w-36 h-36 rounded-xl overflow-hidden border border-current/20 shadow-md">
                              <img
                                src="/images/service-logo.jpg"
                                alt="Logo Geometry Kit"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        )}

                        {logoMode === "Monogram" && (
                          <div className="relative z-10 text-center">
                            <div className="font-sans font-bold text-6xl tracking-[-0.08em]">
                              A<span className="text-[var(--accent)]">\</span>V
                            </div>
                            <div className="font-mono text-[10px] opacity-60 mt-2 uppercase">
                              Optical Serif & Sans Monogram
                            </div>
                          </div>
                        )}

                        {logoMode === "Wordmark" && (
                          <div className="relative z-10 text-center">
                            <div className="font-sans font-semibold text-4xl sm:text-5xl tracking-[0.22em]">
                              AVORA
                            </div>
                            <div className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)] mt-2">
                              STUDIO ATELIER
                            </div>
                          </div>
                        )}

                        {logoMode === "Responsive" && (
                          <div className="relative z-10 w-full max-w-md space-y-2.5">
                            <div className="rounded-xl border border-current/15 bg-current/[0.04] px-4 py-3 flex items-center justify-between">
                              <span className="font-sans font-semibold text-lg tracking-tight">AVORA</span>
                              <span className="font-mono text-[10px] text-[var(--accent)]">
                                Desktop Flagship Lockup
                              </span>
                            </div>
                            <div className="rounded-xl border border-current/15 bg-current/[0.04] px-4 py-2.5 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded bg-[var(--accent)] text-white text-[10px] font-bold flex items-center justify-center">
                                  A
                                </span>
                                <span className="font-sans font-medium text-sm">AVORA</span>
                              </div>
                              <span className="font-mono text-[10px] opacity-70">
                                Tablet / Mobile Header
                              </span>
                            </div>
                            <div className="rounded-xl border border-current/15 bg-current/[0.04] px-4 py-2.5 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded border border-current/25 text-[10px] font-bold flex items-center justify-center">
                                  A
                                </span>
                                <span className="w-4 h-4 rounded bg-[var(--accent)] text-white text-[9px] font-bold flex items-center justify-center">
                                  A
                                </span>
                              </div>
                              <span className="font-mono text-[10px] opacity-70">
                                32px & 16px Favicon / PWA
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-4 gap-2">
                          {(["Symbol", "Monogram", "Wordmark", "Responsive"] as const).map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setLogoMode(tab)}
                              className={`py-2 px-2 rounded-xl font-mono text-[11px] border transition-colors cursor-pointer ${
                                logoMode === tab
                                  ? logoDarkCanvas
                                    ? "bg-white text-[var(--ink)] border-white font-semibold"
                                    : "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)] font-semibold"
                                  : "border-current/15 opacity-75 hover:opacity-100"
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase opacity-60">
                          <span>GRID: GOLDEN RATIO • KERNING: OPTICAL</span>
                          <span>VECTOR SVG / PDF READY</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 02: BRANDING
                  ===================================================== */}
                  {stageItem.id === "branding" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface-card">
                      <div className="flex items-center justify-between pb-4 border-b border-black/10">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            BRAND IDENTITY ARCHITECTURE SYSTEM
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            Typography, Lockups & Color Tokens
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBrandGrid((v) => !v)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase border cursor-pointer ${
                            brandGrid
                              ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                              : "border-black/15 text-[var(--ink-muted)]"
                          }`}
                        >
                          {brandGrid ? "Grid Active" : "Grid Off"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 my-5 items-stretch">
                        <div
                          className="md:col-span-7 relative rounded-2xl border border-black/10 p-6 flex flex-col justify-between min-h-[250px] overflow-hidden transition-colors"
                          style={{
                            backgroundColor: brandSwatch.hex,
                            color: brandSwatch.hex === "#f6f5f2" ? "#23262e" : "#fdfcfb",
                          }}
                        >
                          {brandGrid && (
                            <div
                              className="absolute inset-0 pointer-events-none opacity-20"
                              style={{
                                backgroundImage:
                                  "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                                backgroundSize: "24px 24px",
                              }}
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase opacity-75">
                            <span>{brandLockup} LOCKUP</span>
                            <span>{brandSwatch.name}</span>
                          </div>
                          <div className="relative z-10 my-auto text-center py-4">
                            {brandLockup === "Primary" && (
                              <div className="font-sans font-semibold text-4xl tracking-[-0.06em]">
                                AVORA<sup className="text-xs ml-0.5">®</sup>
                              </div>
                            )}
                            {brandLockup === "Icon Mark" && (
                              <div className="inline-flex w-16 h-16 rounded-2xl border-2 border-current items-center justify-center font-sans font-bold text-2xl">
                                A®
                              </div>
                            )}
                            {brandLockup === "Editorial" && (
                              <div className="font-mono text-xl uppercase tracking-[0.28em]">
                                ATELIER / 2026
                              </div>
                            )}
                          </div>
                          <div className="relative z-10 inline-flex w-fit rounded-lg bg-black/25 backdrop-blur-sm px-2.5 py-1 font-mono text-[9px] text-white">
                            X: 144.00 / Y: 72.00 • Φ 1.618033
                          </div>
                        </div>

                        <div className="md:col-span-5 flex flex-col justify-between gap-4">
                          <div className="h-28 rounded-xl overflow-hidden border border-black/10">
                            <img
                              src="/images/service-branding.jpg"
                              alt="Brand Stationery"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] mb-2">
                              Select Wordmark Lockup
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {(["Primary", "Icon Mark", "Editorial"] as const).map((lk) => (
                                <button
                                  key={lk}
                                  type="button"
                                  onClick={() => setBrandLockup(lk)}
                                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[10px] border cursor-pointer ${
                                    brandLockup === lk
                                      ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                      : "border-black/12 text-[var(--ink)]"
                                  }`}
                                >
                                  {lk}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] mb-2">
                              Harmonic Swatch Specification
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                              {BRANDING_SWATCHES.map((sw) => (
                                <button
                                  key={sw.hex}
                                  type="button"
                                  onClick={() => setBrandSwatch(sw)}
                                  title={sw.name}
                                  className={`h-9 rounded-lg border transition-transform hover:-translate-y-0.5 cursor-pointer ${
                                    brandSwatch.hex === sw.hex
                                      ? "ring-2 ring-[var(--accent)] border-black/25"
                                      : "border-black/15"
                                  }`}
                                  style={{ backgroundColor: sw.hex }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] border-t border-black/10 pt-3 flex justify-between">
                        <span>PANTONE / HEX / CMYK SPEC</span>
                        <span>EDITABLE CANVA + ILLUSTRATOR SYSTEM</span>
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 03: GRAPHIC DESIGN
                  ===================================================== */}
                  {stageItem.id === "graphic" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface-card">
                      <div className="flex items-center justify-between pb-4 border-b border-black/10">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            EXPERIMENTAL PRINT & EDITORIAL POSTER STUDIO
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            {GRAPHIC_POSTERS[posterIdx].edition} — {GRAPHIC_POSTERS[posterIdx].title}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                          3:4 RATIO GRID
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 my-5 items-center">
                        <div className="sm:col-span-6 flex justify-center">
                          <div
                            className={`relative w-full max-w-[240px] aspect-[3/4] rounded-2xl border border-black/15 p-5 flex flex-col justify-between overflow-hidden shadow-lg ${GRAPHIC_POSTERS[posterIdx].bg}`}
                          >
                            <img
                              src="/images/service-graphic.jpg"
                              alt="Editorial Print Artwork"
                              className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity pointer-events-none"
                            />
                            <div className="relative z-10 flex justify-between font-mono text-[9px] opacity-75">
                              <span>{GRAPHIC_POSTERS[posterIdx].edition}</span>
                              <span>300 DPI</span>
                            </div>
                            <div className="relative z-10 my-auto">
                              <div className={`font-mono text-[10px] ${GRAPHIC_POSTERS[posterIdx].accent}`}>
                                {GRAPHIC_POSTERS[posterIdx].loc}
                              </div>
                              <div className="type-display text-2xl font-bold tracking-tight leading-none mt-1">
                                {GRAPHIC_POSTERS[posterIdx].title}
                              </div>
                              <div className="font-mono text-[9px] opacity-80 mt-2">
                                {GRAPHIC_POSTERS[posterIdx].sub}
                              </div>
                            </div>
                            <div className="relative z-10 h-2 w-full tex-barcode-dark opacity-65" />
                          </div>
                        </div>

                        <div className="sm:col-span-6 space-y-3">
                          <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                            Browse Experimental Artworks:
                          </div>
                          {GRAPHIC_POSTERS.map((p, idx) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setPosterIdx(idx)}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                                posterIdx === idx
                                  ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                  : "bg-[var(--surface-light)] text-[var(--ink)] border-black/10 hover:border-accent/40"
                              }`}
                            >
                              <div className="font-mono text-[10px] text-[var(--accent)]">
                                POST {p.id} · {p.edition}
                              </div>
                              <div className="font-semibold text-sm mt-0.5">{p.title}</div>
                              <div className="text-[11px] opacity-70">{p.loc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] border-t border-black/10 pt-3 flex justify-between">
                        <span>CANVA • PHOTOSHOP • ILLUSTRATOR</span>
                        <span>EXHIBITION & SOCIAL READY</span>
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 04: APPAREL (With True 3D Flip Flow!)
                  ===================================================== */}
                  {stageItem.id === "apparel" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface-card">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/10">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            STREETWEAR CAPSULE & GARMENT SPECIFICATION
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            {garmentSpec === "hoodie"
                              ? "480 GSM Double-Faced Cotton"
                              : "300 GSM Combed Ring-Spun Cotton"}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setGarmentFront((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-dark)] text-white px-3 py-1.5 font-mono text-[10px] uppercase hover:bg-[var(--accent)] transition-colors cursor-pointer"
                        >
                          <RotateCw size={12} />
                          {garmentFront ? "Flip to Back View" : "Flip to Front View"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 my-5 items-center">
                        {/* 3D Flipping Garment Spec Card */}
                        <div className="sm:col-span-6 [perspective:1100px] flex justify-center">
                          <motion.div
                            animate={{ rotateY: garmentFront ? 180 : 0 }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full max-w-[260px] h-[300px] [transform-style:preserve-3d]"
                          >
                            {/* Back Graphic View */}
                            <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl bg-[#1f2229] text-white border border-black/15 p-5 flex flex-col justify-between overflow-hidden shadow-xl">
                              <img
                                src="/images/showcase-apparel.jpg"
                                alt="Apparel Silhouette"
                                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                              />
                              <div className="relative z-10 flex justify-between font-mono text-[9px] text-white/75">
                                <span>AVORA HEAVY ATELIER</span>
                                <span className="text-[var(--accent)]">SIZE: 02 (L)</span>
                              </div>
                              <div className="relative z-10 my-auto text-center space-y-2 border-y border-white/15 py-4">
                                <div className="font-mono text-[10px] text-[var(--accent)]">
                                  AVORA // VOL 04
                                </div>
                                <div className="font-sans text-2xl font-bold tracking-tight">
                                  IDEA → FORM
                                </div>
                                <div className="font-mono text-[9px] text-white/70">
                                  48°51&apos;24&quot;N 2°21&apos;07&quot;E
                                </div>
                              </div>
                              <div className="relative z-10 space-y-1 font-mono text-[9px] text-white/75">
                                <div>High-Density Silicone Puff Print (350 Micron)</div>
                                <div className="flex justify-between text-[var(--accent)]">
                                  <span>WOVEN DAMASK HEM TAG</span>
                                  <span>100% ORGANIC</span>
                                </div>
                              </div>
                            </div>

                            {/* Front View */}
                            <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-[#262a33] text-white border border-black/15 p-5 flex flex-col justify-between shadow-xl">
                              <div className="flex justify-between font-mono text-[9px] text-white/75">
                                <span>FRONT CHEST SPEC</span>
                                <span className="text-[var(--accent)]">BOXY CUT</span>
                              </div>
                              <div className="my-auto text-center space-y-3">
                                <div className="inline-block border border-white/25 px-4 py-2 font-sans font-bold tracking-[0.2em] text-xl">
                                  AVORA
                                </div>
                                <div className="font-mono text-[10px] text-white/70">
                                  CHEST SCREEN PRINT // HIGH-DENSITY PUFF INK
                                </div>
                              </div>
                              <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 text-center font-mono text-[9px] text-white/75">
                                CUSTOM WOVEN NECK LABEL + TYVEK SIZE TAG
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        <div className="sm:col-span-6 space-y-3">
                          <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                            Select Garment Silhouette:
                          </div>
                          {[
                            {
                              id: "hoodie" as const,
                              title: "480 GSM Hoodie",
                              desc: "Drop-shoulder boxy fit · Double-hooded brushed fleece · Silicone puff separation",
                            },
                            {
                              id: "tee" as const,
                              title: "300 GSM Boxy Tee",
                              desc: "Heavyweight combed ring-spun · Thick 1.2\" collar rib · Discharge water-based print",
                            },
                          ].map((g) => (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() => setGarmentSpec(g.id)}
                              className={`w-full text-left p-4 rounded-xl border cursor-pointer transition-colors ${
                                garmentSpec === g.id
                                  ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                  : "bg-[var(--surface-light)] text-[var(--ink)] border-black/10"
                              }`}
                            >
                              <div className="font-mono text-[11px] text-[var(--accent)]">{g.title}</div>
                              <div className="text-xs opacity-80 mt-1">{g.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] border-t border-black/10 pt-3 flex justify-between">
                        <span>PRODUCTION TECH PACKS</span>
                        <span>READY FOR SCREENPRINTING</span>
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 05: UI/UX
                  ===================================================== */}
                  {stageItem.id === "uiux" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface-card">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/10">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            DIGITAL PRODUCT DESIGN SYSTEM & INTERACTIVE PROTOTYPES
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            MUSIVO STUDIO DASHBOARD
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {(
                            [
                              { id: "Mobile", icon: Smartphone },
                              { id: "Tablet", icon: Tablet },
                              { id: "Desktop", icon: Monitor },
                            ] as const
                          ).map((dv) => {
                            const Icon = dv.icon;
                            return (
                              <button
                                key={dv.id}
                                type="button"
                                onClick={() => setUiDevice(dv.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[10px] border cursor-pointer ${
                                  uiDevice === dv.id
                                    ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                    : "border-black/15 text-[var(--ink-muted)]"
                                }`}
                              >
                                <Icon size={11} />
                                {dv.id}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="my-5 flex justify-center">
                        <div
                          className={`rounded-2xl bg-[var(--surface-dark)] text-white border border-black/15 p-5 transition-all duration-300 space-y-4 ${
                            uiDevice === "Desktop"
                              ? "w-full"
                              : uiDevice === "Tablet"
                                ? "w-4/5"
                                : "w-64"
                          }`}
                        >
                          <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px]">
                            <span className="text-[var(--accent)]">app.musivo.design/system/components</span>
                            <span className="text-[#81ff28]">Live Engine 48kHz</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                              <div className="font-mono text-[9px] text-white/60">DAILY ACTIVE LISTENERS</div>
                              <div className="text-2xl font-semibold mt-1">128,420</div>
                            </div>
                            <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                              <div className="font-mono text-[9px] text-white/60">SPATIAL SATURATION</div>
                              <div className="text-2xl font-semibold text-[var(--accent)] mt-1">
                                94.8%
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                            <span className="px-2.5 py-1 rounded bg-white/10">140+ Tokens</span>
                            <span className="px-2.5 py-1 rounded bg-white/10">Haptic Physics</span>
                            <span className="px-2.5 py-1 rounded bg-white/10">Sub-16ms Latency</span>
                          </div>
                          <div className="font-mono text-[10px] text-white/60 pt-2 border-t border-white/10">
                            Figma Tokens ⇄ React Component Sync · --glass-blur-32
                          </div>
                        </div>
                      </div>

                      <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] border-t border-black/10 pt-3 flex justify-between">
                        <span>PROCESS: RESEARCH → WIREFRAME → SYSTEM → INTERFACE → PROTOTYPE</span>
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 06: WEB DESIGN
                  ===================================================== */}
                  {stageItem.id === "webdesign" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface-card">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/10">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            EDITORIAL WEB ARCHITECTURE & RESPONSIVE BREAKPOINTS
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            Asymmetric Pacing & Fluid Grids
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {(["1440px", "768px", "375px"] as const).map((bp) => (
                            <button
                              key={bp}
                              type="button"
                              onClick={() => setWebViewport(bp)}
                              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] border cursor-pointer ${
                                webViewport === bp
                                  ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                  : "border-black/15 text-[var(--ink-muted)]"
                              }`}
                            >
                              {bp}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="my-5 flex justify-center">
                        <div
                          className={`rounded-2xl border border-black/15 bg-[#191c22] text-white overflow-hidden transition-all duration-300 shadow-lg ${
                            webViewport === "1440px"
                              ? "w-full"
                              : webViewport === "768px"
                                ? "w-3/4"
                                : "w-64"
                          }`}
                        >
                          <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between font-mono text-[9px] text-white/60">
                            <span>https://vitbites-botanicals.com</span>
                            <span>{webViewport}</span>
                          </div>
                          <div className="p-5 space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] text-[var(--accent)]">
                                VITBITES // FLAGSHIP
                              </span>
                              <span className="font-mono text-[10px] text-white/60">VOL. 24</span>
                            </div>
                            <div className="text-2xl font-semibold tracking-tight leading-tight">
                              ORGANIC BIO-ACTIVE HARVEST.
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                <div className="font-medium">Daily Balance</div>
                                <div className="text-white/60 mt-0.5">Adaptogen Elixir · $48.00</div>
                              </div>
                              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                <div className="font-medium">Solar Radiance</div>
                                <div className="text-white/60 mt-0.5">Cellular Nectar · $54.00</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)] border-t border-black/10 pt-3">
                        LIVESTREAM: DESIGN → INTERACTION → RESPONSIVE → FINAL WEBSITE
                      </div>
                    </div>
                  )}

                  {/* =====================================================
                      STAGE 07: WEB DEVELOPMENT
                  ===================================================== */}
                  {stageItem.id === "webdev" && (
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[var(--surface-dark)] text-white">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/12">
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                            DESIGN → CODE → LIVING INTERACTIVE EXPERIENCE
                          </div>
                          <div className="text-lg font-semibold mt-0.5">
                            120Hz React / WebGL Runtime
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {(
                            [
                              { id: "tokens", label: "01 Tokens" },
                              { id: "react", label: "02 React / TS" },
                              { id: "live", label: "03 Live UI" },
                            ] as const
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setDevTab(tab.id)}
                              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] border cursor-pointer ${
                                devTab === tab.id
                                  ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                                  : "border-white/20 text-white/75"
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="my-5">
                        {devTab === "tokens" && (
                          <pre className="rounded-xl bg-black/50 border border-white/15 p-5 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed">
{`// design-tokens.json
{
  "surfaceLight": "#f6f5f2",
  "surfaceSlate": "#1f2229",
  "accentCoral": "#ec745c",
  "glassRefraction": 0.96,
  "motionSpring": { "stiffness": 180, "damping": 20 }
}`}
                          </pre>
                        )}

                        {devTab === "react" && (
                          <pre className="rounded-xl bg-black/50 border border-white/15 p-5 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed">
{`// InteractiveGlassWidget.tsx
export function InteractiveGlassWidget() {
  const [active, setActive] = useState(1);
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="glass-card">
      <span>{active} Active Experiences</span>
    </motion.div>
  );
}`}
                          </pre>
                        )}

                        {devTab === "live" && (
                          <div className="relative rounded-2xl bg-surface-card text-[var(--ink)] p-6 overflow-hidden shadow-2xl space-y-5">
                            {sheenOn && (
                              <motion.div
                                initial={{ x: "-120%" }}
                                animate={{ x: "220%" }}
                                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12"
                              />
                            )}
                            <div className="relative z-10 flex items-center justify-between">
                              <span className="font-mono text-[11px] uppercase text-[var(--accent)]">
                                FUNCTIONAL UI // LIVE STATE
                              </span>
                              <button
                                type="button"
                                onClick={() => setSheenOn((s) => !s)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/5 border border-black/10 font-mono text-[10px] cursor-pointer"
                              >
                                <Sparkles size={11} className="text-[var(--accent)]" />
                                Sheen: {sheenOn ? "On" : "Off"}
                              </button>
                            </div>
                            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <div className="font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                                  Interaction Metric
                                </div>
                                <div className="text-3xl font-semibold tabular-nums mt-0.5">
                                  {String(runtimeCount).padStart(2, "0")} Active Experiences
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setRuntimeCount((c) => c + 1)}
                                  className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white font-mono text-[11px] uppercase cursor-pointer"
                                >
                                  Increment State
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setRuntimeCount(1)}
                                  className="px-3 py-2 rounded-xl border border-black/15 font-mono text-[11px] uppercase cursor-pointer inline-flex items-center gap-1"
                                >
                                  <RefreshCw size={11} />
                                  Reset
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="font-mono text-[10px] uppercase text-white/60 border-t border-white/10 pt-3">
                        PIPELINE: DESIGN FILE → COMPONENTS → CODE → INTERACTION → LIVE EXPERIENCE
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tall Repeating Vertical-Line Barcode Transition Band */}
      <div className="w-full h-44 md:h-56 tex-barcode-tall border-t border-black/10" />
    </section>
  );
}
