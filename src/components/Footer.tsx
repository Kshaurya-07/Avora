import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { scrollToSection } from "./LenisProvider";

export default function Footer({
  currentPath,
  onNavigate,
}: {
  currentPath: string;
  onNavigate: (target: string) => void;
}) {
  const sec1Ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sec1Ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  const go = (id: string) => {
    if (currentPath !== "/") {
      onNavigate(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <footer className="bg-[var(--surface-card)] text-[var(--ink)] relative z-10 overflow-hidden">
      <motion.div
        ref={sec1Ref}
        style={{ scale }}
        className="max-w-[1740px] mx-auto px-5 md:px-10 py-16 md:py-20"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-3xl font-semibold tracking-[-0.05em] text-[var(--ink)]">
              AVORA
            </div>
            <p className="text-sm text-[var(--ink-muted)] max-w-xs leading-relaxed">
              Designing ideas into living digital experiences.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[var(--accent)] hover:underline cursor-pointer pt-2"
            >
              Back to top ↑
            </button>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)] pb-3 border-b border-black/10 mb-4">
              NAVIGATION
            </div>
            <ul className="space-y-2 font-mono text-xs uppercase text-[var(--ink)]">
              <li><button type="button" onClick={() => go("hero")} className="hover:text-[var(--accent)] cursor-pointer">Home</button></li>
              <li><button type="button" onClick={() => go("services")} className="hover:text-[var(--accent)] cursor-pointer">Services</button></li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/about");
                  }}
                  className="hover:text-[var(--accent)]"
                >
                  About
                </a>
              </li>
              <li><button type="button" onClick={() => go("playground")} className="hover:text-[var(--accent)] cursor-pointer">Playground</button></li>
              <li><button type="button" onClick={() => go("consultation")} className="hover:text-[var(--accent)] cursor-pointer">Consultation</button></li>
              <li><button type="button" onClick={() => go("packages")} className="hover:text-[var(--accent)] cursor-pointer">Packages</button></li>
              <li><button type="button" onClick={() => go("contact")} className="hover:text-[var(--accent)] cursor-pointer">Contact</button></li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-3">
            <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)] pb-3 border-b border-black/10 mb-4">
              DISCIPLINES
            </div>
            <ul className="space-y-2 font-mono text-xs uppercase text-[var(--ink)]">
              {[
                "01 Logo Design",
                "02 Branding",
                "03 Graphic Design",
                "04 Apparel",
                "05 UI/UX",
                "06 Web Design",
                "07 Frontend & WebGL",
              ].map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    onClick={() => go("services")}
                    className="hover:text-[var(--accent)] cursor-pointer"
                  >
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Direct Atelier */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)] pb-3 border-b border-black/10 mb-4">
                CONNECT
              </div>
              <div className="flex flex-wrap gap-3 font-mono text-xs uppercase text-[var(--accent)]">
                <a href="https://www.instagram.com/_.shau_rya._/" target="_blank" rel="noreferrer" className="hover:opacity-75">Instagram</a>
                <a href="https://www.linkedin.com/in/kumar-shaurya-a404b0271" target="_blank" rel="noreferrer" className="hover:opacity-75">LinkedIn</a>
                <a href="https://github.com/Kshaurya-07" target="_blank" rel="noreferrer" className="hover:opacity-75">GitHub</a>
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)] pb-2 border-b border-black/10 mb-2">
                DIRECT ATELIER
              </div>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed mb-2">
                Operating globally across digital space. Remote-first studio atelier.
              </p>
              <a
                href="mailto:kshaurya0708@gmail.com"
                className="font-mono text-xs uppercase text-[var(--accent)] hover:underline"
              >
                Inquiries: Email AVORA ↗
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="w-full h-6 tex-barcode-light border-y border-black/5" />

      <div className="bg-[var(--surface-muted)]">
        <div className="max-w-[1740px] mx-auto px-5 md:px-10 py-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div
              className="flex items-baseline select-none cursor-default"
              aria-label="Avora Studio"
              onMouseLeave={() => setHoveredLetter(null)}
            >
              <span className="font-sans font-semibold text-6xl sm:text-8xl lg:text-9xl tracking-[-0.06em] leading-none">
                {"AVORA".split("").map((letter, i) => {
                  const distance = hoveredLetter === null ? 99 : Math.abs(hoveredLetter - i);
                  const lift = distance === 0 ? -16 : distance === 1 ? -8 : distance === 2 ? -3 : 0;
                  return (
                    <motion.span
                      key={i}
                      onMouseEnter={() => setHoveredLetter(i)}
                      className="inline-block will-change-transform transition-colors duration-300"
                      style={{ color: distance === 0 ? "var(--accent)" : "var(--ink)" }}
                      animate={
                        hoveredLetter === null
                          ? { y: [0, -5, 0] }
                          : { y: lift }
                      }
                      transition={
                        hoveredLetter === null
                          ? { duration: 2.8, repeat: Infinity, delay: i * 0.22, ease: [0.45, 0, 0.55, 1] }
                          : { type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      {letter}
                    </motion.span>
                  );
                })}
              </span>
              <span className="ml-3 sm:ml-4 font-sans font-medium text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-none text-[#7e838c]">
                <span className="text-[var(--accent)]">\</span>Studio
              </span>
            </div>
            <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
              © 2026 AVORA — Kumar Shaurya. All Rights Reserved. · DESIGNING IDEAS INTO EXPERIENCES.
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="w-12 h-12 rounded-2xl bg-[var(--accent)] text-white flex items-center justify-center hover:bg-[var(--accent-hover)] transition-transform hover:-translate-y-1 cursor-pointer shadow-lg shrink-0"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>

      <div className="h-4 bg-[var(--stage-bg-2)]" />
    </footer>
  );
}
