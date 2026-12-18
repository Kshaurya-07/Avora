import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Download, LayoutGrid, Search, X } from "lucide-react";
import { DISCIPLINES } from "@/data/avoraData";
import { scrollToSection } from "./LenisProvider";
import { ScrambleText, usePageIntro } from "./MotionPrimitives";

export function downloadAvoraCV() {
  const content = [
    "AVORA — Multidisciplinary Designer & Web Developer",
    "Founder: Kumar Shaurya",
    "Email: kshaurya0708@gmail.com",
    "GitHub: https://github.com/Kshaurya-07/Avora",
    "Status: Available for commissions (Currently accepting select Q3 / Q4 partnerships)",
    "",
    "CORE DISCIPLINES:",
    ...DISCIPLINES.map((d) => `${d.num} ${d.title} — ${d.subtitle}`),
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "AVORA-Creative-Curriculum.txt";
  a.click();
  URL.revokeObjectURL(url);
}

export default function NavbarAndOverlays({
  currentPath,
  onNavigate,
}: {
  currentPath: string;
  onNavigate: (target: string) => void;
}) {
  const { introEnabled, introSkipped } = usePageIntro();
  const delayNav = introEnabled && !introSkipped;
  const [panelOpen, setPanelOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
        setPanelOpen(false);
      } else if (e.key === "Escape") {
        setPanelOpen(false);
        setCmdOpen(false);
        setMobileMenu(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (target: string) => {
    setPanelOpen(false);
    setCmdOpen(false);
    setMobileMenu(false);

    if (target.startsWith("/")) {
      onNavigate(target);
      return;
    }

    if (currentPath !== "/") {
      onNavigate(`/#${target}`);
      return;
    }

    scrollToSection(target);
  };

  const quickCommands = useMemo(
    () => [
      { label: "Visual Discipline Experiences", tag: "SERVICES", action: () => go("services") },
      { label: "About AVORA & Founder (Kumar Shaurya)", tag: "ABOUT", action: () => go("/about") },
      { label: "Creative Playground & Experiments", tag: "PLAYGROUND", action: () => go("playground") },
      { label: "Book a Consultation (7 Tailored Forms)", tag: "CONSULTATION", action: () => go("consultation") },
      { label: "Start a Project Planner", tag: "ONBOARDING", action: () => go("onboarding") },
      { label: "Email AVORA ↗", tag: "EMAIL", action: () => window.open("mailto:kshaurya0708@gmail.com", "_self") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentPath]
  );

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickCommands;
    return quickCommands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );
  }, [query, quickCommands]);

  return (
    <>
      {/* Fixed 60px Airy Frosted-Light Top Navbar */}
      <motion.header
        initial={delayNav ? { y: -64, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={
          delayNav
            ? { duration: 0.5, delay: 0.68, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.14 }
        }
        className="fixed top-0 inset-x-0 h-[60px] z-50 bg-surface-card/92 backdrop-blur-md border-b border-black/10 text-ink"
      >
        <div className="max-w-[1740px] mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Left: AVORA + PANEL */}
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go("/");
              }}
              className="font-sans font-semibold text-xl tracking-[-0.05em] text-accent hover:opacity-85 transition-opacity"
            >
              <ScrambleText
                text="AVORA"
                triggerOnMount
                delayMs={720}
                durationMs={380}
                instant={!delayNav}
              />
            </a>

            <button
              type="button"
              onClick={() => {
                setPanelOpen((v) => !v);
                setCmdOpen(false);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-surface-muted hover:border-accent/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              PANEL
              <LayoutGrid size={12} className="text-ink-muted" />
            </button>
          </div>

          {/* Center Nav */}
          <nav className="hidden lg:flex items-center gap-6 font-mono text-[11px] tracking-[0.04em] uppercase text-ink-muted">
            <button type="button" onClick={() => go("hero")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="Home" triggerOnMount delayMs={760} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("services")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="Services" triggerOnMount delayMs={805} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("about")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="About" triggerOnMount delayMs={850} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("playground")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="Playground" triggerOnMount delayMs={895} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("consultation")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="Consultation" triggerOnMount delayMs={940} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("contact")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="Contact" triggerOnMount delayMs={985} durationMs={420} instant={!delayNav} preserveCase />
            </button>
            <button type="button" onClick={() => go("/about")} className="hover:text-accent transition-colors cursor-pointer">
              <ScrambleText text="About (Kumar Shaurya)" triggerOnMount delayMs={1030} durationMs={420} instant={!delayNav} preserveCase />
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCmdOpen(true);
                setPanelOpen(false);
              }}
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-surface-muted hover:border-accent/60 px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors cursor-pointer"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-black/10 bg-surface-muted px-3 py-1 font-mono text-[11px] text-ink-muted">
              <span className="w-2 h-2 rounded-full bg-[#6cd97e] animate-pulse" />
              <span>Available for commissions</span>
            </div>

            <button
              type="button"
              onClick={() => go("consultation")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent hover:bg-accent-hover px-4 py-1.5 font-mono text-[11px] uppercase text-white transition-colors cursor-pointer"
            >
              <ScrambleText text="Book a Consultation ↗" triggerOnMount delayMs={940} durationMs={440} instant={!delayNav} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="lg:hidden rounded-lg border border-black/15 px-2.5 py-1 font-mono text-[11px] text-[#18181b] cursor-pointer"
            >
              {mobileMenu ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-0 top-[60px] z-40 bg-surface-dark border-b border-white/10 p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4 font-mono text-sm uppercase">
              <button type="button" onClick={() => go("hero")} className="text-left text-white">Home</button>
              <button type="button" onClick={() => go("services")} className="text-left text-white">Services</button>
              <button type="button" onClick={() => go("about")} className="text-left text-white">About</button>
              <button type="button" onClick={() => go("playground")} className="text-left text-white">Playground</button>
              <button type="button" onClick={() => go("consultation")} className="text-left text-white">Consultation</button>
              <button type="button" onClick={() => go("contact")} className="text-left text-accent">Contact</button>
              <button type="button" onClick={() => go("/about")} className="text-left text-white">About (Kumar Shaurya)</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL Control Tray Modal */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setPanelOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-surface-dark border border-white/15 text-white overflow-hidden shadow-2xl tex-halftone-dark"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="font-mono text-xs uppercase tracking-widest text-white/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  AVORA | CREATIVE CONTROL TRAY
                </div>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 p-6 gap-6">
                <div>
                  <div className="font-mono text-[11px] text-[#797d82] uppercase mb-4">EXPLORE</div>
                  <div className="flex flex-col gap-3 text-sm font-medium">
                    <button type="button" onClick={() => go("hero")} className="text-left hover:text-accent cursor-pointer">Home</button>
                    <button type="button" onClick={() => go("services")} className="text-left hover:text-accent cursor-pointer">Services</button>
                    <button type="button" onClick={() => go("/about")} className="text-left hover:text-accent cursor-pointer">About AVORA (/about)</button>
                    <button type="button" onClick={() => go("playground")} className="text-left hover:text-accent cursor-pointer">Playground</button>
                    <button type="button" onClick={() => go("packages")} className="text-left hover:text-accent cursor-pointer">Packages</button>
                  </div>
                </div>

                <div className="md:pl-6">
                  <div className="font-mono text-[11px] text-[#797d82] uppercase mb-4">SERVICES</div>
                  <div className="flex flex-col gap-2 text-sm">
                    {DISCIPLINES.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => go("services")}
                        className="text-left flex items-center gap-2 hover:text-accent cursor-pointer"
                      >
                        <span className="font-mono text-[11px] text-accent">{d.num}</span>
                        <span>{d.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:pl-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] text-[#797d82] uppercase mb-4">START</div>
                    <div className="flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => go("consultation")}
                        className="w-full flex items-center justify-between rounded-xl bg-accent px-4 py-3 font-mono text-xs uppercase text-white hover:bg-accent-hover cursor-pointer"
                      >
                        <span>Book a Consultation</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => go("onboarding")}
                        className="w-full flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-xs uppercase text-white hover:bg-white/10 cursor-pointer"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <a
                        href="mailto:kshaurya0708@gmail.com"
                        className="w-full flex items-center justify-between rounded-xl border border-white/15 px-4 py-2.5 font-mono text-xs uppercase text-white/80 hover:text-white"
                      >
                        <span>Email AVORA ↗</span>
                        <Download size={14} className="opacity-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3 bg-black/40 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-white/60">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#81ff28]" />
                  Direct Atelier Inquiries Active
                </span>
                <span>Press ESC to dismiss</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cmd+K Command Palette */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-surface-dark border border-white/15 shadow-2xl overflow-hidden text-white"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                <Search size={16} className="text-accent" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or jump to section... (Esc to close)"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
                />
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredCommands.map((cmd) => (
                  <button
                    key={cmd.label}
                    type="button"
                    onClick={cmd.action}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
                  >
                    <span className="text-sm text-white/90">{cmd.label}</span>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-white/10 text-accent">
                      {cmd.tag}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
