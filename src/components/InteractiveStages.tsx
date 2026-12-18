

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Frame,
  Layers,
  Monitor,
  Palette,
  PenTool,
  Shirt,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import {
  CONSULTATION_DISCIPLINES,
  COUNTRY_CODES,
  DisciplineItem,
  TOOLKIT_INSTRUMENTS,
} from "@/data/avoraData";
import { CoralSlotButton } from "./MotionPrimitives";

async function submitConsultationToApi(payload: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceName: string;
  serviceKey: string;
  serviceData: Record<string, unknown>;
  budget?: string;
  deadline?: string;
  meetingPreference?: string;
}): Promise<{ ok: boolean; viaApi: boolean; error?: string }> {
  try {
    const res = await fetch("/api/consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, _hp: "" }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      return { ok: true, viaApi: true };
    }
    if (res.status >= 400 && res.status < 500 && res.status !== 404 && res.status !== 405 && data.error) {
      return { ok: false, viaApi: true, error: String(data.error) };
    }
  } catch {
    // Fallback to client-side email brief when hosted as static assets
  }
  return { ok: true, viaApi: false };
}

/**
 * Topic-matched visual frame for disciplines/packages (used for UI/UX, Web Design, Web Dev)
 * so every section card displays an authentic, domain-specific graphic rather than generic stock.
 */
