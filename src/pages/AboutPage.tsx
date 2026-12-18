

import { Suspense, lazy, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ABOUT_8_STEPS, DISCIPLINES } from "@/data/avoraData";
import { CoralSlotButton, SwissSectionHeader } from "@/components/MotionPrimitives";
const LazyDisciplineVisualFrame = lazy(() =>
  import("@/components/InteractiveStages").then((m) => ({ default: m.DisciplineVisualFrame }))
);
const DisciplineVisualFrame = (props: {
  visualType?: "image" | "uiux" | "webdesign" | "webdev";
  image: string;
  alt: string;
  className?: string;
}) => (
  <Suspense fallback={<div className={`rounded-2xl bg-[var(--stage-bg-2)] ${props.className ?? "h-52"}`} aria-hidden="true" />}>
    <LazyDisciplineVisualFrame {...props} />
  </Suspense>
);

export default function AboutAvoraPage() {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = ABOUT_8_STEPS[stepIdx];

  return (
    <main className="min-h-screen bg-[var(--stage-bg)] text-[var(--stage-ink)] pt-[60px]">
      {/* Sub-header Bar */}
      <div className="border-b border-[var(--stage-border)] bg-[var(--stage-bg-2)]">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("avora-navigate", { detail: "/" }));
            }}
            className="inline-flex items-center gap-2 text-[var(--stage-ink-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft size={14} />
            Back to AVORA Studio
          </a>
          <span className="text-[var(--stage-ink-muted)]">ATELIER ARCHIVE & PHILOSOPHY</span>
          <a
            href="/#consultation"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("avora-navigate", { detail: "/#consultation" }));
            }}
            className="text-[var(--accent)] hover:underline"
          >
            Book Consultation ↗
          </a>
        </div>
      </div>

      {/* Hero Disclosure */}
      <section className="relative py-24 md:py-32 bg-[var(--stage-bg)] tex-halftone-dark border-b border-[var(--stage-border)]">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10">
          <div className="font-mono text-xs uppercase text-[var(--accent)] mb-4">
            ABOUT AVORA // COMPLETE STUDIO DISCLOSURE
          </div>
          <h1 className="type-display font-semibold tracking-[-0.055em] leading-[0.98] text-4xl sm:text-6xl lg:text-8xl max-w-6xl">
            IDEA <span className="text-[var(--accent)]">→</span> DESIGN{" "}
            <span className="text-[var(--accent)]">→</span> EXPERIENCE{" "}
            <span className="text-[var(--accent)]">→</span> CODE.
          </h1>
        </div>
      </section>

      {/* 01 // The Founder */}
      <section className="py-24 bg-[var(--stage-bg-2)] border-b border-[var(--stage-border)]">
        <SwissSectionHeader
          theme="dark"
          railLabel="01 // THE FOUNDER"
          title="Kumar Shaurya"
          lead="Founder & Multidisciplinary Creator · Designer & Web Developer."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="relative h-96 rounded-2xl border border-[var(--stage-border)] bg-[#1b1e25] p-6 flex flex-col justify-between overflow-hidden tex-halftone-dark">
              <img
                src="/images/service-logo.jpg"
                alt="AVORA Geometric Studio Crest"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
              />
              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-white/65">
                <span className="text-[var(--accent)]">FOUNDER PROFILE</span>
                <span>ATELIER // KS</span>
              </div>
              <div className="relative z-10 my-auto text-center space-y-3">
                <div className="inline-flex w-20 h-20 rounded-2xl border border-white/20 bg-white/5 items-center justify-center font-sans font-bold text-3xl text-white">
                  KS
                </div>
                <div className="font-sans text-2xl font-semibold text-white tracking-tight">
                  Kumar Shaurya
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  IDEA → DESIGN → EXPERIENCE → CODE
                </div>
              </div>
              <div className="relative z-10 h-2 w-full tex-barcode-dark opacity-70" />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-[var(--stage-pill)] border border-[var(--stage-border)] px-4 py-1.5 font-mono text-xs uppercase text-[var(--stage-ink)]">
              <span className="w-2 h-2 rounded-full bg-[#81ff28]" />
              Accepting Q3 / Q4 Commissions
            </div>
            <div className="font-mono text-xs uppercase text-[var(--accent)]">
              FOCUS: Design Systems & Frontend
            </div>
            <p className="text-xl text-[var(--stage-ink-muted)] leading-relaxed max-w-2xl">
              KS — Operating globally across digital space as a remote-first studio atelier focused
              on building brands, apparel, UI/UX, and fullstack digital experiences.
            </p>
            <p className="text-base text-[var(--stage-ink-muted)] leading-relaxed max-w-2xl">
              Kumar Shaurya is a second-year B.Tech CSE (AI/ML) student at VIT-AP University and
              the Design Team Lead of both the Android Club and the Bihar Association at VIT-AP.
              His live products include VYORA, StorageVault, Jarvis, NEXA, CampusEats and
              Papervault.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase">
              {[
                "Design Team Lead · Android Club, VIT-AP",
                "Design Team Lead · Bihar Association, VIT-AP",
                "B.Tech CSE (AI/ML) · VIT-AP",
              ].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[var(--stage-border)] bg-[var(--stage-pill)] px-3 py-1.5 text-[var(--stage-ink)]"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-5 font-mono text-xs uppercase">
              <a href="https://github.com/Kshaurya-07" target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:opacity-75">GitHub →</a>
              <a href="https://www.linkedin.com/in/kumar-shaurya-a404b0271" target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:opacity-75">LinkedIn →</a>
              <a href="https://www.instagram.com/_.shau_rya._/" target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:opacity-75">Instagram →</a>
            </div>
            <div className="flex flex-wrap gap-3">
              <CoralSlotButton label="Email AVORA ↗" href="mailto:kshaurya0708@gmail.com" />
              <CoralSlotButton label="Start a Project" href="/#onboarding" variant="silver" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 // Why AVORA Exists */}
      <section className="py-24 bg-[var(--surface-light)] text-[var(--ink)]">
        <SwissSectionHeader
          theme="light"
          railLabel="02 // WHY AVORA EXISTS"
          title="The Problem AVORA Solves."
          lead="Complete cohesion from conceptual brand geometry to production frontend engineering."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: "01 // THE TRANSLATION LOSS",
              title: "Designers who can't code.",
              desc: "Static mockups routinely break during handoff when layout rhythm, typography, and motion physics aren't built with browser architecture in mind.",
            },
            {
              num: "02 // THE AESTHETIC VOID",
              title: "Developers who can't design.",
              desc: "Functional code without editorial taste creates forgettable generic templates that dilute brand positioning.",
            },
            {
              num: "03 // THE AVORA SYNTHESIS",
              title: "Complete Cohesion.",
              desc: "One unified creative & engineering practice ensuring the brand identity, apparel, UI/UX, and production codebase speak the exact same language.",
            },
          ].map((card) => (
            <div key={card.num} className="rounded-3xl bg-white border border-black/10 p-8 space-y-4">
              <div className="font-mono text-xs text-[var(--accent)]">{card.num}</div>
              <h3 className="text-2xl font-semibold tracking-tight">{card.title}</h3>
              <p className="text-sm text-[#5c6063] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 // What AVORA Creates — 7 Disciplines */}
      <section className="py-24 bg-white text-[var(--ink)] border-t border-black/10">
        <SwissSectionHeader
          theme="light"
          railLabel="03 // 7 DISCIPLINES"
          title="Interactive Service Deep Dives."
          lead="What it is, what AVORA delivers, instruments & tools, and transparent AI notes."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {DISCIPLINES.map((d) => (
            <div key={d.id} className="rounded-2xl border border-black/10 bg-[var(--surface-light)] p-7 space-y-3">
              <div className="flex justify-between font-mono text-xs text-[var(--accent)]">
                <span>{d.tag}</span>
                <span>{d.num}</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">{d.title}</h3>
              <DisciplineVisualFrame
                visualType={d.visualType}
                image={d.image}
                alt={d.title}
                className="h-44"
              />
              <p className="text-sm text-[#5c6063]">{d.description}</p>
              <div className="text-xs text-[var(--ink)] font-medium pt-2 border-t border-black/10">
                Delivers: {d.deliverablesSummary}
              </div>
              <div className="text-xs text-[#5c6063]">Tools: {d.tools.join(" • ")}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 // How We Create (8-Step Interactive Process) */}
      <section className="py-24 bg-[var(--stage-bg-2)] text-[var(--stage-ink)] tex-halftone-dark">
        <SwissSectionHeader
          theme="dark"
          railLabel="04 // HOW WE CREATE"
          title="The 8-Step Creative Process."
          lead="Step through every phase from initial discovery to final production delivery."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 space-y-8">
          <div className="flex flex-wrap gap-2">
            {ABOUT_8_STEPS.map((st, idx) => (
              <button
                key={st.num}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase cursor-pointer border transition-colors ${
                  idx === stepIdx
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-[var(--stage-pill)] text-[var(--stage-ink-muted)] border-[var(--stage-border)]"
                }`}
              >
                {st.num} {st.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[var(--stage-glass)] border border-[var(--stage-border)] p-8 md:p-10 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
            <div className="space-y-3 max-w-2xl">
              <div className="font-mono text-xs text-[var(--accent)]">
                STAGE {currentStep.num} // {currentStep.label}
              </div>
              <h3 className="text-3xl font-semibold">{currentStep.title}</h3>
              <p className="text-base text-[var(--stage-ink-muted)] leading-relaxed">{currentStep.desc}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i === 0 ? ABOUT_8_STEPS.length - 1 : i - 1))}
                className="px-4 py-2.5 rounded-xl border border-[var(--stage-border)] font-mono text-xs uppercase cursor-pointer hover:border-[var(--accent)]"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i + 1) % ABOUT_8_STEPS.length)}
                className="px-4 py-2.5 rounded-xl bg-[var(--accent)] text-white font-mono text-xs uppercase cursor-pointer inline-flex items-center gap-2"
              >
                Next <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05 & 06 // Inspiration + Transparent Workflow */}
      <section className="py-24 bg-white text-[var(--ink)]">
        <SwissSectionHeader
          theme="light"
          railLabel="05–06 // CRAFT"
          title="Where Do The Ideas Come From?"
          lead="Creative inspiration pillars and transparent use of modern starter foundations."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            "Architectural & Brutalist Structures",
            "High-Fashion & Contemporary Editorial",
            "Streetwear & Subcultural Graphics",
            "Modern Digital Product Architecture",
          ].map((pillar) => (
            <div key={pillar} className="rounded-2xl border border-black/10 bg-[var(--surface-light)] p-6 font-medium">
              {pillar}
            </div>
          ))}
        </div>

        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-10 rounded-3xl bg-[var(--surface-muted)] border border-black/10 p-8">
          <div className="font-mono text-xs text-[var(--accent)] uppercase mb-2">
            06 // TRANSPARENT WORKFLOW — Templates & Starting Points
          </div>
          <p className="text-sm sm:text-base text-[#5c6063] max-w-3xl leading-relaxed">
            AVORA leverages clean Vite, Next.js, Tailwind CSS, and Figma architectural starting points
            so engineering velocity stays high — while every layout, design token, garment print, and
            visual experience is custom-crafted per client.
          </p>
        </div>
      </section>

      {/* 07 // Ethics & Technology: AI x AVORA */}
      <section className="py-24 bg-[var(--surface-light)] text-[var(--ink)] border-t border-black/10">
        <SwissSectionHeader
          theme="light"
          railLabel="07 // ETHICS"
          title="AI × AVORA."
          lead="Clear separation between supportive tooling and human creative judgment."
        />
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border border-black/10 p-8 space-y-4">
            <div className="font-mono text-xs text-[var(--accent)] uppercase">WHERE AI IS USED</div>
            <ul className="space-y-3 text-sm text-[#5c6063]">
              <li className="flex items-start gap-2">
                <Check size={15} className="text-[var(--accent)] mt-0.5" />
                Early conceptual moodboard & visual territory exploration
              </li>
              <li className="flex items-start gap-2">
                <Check size={15} className="text-[var(--accent)] mt-0.5" />
                Code refactoring checks & accessibility QA verification
              </li>
            </ul>
          </div>
          <div className="rounded-3xl bg-[var(--surface-dark-2)] text-white p-8 space-y-4">
            <div className="font-mono text-xs text-[var(--accent)] uppercase">
              WHERE HUMAN ARTISTRY RULES
            </div>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <Check size={15} className="text-[var(--accent)] mt-0.5" />
                Logo geometry, optical kerning & original brand positioning
              </li>
              <li className="flex items-start gap-2">
                <Check size={15} className="text-[var(--accent)] mt-0.5" />
                Editorial Swiss composition, streetwear tech packs & final production code
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 mt-16 text-center space-y-5">
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight">
            Ready to Build Something Meaningful?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <CoralSlotButton label="Book a Consultation ↗" href="/#consultation" />
            <CoralSlotButton label="Email AVORA ↗" variant="silver" href="mailto:kshaurya0708@gmail.com" />
          </div>
        </div>
      </section>
    </main>
  );
}