export function DisciplineVisualFrame({
  visualType,
  image,
  alt,
  className = "h-52",
}: {
  visualType?: "image" | "uiux" | "webdesign" | "webdev";
  image: string;
  alt: string;
  className?: string;
}) {
  if (visualType === "uiux") {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden border border-black/10 bg-[var(--surface-dark)] text-white p-4 flex flex-col justify-between tex-halftone-dark ${className}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-white/60">
          <span>FIGMA // DESIGN TOKENS</span>
          <span className="text-[var(--accent)]">GRID: 8PT</span>
        </div>
        <div className="grid grid-cols-12 gap-2.5 my-auto py-2">
          <div className="col-span-7 rounded-xl bg-white/8 border border-white/15 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-12 h-2 rounded bg-white/80" />
              <span className="w-4 h-4 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="h-9 rounded-lg bg-white/10 border border-white/10 p-1.5">
                <div className="w-6 h-1.5 rounded bg-[var(--accent)]" />
              </div>
              <div className="h-9 rounded-lg bg-white/10 border border-white/10 p-1.5">
                <div className="w-8 h-1.5 rounded bg-white/60" />
              </div>
            </div>
          </div>
          <div className="col-span-5 rounded-xl bg-black/70 border border-white/20 p-2.5 flex flex-col justify-between">
            <div className="w-8 h-1 rounded bg-white/40 mx-auto" />
            <div className="space-y-1.5">
              <div className="h-2 rounded bg-white/25 w-full" />
              <div className="h-2 rounded bg-white/15 w-3/4" />
            </div>
            <div className="h-5 rounded-full bg-[var(--accent)] flex items-center justify-center font-mono text-[8px]">
              PROTOTYPE
            </div>
          </div>
        </div>
        <div className="flex gap-1.5 font-mono text-[9px] text-white/65">
          <span className="px-2 py-0.5 rounded bg-white/10">iOS</span>
          <span className="px-2 py-0.5 rounded bg-white/10">SAAS UI</span>
          <span className="px-2 py-0.5 rounded bg-accent/25 text-[var(--accent)]">COMPONENTS</span>
        </div>
      </div>
    );
  }

  if (visualType === "webdesign") {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden border border-black/10 bg-[#0d0e11] text-white p-4 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[9px] text-white/55">1440PX • 768PX • 375PX</span>
        </div>
        <div className="my-auto grid grid-cols-12 gap-3 items-center py-2">
          <div className="col-span-7 space-y-2">
            <div className="font-mono text-[9px] text-[var(--accent)]">VITBITES // EDITORIAL</div>
            <div className="text-sm font-semibold leading-tight tracking-tight">
              Asymmetric Flagship Layout
            </div>
            <div className="flex gap-2 pt-1">
              <span className="px-2 py-1 rounded bg-[var(--accent)] font-mono text-[8px]">EXPLORE</span>
              <span className="px-2 py-1 rounded border border-white/20 font-mono text-[8px]">
                GRID
              </span>
            </div>
          </div>
          <div className="col-span-5 h-24 rounded-xl overflow-hidden border border-white/15">
            <img src="/images/service-graphic.jpg" alt={alt} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="h-2 w-full tex-barcode-dark opacity-70" />
      </div>
    );
  }

  if (visualType === "webdev") {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden border border-black/10 bg-[#0a0a0c] text-white p-4 flex flex-col justify-between ${className}`}
      >
        <img
          src="/images/ribbon-dark.jpg"
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        />
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="text-[var(--accent)]">NEXT.JS + THREE.JS</span>
          <span className="text-[#81ff28]">120 FPS</span>
        </div>
        <div className="relative z-10 my-auto rounded-xl bg-black/75 backdrop-blur-sm border border-white/15 p-3 font-mono text-[10px] leading-relaxed text-white/85">
          <div>
            <span className="text-[var(--accent)]">const</span> scene ={" "}
            <span className="text-[#62b9c4]">new</span> THREE.Scene();
          </div>
          <div>
            <span className="text-[var(--accent)]">export</span>{" "}
            <span className="text-[#62b9c4]">default</span>{" "}
            <span className="text-white">AvoraRuntime</span>;
          </div>
        </div>
        <div className="relative z-10 flex justify-between font-mono text-[9px] text-white/70">
          <span>TYPESCRIPT • LENIS • TAILWIND</span>
          <span>99+ VITALS</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl overflow-hidden border border-black/10 bg-[var(--surface-muted)] ${className}`}>
      <img src={image} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

export function DisciplineStageModal({
  discipline,
  onClose,
  onStartConsultation,
}: {
  discipline: DisciplineItem | null;
  onClose: () => void;
  onStartConsultation: (consultationKey: string) => void;
}) {
  const [logoMode, setLogoMode] = useState<"Symbol" | "Monogram" | "Wordmark" | "Responsive">("Symbol");
  const [bwContrast, setBwContrast] = useState(false);
  const [viewport, setViewport] = useState<"1440px" | "768px" | "375px">("1440px");
  const [runtimeCount, setRuntimeCount] = useState(1);

  if (!discipline) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl rounded-3xl bg-[var(--surface-dark)] border border-white/15 text-white overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--accent)]">{discipline.num}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                ACTIVE DISCIPLINE // {discipline.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
            <div className="md:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <div className="font-mono text-[11px] text-[var(--accent)] uppercase mb-2">
                  {discipline.tag}
                </div>
                <h3 className="text-2xl font-semibold tracking-tight mb-3">{discipline.subtitle}</h3>
                <p className="text-sm text-white/75 leading-relaxed mb-4">
                  {discipline.description}
                </p>
                <div className="space-y-1.5">
                  {discipline.bullets.map((b) => (
                    <div key={b} className="text-xs text-white/70 flex items-start gap-2">
                      <span className="text-[var(--accent)] font-mono">+</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <CoralSlotButton
                  label={discipline.ctaLabel}
                  onClick={() => {
                    const key = discipline.consultationKey;
                    onClose();
                    onStartConsultation(key);
                  }}
                  className="w-full"
                />
              </div>
            </div>

            <div
              className={`md:col-span-7 rounded-2xl border p-5 flex flex-col justify-between min-h-[340px] transition-colors ${
                bwContrast
                  ? "bg-white text-[var(--surface-dark)] border-black/15"
                  : "bg-[#0a0a0a] text-white border-white/10 tex-halftone-dark"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-current/10">
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                  INTERACTIVE STUDIO CANVAS
                </span>
                {discipline.id === "logo" && (
                  <button
                    type="button"
                    onClick={() => setBwContrast((v) => !v)}
                    className="font-mono text-[10px] uppercase px-2.5 py-1 rounded border border-current/25 hover:border-[var(--accent)] cursor-pointer"
                  >
                    Toggle Black and White Contrast
                  </button>
                )}
              </div>

              {discipline.id === "logo" ? (
                <div className="my-auto py-4">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {(["Symbol", "Monogram", "Wordmark", "Responsive"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setLogoMode(tab)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase border cursor-pointer ${
                          logoMode === tab
                            ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                            : "border-current/20 opacity-75"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="h-44 rounded-xl border border-dashed border-current/20 flex flex-col items-center justify-center relative">
                    <div className="absolute inset-0 opacity-20 tex-barcode-dark pointer-events-none" />
                    {logoMode === "Symbol" && (
                      <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-current fill-none">
                        <circle cx="50" cy="50" r="38" strokeWidth="1" strokeDasharray="3 3" />
                        <polygon points="50,14 82,78 18,78" stroke="var(--accent)" strokeWidth="2.5" />
                        <circle cx="50" cy="54" r="14" strokeWidth="1.5" />
                      </svg>
                    )}
                    {logoMode === "Monogram" && (
                      <div className="font-sans font-bold text-5xl tracking-[-0.08em]">
                        A<span className="text-[var(--accent)]">\</span>V
                      </div>
                    )}
                    {logoMode === "Wordmark" && (
                      <div className="font-sans font-semibold text-4xl tracking-[-0.06em]">
                        AVORA
                      </div>
                    )}
                    {logoMode === "Responsive" && (
                      <div className="flex items-center gap-6">
                        <span className="font-sans font-semibold text-2xl">AVORA</span>
                        <span className="font-sans font-bold text-xl border border-current/25 px-2 py-1 rounded">
                          A
                        </span>
                        <span className="w-4 h-4 rounded-full bg-[var(--accent)]" />
                      </div>
                    )}
                    <span className="mt-3 font-mono text-[10px] opacity-60">
                      GEOMETRIC PRISM ICONOGRAPHY
                    </span>
                  </div>
                </div>
              ) : discipline.id === "webdesign" ? (
                <div className="my-auto py-4">
                  <div className="flex items-center gap-2 mb-4">
                    {(
                      [
                        { id: "1440px", icon: Monitor },
                        { id: "768px", icon: Tablet },
                        { id: "375px", icon: Smartphone },
                      ] as const
                    ).map((vp) => {
                      const Icon = vp.icon;
                      return (
                        <button
                          key={vp.id}
                          type="button"
                          onClick={() => setViewport(vp.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] border cursor-pointer ${
                            viewport === vp.id
                              ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                              : "border-current/20 opacity-75"
                          }`}
                        >
                          <Icon size={11} />
                          {vp.id}
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-xl border border-white/15 bg-black/60 p-4 flex justify-center">
                    <div
                      className={`rounded-lg border border-white/20 bg-[var(--surface-dark)] p-4 transition-all duration-300 ${
                        viewport === "1440px" ? "w-full" : viewport === "768px" ? "w-3/4" : "w-52"
                      }`}
                    >
                      <div className="font-mono text-[9px] text-[var(--accent)] mb-1">
                        VITBITES // FLAGSHIP VOL. 24 ({viewport})
                      </div>
                      <div className="text-sm font-semibold mb-2">ORGANIC BIO-ACTIVE HARVEST.</div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-white/70">
                        <div className="p-2 rounded bg-white/5 border border-white/10">
                          Daily Balance Adaptogen Elixir $48.00
                        </div>
                        <div className="p-2 rounded bg-white/5 border border-white/10">
                          Solar Radiance Cellular Nectar $54.00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : discipline.id === "webdev" ? (
                <div className="my-auto py-4 space-y-4">
                  <div className="font-mono text-xs text-white/60">
                    PIPELINE: DESIGN FILE → COMPONENTS → CODE → INTERACTION → LIVE EXPERIENCE
                  </div>
                  <div className="rounded-xl border border-white/15 bg-black/50 p-5 flex items-center justify-between">
                    <div>
                      <div className="font-mono text-[10px] text-[var(--accent)] uppercase">
                        LIVE COMPONENT RUNTIME
                      </div>
                      <div className="text-3xl font-semibold tabular-nums mt-1">
                        {String(runtimeCount).padStart(2, "0")} Active Experiences
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setRuntimeCount((c) => c + 1)}
                        className="rounded-lg bg-[var(--accent)] px-3 py-2 font-mono text-[10px] uppercase text-white cursor-pointer"
                      >
                        Increment State
                      </button>
                      <button
                        type="button"
                        onClick={() => setRuntimeCount(1)}
                        className="rounded-lg border border-white/20 px-3 py-2 font-mono text-[10px] uppercase text-white/75 cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="my-auto py-3">
                  <DisciplineVisualFrame
                    visualType={discipline.visualType}
                    image={discipline.image}
                    alt={discipline.title}
                    className="h-52 mb-3"
                  />
                  <div className="font-mono text-[10px] text-white/70">
                    {discipline.stageBadge}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-current/10 font-mono text-[10px] opacity-60">
                {discipline.stageBadge}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function ToolkitExplorer() {
  const [activeId, setActiveId] = useState(TOOLKIT_INSTRUMENTS[0].id);
  const activeTool =
    TOOLKIT_INSTRUMENTS.find((t) => t.id === activeId) ?? TOOLKIT_INSTRUMENTS[0];

  const designTools = TOOLKIT_INSTRUMENTS.filter((t) => t.category === "design");
  const devTools = TOOLKIT_INSTRUMENTS.filter((t) => t.category === "engineering");

  return (
    <div className="space-y-8">
      {/* Featured Instrument Banner */}
      <div className="rounded-2xl border border-accent/35 bg-[#0d0d0e]/90 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            FEATURED INSTRUMENT // CANVA FOR CLIENT AGILITY
          </div>
          <h3 className="text-2xl font-medium tracking-tight text-white mt-1">
            Empowering Clients With Editable Canva Systems.
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setActiveId("canva")}
          className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white font-mono text-xs uppercase hover:bg-[var(--accent-hover)] transition-colors cursor-pointer shrink-0"
        >
          Inspect Canva Workflow
        </button>
      </div>

      {/* Interactive 2-Group Selector + Live Inspector */}
      <div className="rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-bg)] text-[var(--stage-ink)] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="font-mono text-[11px] uppercase text-[var(--stage-ink-muted)] mb-3">
              Design & Visual Brand Systems
            </div>
            <div className="flex flex-wrap gap-2.5">
              {designTools.map((tool) => {
                const isActive = tool.id === activeTool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveId(tool.id)}
                    onMouseEnter={() => setActiveId(tool.id)}
                    className={`rounded-xl px-4 py-2.5 font-mono text-xs uppercase border transition-all cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                        : "bg-[var(--stage-pill)] text-[var(--stage-ink-muted)] border-[var(--stage-border)] hover:border-accent/45 hover:text-[var(--stage-ink)]"
                    }`}
                  >
                    <span>{tool.name}</span>
                    {tool.badge && (
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-black/25 text-white"
                            : "bg-surface-dark/15 text-[var(--stage-ink)]"
                        }`}
                      >
                        {tool.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase text-[var(--stage-ink-muted)] mb-3">
              120Hz Frontend & WebGL Architecture
            </div>
            <div className="flex flex-wrap gap-2.5">
              {devTools.map((tool) => {
                const isActive = tool.id === activeTool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveId(tool.id)}
                    onMouseEnter={() => setActiveId(tool.id)}
                    className={`rounded-xl px-4 py-2.5 font-mono text-xs uppercase border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                        : "bg-[var(--stage-pill)] text-[var(--stage-ink-muted)] border-[var(--stage-border)] hover:border-accent/45 hover:text-[var(--stage-ink)]"
                    }`}
                  >
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-[var(--accent)]">
              VISUAL ATELIER — INSPECTING {activeTool.name}
            </span>
            <Layers size={14} className="text-[var(--stage-ink-muted)]" />
          </div>
          <div className="text-xl font-semibold text-[var(--stage-ink)]">{activeTool.name}</div>
          <div className="font-mono text-xs text-[var(--stage-ink-muted)] mt-0.5 mb-4">{activeTool.role}</div>
          <p className="text-sm text-stage-ink/85 leading-relaxed mb-4">
            {activeTool.implementation}
          </p>
          <div className="pt-3 border-t border-[var(--stage-border)] text-xs text-[var(--stage-ink-muted)]">
            <span className="font-mono text-[var(--accent)] uppercase mr-1.5">Why AVORA selects it:</span>
            {activeTool.whyAvora}
          </div>
        </div>
      </div>
    </div>
  );
}

function ConsultOptionGrid({
  label,
  options,
  selected,
  onToggle,
  cols = 3,
}: {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (opt: string) => void;
  cols?: 3 | 4;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
        {label}
      </div>
      <div
        className={`grid grid-cols-2 ${
          cols === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
        } gap-2.5`}
      >
        {options.map((opt) => {
          const picked = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              className={`group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left text-xs border transition-all cursor-pointer ${
                picked
                  ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)] shadow-sm"
                  : "bg-surface-light/75 text-[var(--ink)] border-black/10 hover:border-black/25 hover:bg-white"
              }`}
            >
              <span className="truncate font-medium">{opt}</span>
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  picked
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-black/15 text-transparent"
                }`}
              >
                <Check size={10} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const DISCIPLINE_ICONS: Record<string, typeof PenTool> = {
  logo: PenTool,
  branding: Layers,
  graphic: Palette,
  apparel: Shirt,
  uiux: Smartphone,
  webdesign: Frame,
  webdev: Code2,
};

const STEP_LABELS = [
  "SCOPE & DISCIPLINE DIRECTION",
  "GOALS & CREATIVE PREFERENCES",
  "TIMELINE & BUDGET",
  "YOUR CONTACT DETAILS",
];

export function ConsultationWizard({
  selectedDisciplineKey,
  onSelectDisciplineKey,
}: {
  selectedDisciplineKey: string;
  onSelectDisciplineKey: (k: string) => void;
}) {
  const activeConfig =
    CONSULTATION_DISCIPLINES.find((c) => c.id === selectedDisciplineKey) ??
    CONSULTATION_DISCIPLINES[0];

  const [consultStep, setConsultStep] = useState(1);
  const [selectedTags, setSelectedTags] = useState<string[]>(["Wordmark", "Symbol / Icon"]);
  const [secondaryTags, setSecondaryTags] = useState<string[]>([]);
  const [brandName, setBrandName] = useState("");
  const [industry, setIndustry] = useState("");
  const [notes, setNotes] = useState("");
  const [meetingType, setMeetingType] = useState("Video Call 30-min");
  const [budgetRange, setBudgetRange] = useState("$3,000 – $6,000");
  const [countryCode, setCountryCode] = useState("+91");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [consultSending, setConsultSending] = useState(false);
  const [consultError, setConsultError] = useState("");
  const [consultSentViaApi, setConsultSentViaApi] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const togglePrimary = (item: string) => {
    setSelectedTags((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const toggleSecondary = (item: string) => {
    setSecondaryTags((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const applyDisciplineDefaults = (id: string) => {
    setConsultStep(1);
    setConsultSubmitted(false);
    setConsultSentViaApi(false);
    setConsultError("");
    setNotes("");
    if (id === "logo") {
      setSelectedTags(["Wordmark", "Symbol / Icon"]);
      setSecondaryTags([]);
    } else if (id === "graphic") {
      setSelectedTags(["Poster", "Social Media System", "Campaign Key Visual"]);
      setSecondaryTags([]);
    } else if (id === "apparel") {
      setSelectedTags([]);
      setSecondaryTags(["Front Chest", "Oversized Back", "Puff Ink / Texture"]);
    } else if (id === "uiux") {
      setSelectedTags(["Web App", "Interactive Dashboard"]);
      setSecondaryTags([]);
    } else if (id === "webdesign") {
      setSelectedTags(["Creative Studio / Portfolio", "Business Flagship", "High-Converting Landing Page"]);
      setSecondaryTags([]);
    } else if (id === "webdev") {
      setSelectedTags(["Custom Web Application", "Interactive WebGL / 3D Experience"]);
      setSecondaryTags(["Figma design ready to build"]);
    } else {
      setSelectedTags([]);
      setSecondaryTags([]);
    }
  };

  useEffect(() => {
    applyDisciplineDefaults(selectedDisciplineKey);
  }, [selectedDisciplineKey]);

  const switchDiscipline = (id: string) => {
    onSelectDisciplineKey(id);
    applyDisciplineDefaults(id);
  };

  return (
    <div className="space-y-8">
      {/* Centered 7 Discipline Pill Selector matching video 00:01 - 00:15 */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {CONSULTATION_DISCIPLINES.map((c) => {
          const active = c.id === activeConfig.id;
          const Icon = DISCIPLINE_ICONS[c.id] ?? Layers;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => switchDiscipline(c.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] transition-all cursor-pointer border ${
                active
                  ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)] shadow-md"
                  : "bg-[var(--surface-card)] text-[var(--ink-muted)] border-black/10 hover:border-black/25 hover:text-[var(--ink)]"
              }`}
            >
              <span className={active ? "text-[var(--accent)]" : "opacity-55"}>{c.num}</span>
              <Icon size={12} className={active ? "text-white" : "opacity-65"} />
              <span>{c.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Centered Calibration Card matching video */}
      <div className="max-w-4xl mx-auto rounded-3xl bg-[var(--surface-card)] border border-black/10 shadow-[0_22px_65px_rgba(0,0,0,0.06)] overflow-hidden">
        {/* Progress Header */}
        <div className="px-6 sm:px-8 py-4 border-b border-black/8 flex flex-wrap items-center justify-between gap-2 bg-black/[0.015]">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span>
              STEP 0{consultStep} OF 04 — {STEP_LABELS[consultStep - 1]}
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
            {consultStep * 25}% COMPLETE
          </span>
        </div>

        <AnimatePresence mode="wait">
          {consultSubmitted ? (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="p-8 sm:p-12 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--accent)] text-white mb-4">
                <Check size={22} />
              </div>
              <h4 className="text-2xl font-semibold text-[var(--ink)]">
                {consultSentViaApi
                  ? `${activeConfig.title} Consultation Sent`
                  : `${activeConfig.title} Consultation Ready`}
              </h4>
              <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto mt-2 mb-6">
                {consultSentViaApi
                  ? `Received for ${clientName || brandName || "your project"}. Kumar Shaurya will respond shortly.`
                  : `Prepared for ${clientName || brandName || "your project"} (${selectedTags.join(", ") || activeConfig.title}).`}
              </p>
              <CoralSlotButton
                label="EMAIL AVORA ↗"
                href={`mailto:kshaurya0708@gmail.com?subject=${encodeURIComponent(
                  `AVORA Consultation: ${activeConfig.title} — ${brandName || "New Inquiry"}`
                )}&body=${encodeURIComponent(
                  `Brand: ${brandName}\nIndustry: ${industry}\nScope: ${[...selectedTags, ...secondaryTags].join(", ")}\nMeeting: ${meetingType}\nBudget: ${budgetRange}\nNotes: ${notes}`
                )}`}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`${activeConfig.id}-${consultStep}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="p-6 sm:p-10 space-y-6"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {activeConfig.tag}
                </div>
                <h3 className="type-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] mt-1">
                  {activeConfig.heading}
                </h3>
              </div>

              {consultStep === 1 && (
                <div className="space-y-6">
                  {activeConfig.id === "logo" && (
                    <>
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                          BRAND NAME & INDUSTRY
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            aria-label="Brand / Studio Name"
                            placeholder="Brand / Studio Name"
                            className="rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                          />
                          <input
                            type="text"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            aria-label="Industry (e.g. Fashion, Tech, Architecture)"
                            placeholder="Industry (e.g. Fashion, Tech, Architecture)"
                            className="rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                          />
                        </div>
                      </div>
                      <ConsultOptionGrid
                        label="PREFERRED LOGO TYPE(S)"
                        options={activeConfig.step1Options}
                        selected={selectedTags}
                        onToggle={togglePrimary}
                      />
                    </>
                  )}

                  {activeConfig.id === "branding" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                            BRAND NAME
                          </label>
                          <input
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            aria-label="Company / Brand"
                            placeholder="Company / Brand"
                            className="w-full rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                            INDUSTRY
                          </label>
                          <input
                            type="text"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            aria-label="e.g. Luxury Retail, SaaS, Hospitality"
                            placeholder="e.g. Luxury Retail, SaaS, Hospitality"
                            className="w-full rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                          BRAND STORY & TARGET AUDIENCE
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          aria-label="Who is this brand for? What's the core narrative?"
                          placeholder="Who is this brand for? What's the core narrative?"
                          className="w-full rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  {activeConfig.id === "graphic" && (
                    <ConsultOptionGrid
                      label="WHAT ARE YOU DESIGNING?"
                      options={activeConfig.step1Options}
                      selected={selectedTags}
                      onToggle={togglePrimary}
                    />
                  )}

                  {activeConfig.id === "apparel" && (
                    <div className="space-y-5">
                      <ConsultOptionGrid
                        label="PRODUCT GARMENT(S)"
                        options={activeConfig.step1Options}
                        selected={selectedTags}
                        onToggle={togglePrimary}
                      />
                      <ConsultOptionGrid
                        label="DESIGN PLACEMENTS & TECHNIQUES"
                        options={activeConfig.step2Options}
                        selected={secondaryTags}
                        onToggle={toggleSecondary}
                        cols={4}
                      />
                    </div>
                  )}

                  {activeConfig.id === "uiux" && (
                    <div className="space-y-5">
                      <ConsultOptionGrid
                        label="PRODUCT TYPE"
                        options={activeConfig.step1Options}
                        selected={selectedTags}
                        onToggle={togglePrimary}
                      />
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                          WHAT PROBLEM DOES THIS PRODUCT SOLVE?
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          aria-label="Describe what the product does and who will use it..."
                          placeholder="Describe what the product does and who will use it..."
                          className="w-full rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {activeConfig.id === "webdesign" && (
                    <div className="space-y-5">
                      <ConsultOptionGrid
                        label="WEBSITE TYPE"
                        options={activeConfig.step1Options}
                        selected={selectedTags}
                        onToggle={togglePrimary}
                      />
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                          WHAT SHOULD THE WEBSITE ACHIEVE?
                        </label>
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          aria-label="e.g. Elevate brand prestige, convert visitors, launch new venture"
                          placeholder="e.g. Elevate brand prestige, convert visitors, launch new venture"
                          className="w-full rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {activeConfig.id === "webdev" && (
                    <div className="space-y-5">
                      <ConsultOptionGrid
                        label="PROJECT TYPE"
                        options={activeConfig.step1Options}
                        selected={selectedTags}
                        onToggle={togglePrimary}
                      />
                      <ConsultOptionGrid
                        label="CURRENT DESIGN & ASSET STATUS"
                        options={activeConfig.step2Options}
                        selected={secondaryTags}
                        onToggle={toggleSecondary}
                      />
                    </div>
                  )}
                </div>
              )}

              {consultStep === 2 && (
                <ConsultOptionGrid
                  label={activeConfig.step2Label}
                  options={activeConfig.step2Options}
                  selected={secondaryTags}
                  onToggle={toggleSecondary}
                />
              )}

              {consultStep === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                      Meeting Preference
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["Video Call 30-min", "Audio Call", "Chat / Message", "Email Roadmap", "No Meeting Yet"].map(
                        (m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMeetingType(m)}
                            className={`px-3 py-2 rounded-xl text-xs border cursor-pointer ${
                              meetingType === m
                                ? "bg-[var(--surface-dark)] text-white border-[var(--surface-dark)]"
                                : "bg-[var(--surface-light)] text-[var(--ink)] border-black/12"
                            }`}
                          >
                            {m}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                      Budget Allocation
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "< $3,000",
                        "$3,000 – $6,000",
                        "$6,000 – $12,000",
                        "$12,000+",
                        "Flexible / To Be Scoped",
                      ].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudgetRange(b)}
                          className={`px-3 py-2 rounded-xl text-xs border cursor-pointer ${
                            budgetRange === b
                              ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                              : "bg-[var(--surface-light)] text-[var(--ink)] border-black/12"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {consultStep === 4 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        setConsultError("");
                      }}
                      aria-label="Full Name"
                      placeholder="Full Name"
                      className="rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => {
                        setClientEmail(e.target.value);
                        setConsultError("");
                      }}
                      aria-label="Email Address"
                      placeholder="Email Address"
                      className="rounded-xl border border-black/12 bg-[var(--surface-light)] px-4 py-3 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <div className="flex rounded-xl border border-black/12 bg-[var(--surface-light)] overflow-hidden">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent px-3 py-3 font-mono text-xs text-[var(--ink)] border-r border-black/10 focus:outline-none"
                      >
                        {COUNTRY_CODES.map((cc) => (
                          <option key={`${cc.flag}-${cc.label}`} value={cc.code}>
                            {cc.flag} {cc.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => {
                          setClientPhone(e.target.value);
                          setConsultError("");
                        }}
                        aria-label="Phone Number"
                        placeholder="Phone Number"
                        className="w-full bg-transparent px-3 py-3 text-sm text-[var(--ink)] focus:outline-none"
                      />
                    </div>
                  </div>
                  {consultError && (
                    <div className="font-mono text-xs text-[var(--accent)]">{consultError}</div>
                  )}
                </div>
              )}

              {/* Bottom Controls */}
              <div className="flex items-center justify-between pt-5 border-t border-black/10">
                <button
                  type="button"
                  disabled={consultStep === 1 || consultSending}
                  onClick={() => setConsultStep((s) => Math.max(1, s - 1))}
                  className="font-mono text-xs uppercase text-[var(--ink-muted)] disabled:opacity-35 cursor-pointer"
                >
                  ← Previous
                </button>
                {consultStep < 4 ? (
                  <button
                    type="button"
                    onClick={() => setConsultStep((s) => Math.min(4, s + 1))}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--surface-dark)] px-6 py-3 font-mono text-xs uppercase text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
                  >
                    Continue
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <CoralSlotButton
                    label={consultSending ? "Sending Request..." : activeConfig.cta.replace(" ↗", "")}
                    onClick={async () => {
                      if (consultSending) return;
                      if (!clientName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim()) || clientPhone.replace(/\D/g, "").length < 7) {
                        setConsultError("Please enter your name, valid email, and phone number.");
                        return;
                      }
                      setConsultSending(true);
                      setConsultError("");
                      const res = await submitConsultationToApi({
                        name: clientName.trim(),
                        email: clientEmail.trim(),
                        phone: `${countryCode} ${clientPhone.trim()}`,
                        company: brandName.trim() || undefined,
                        serviceName: activeConfig.title,
                        serviceKey: activeConfig.id,
                        serviceData: {
                          industry,
                          primarySelections: selectedTags,
                          secondarySelections: secondaryTags,
                          notes,
                        },
                        budget: budgetRange,
                        meetingPreference: meetingType,
                      });
                      setConsultSending(false);
                      if (!res.ok) {
                        setConsultError(res.error || "Please check your details and try again.");
                        return;
                      }
                      setConsultSentViaApi(res.viaApi);
                      setConsultSubmitted(true);
                    }}
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProjectOnboardingWizard() {
  const [onboardStep, setOnboardStep] = useState(1);
  const [needChips, setNeedChips] = useState<string[]>(["Website Design", "Interactive 3D Experience"]);
  const [inrBudget, setInrBudget] = useState("₹25K – ₹50K");
  const [timelineOpt, setTimelineOpt] = useState("2 – 4 Weeks");
  const [briefNote, setBriefNote] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [onboardName, setOnboardName] = useState("");
  const [onboardEmail, setOnboardEmail] = useState("");
  const [onboardPhone, setOnboardPhone] = useState("");
  const [onboardCompany, setOnboardCompany] = useState("");
  const [onboardSending, setOnboardSending] = useState(false);
  const [onboardError, setOnboardError] = useState("");
  const [onboardSentViaApi, setOnboardSentViaApi] = useState(false);
  const [onboardSubmitted, setOnboardSubmitted] = useState(false);

  const toggleChip = (item: string) => {
    setNeedChips((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <div className="rounded-3xl bg-[var(--stage-bg)] text-[var(--stage-ink)] border border-[var(--stage-border)] p-6 md:p-10 tex-halftone-dark">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--stage-border)]">
        <div>
          <span className="font-mono text-xs uppercase text-[var(--accent)]">
            PROJECT ONBOARDING
          </span>
          <h3 className="text-3xl md:text-4xl font-medium tracking-[-0.04em] mt-1">
            START A PROJECT.
          </h3>
          <p className="text-sm text-[var(--stage-ink-muted)] mt-1">
            Answer a few quick questions to align on scope, deliverables, timeline and vision.
          </p>
        </div>
        <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-[var(--stage-pill)] text-[var(--stage-ink)] border border-[var(--stage-border)]">
          STEP 0{onboardStep} OF 05 ({onboardStep * 20}%)
        </span>
      </div>

      {onboardSubmitted ? (
        <div className="py-10 text-center">
          <h4 className="text-2xl font-semibold text-[var(--stage-ink)]">
            {onboardSentViaApi ? "Project Brief Sent" : "Project Brief Ready"}
          </h4>
          <p className="text-sm text-[var(--stage-ink-muted)] mt-2 mb-5">
            {onboardSentViaApi
              ? `Delivered to Kumar Shaurya — ${needChips.join(", ")} • ${inrBudget} • ${timelineOpt}`
              : `${needChips.join(", ")} • ${inrBudget} • ${timelineOpt}`}
          </p>
          <CoralSlotButton
            label="SEND PROJECT BRIEF ↗"
            href={`mailto:kshaurya0708@gmail.com?subject=${encodeURIComponent(
              `AVORA Project Brief (${inrBudget} / ${timelineOpt})`
            )}&body=${encodeURIComponent(
              `Needs: ${needChips.join(", ")}\nBudget: ${inrBudget}\nTimeline: ${timelineOpt}\nNotes: ${briefNote}`
            )}`}
          />
        </div>
      ) : (
        <div className="pt-6 space-y-6">
          {onboardStep === 1 && (
            <div>
              <div className="font-mono text-xs uppercase text-[var(--stage-ink-muted)] mb-3">
                What do you need?
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Logo Design",
                  "Branding & Identity",
                  "Graphic Design",
                  "Apparel & Streetwear",
                  "UI/UX Design",
                  "Website Design",
                  "Full Frontend Development",
                  "Interactive 3D Experience",
                ].map((chip) => {
                  const active = needChips.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip)}
                      className={`px-4 py-2 rounded-xl text-xs border transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                          : "bg-[var(--stage-pill)] text-[var(--stage-ink)] border-[var(--stage-border)] hover:border-accent/45"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {onboardStep === 2 && (
            <div>
              <div className="font-mono text-xs uppercase text-[var(--stage-ink-muted)] mb-3">
                What is your estimated investment?
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["₹5K – ₹10K", "₹10K – ₹25K", "₹25K – ₹50K", "₹50K+"].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setInrBudget(b)}
                    className={`py-4 px-3 rounded-xl font-mono text-xs border cursor-pointer ${
                      inrBudget === b
                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                        : "bg-[var(--stage-pill)] text-[var(--stage-ink)] border-[var(--stage-border)]"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {onboardStep === 3 && (
            <div>
              <div className="font-mono text-xs uppercase text-[var(--stage-ink-muted)] mb-3">
                When do you need this completed?
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["ASAP (Rush priority)", "1 – 2 Weeks", "2 – 4 Weeks", "Flexible schedule"].map(
                  (tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setTimelineOpt(tl)}
                      className={`py-4 px-3 rounded-xl font-mono text-xs border cursor-pointer ${
                        timelineOpt === tl
                          ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                          : "bg-[var(--stage-pill)] text-[var(--stage-ink)] border-[var(--stage-border)]"
                      }`}
                    >
                      {tl}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {onboardStep === 4 && (
            <div>
              <div className="font-mono text-xs uppercase text-[var(--stage-ink-muted)] mb-3">
                Tell me about the initiative.
              </div>
              <textarea
                rows={4}
                value={briefNote}
                onChange={(e) => setBriefNote(e.target.value)}
                aria-label="Share summary, goals, or references..."
                placeholder="Share summary, goals, or references..."
                className="w-full rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] p-4 text-sm text-[var(--stage-ink)] placeholder:text-[var(--stage-ink-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          )}

          {onboardStep === 5 && (
            <div className="space-y-4">
              <div className="font-mono text-xs uppercase text-[var(--stage-ink-muted)]">
                Where should I send the proposal?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={onboardName}
                  onChange={(e) => {
                    setOnboardName(e.target.value);
                    setOnboardError("");
                  }}
                  aria-label="Julian Thorne"
                  placeholder="Julian Thorne"
                  className="rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] px-4 py-3 text-sm text-[var(--stage-ink)] placeholder:text-[var(--stage-ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  type="email"
                  value={onboardEmail}
                  onChange={(e) => {
                    setOnboardEmail(e.target.value);
                    setOnboardError("");
                  }}
                  aria-label="julian@atelier.com"
                  placeholder="julian@atelier.com"
                  className="rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] px-4 py-3 text-sm text-[var(--stage-ink)] placeholder:text-[var(--stage-ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <div className="flex rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] overflow-hidden">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-transparent px-3 py-3 font-mono text-xs text-[var(--stage-ink)] border-r border-[var(--stage-border)] focus:outline-none"
                  >
                    {COUNTRY_CODES.map((cc) => (
                      <option
                        key={`${cc.flag}-${cc.label}`}
                        value={cc.code}
                        className="bg-[var(--stage-bg)] text-[var(--stage-ink)]"
                      >
                        {cc.flag} {cc.code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    value={onboardPhone}
                    onChange={(e) => {
                      setOnboardPhone(e.target.value);
                      setOnboardError("");
                    }}
                    aria-label="Phone Number"
                    placeholder="Phone Number"
                    className="w-full bg-transparent px-3 py-3 text-sm text-[var(--stage-ink)] placeholder:text-[var(--stage-ink-muted)] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={onboardCompany}
                  onChange={(e) => setOnboardCompany(e.target.value)}
                  aria-label="Atelier Thorne Ltd (Optional)"
                  placeholder="Atelier Thorne Ltd (Optional)"
                  className="rounded-xl bg-[var(--stage-bg-2)] border border-[var(--stage-border)] px-4 py-3 text-sm text-[var(--stage-ink)] placeholder:text-[var(--stage-ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              {onboardError && (
                <div className="font-mono text-xs text-[var(--accent)]">{onboardError}</div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[var(--stage-border)]">
            <button
              type="button"
              disabled={onboardStep === 1 || onboardSending}
              onClick={() => setOnboardStep((s) => Math.max(1, s - 1))}
              className="font-mono text-xs uppercase text-[var(--stage-ink-muted)] disabled:opacity-30 cursor-pointer"
            >
              ← Back
            </button>
            {onboardStep < 5 ? (
              <button
                type="button"
                onClick={() => setOnboardStep((s) => Math.min(5, s + 1))}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--stage-ink)] text-[var(--stage-bg)] px-5 py-3 font-mono text-xs uppercase font-medium hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
              >
                Next Step
                <ArrowRight size={14} />
              </button>
            ) : (
              <CoralSlotButton
                label={onboardSending ? "Sending Brief..." : "SEND PROJECT BRIEF ↗"}
                onClick={async () => {
                  if (onboardSending) return;
                  if (!onboardName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(onboardEmail.trim()) || onboardPhone.replace(/\D/g, "").length < 7) {
                    setOnboardError("Please provide your name, valid email, and phone number.");
                    return;
                  }
                  setOnboardSending(true);
                  setOnboardError("");
                  const res = await submitConsultationToApi({
                    name: onboardName.trim(),
                    email: onboardEmail.trim(),
                    phone: `${countryCode} ${onboardPhone.trim()}`,
                    company: onboardCompany.trim() || undefined,
                    serviceName: `Project Brief (${needChips.slice(0, 2).join(" + ") || "Custom"})`,
                    serviceKey: "project-planner",
                    serviceData: {
                      deliverablesNeeded: needChips,
                      briefNotes: briefNote,
                    },
                    budget: inrBudget,
                    deadline: timelineOpt,
                    meetingPreference: "Project Onboarding Proposal",
                  });
                  setOnboardSending(false);
                  if (!res.ok) {
                    setOnboardError(res.error || "Please verify your details and try again.");
                    return;
                  }
                  setOnboardSentViaApi(res.viaApi);
                  setOnboardSubmitted(true);
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
