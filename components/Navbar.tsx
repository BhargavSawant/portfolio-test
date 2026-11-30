"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Menu, Play, X } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import ThemeToggle from "@/components/ThemeToggle";
import { useGuidedTour } from "@/components/TourContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { KINETIC_REVEAL, SNAPPY_SPRING } from "@/lib/motion";

const DRAWER_PREVIEWS: Record<
  string,
  {
    index: string;
    eyebrow: string;
    title: string;
    summary: string;
    metrics: string[];
  }
> = {
  experience: {
    index: "01",
    eyebrow: "Engineering Experience",
    title: "Production Web + Applied ML",
    summary:
      "Frontend Web Developer paired with Infosys Springboard AI-ML internship delivering OAuth2.0/JWT auth, async inference, and indexed MongoDB storage.",
    metrics: ["<300ms Inference", "~40% Faster Queries", "10,000+ Records"],
  },
  projects: {
    index: "02",
    eyebrow: "Selected Work",
    title: "Full-Stack AI & Real-Time CV",
    summary:
      "Fine-tuned RoBERTa + KeyBERT sentiment extraction, 468-landmark MediaPipe eye-tracking assistant, and production TypeScript UI case studies.",
    metrics: ["0.91 F1-Score", "178K Samples", "468 Landmarks"],
  },
  stack: {
    index: "03",
    eyebrow: "Technical Architecture",
    title: "3-Layer System Stack",
    summary:
      "Type-safe React & Next.js interfaces backed by FastAPI/Python REST services, BSON-indexed databases, and PyTorch/Transformers pipelines.",
    metrics: ["React / Next.js", "FastAPI / MongoDB", "PyTorch / RoBERTa"],
  },
  research: {
    index: "04",
    eyebrow: "Research & Credentials",
    title: "IEEE ICKECS-2025 & B.E. CS",
    summary:
      "Peer-reviewed IEEE paper on AI-assisted multi-language ordering, B.E. Computer Science at Atria Institute of Technology, and NPTEL/Infosys certifications.",
    metrics: ["IEEE ICKECS-2025", "Atria Institute", "NPTEL Certified"],
  },
  contact: {
    index: "05",
    eyebrow: "Availability",
    title: "Open to Engineering Roles",
    summary:
      "Full-Stack, Applied AI, and Forward Deployed Engineering roles in Bengaluru or remote—ready to bridge ML inference to crisp production UI.",
    metrics: ["bhargavsawantb@gmail.com", "GitHub", "LinkedIn"],
  },
};

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string>("projects");
  const { startTour } = useGuidedTour();
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const drawerTriggerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const emblemRotation = useTransform(scrollYProgress, [0, 1], [0, 180]);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navItems.map((item) => item.id);
    const visibleMap = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry);
        }

        const visibleEntries = ids
          .map((id) => visibleMap.get(id))
          .filter(
            (entry): entry is IntersectionObserverEntry =>
              Boolean(entry && entry.isIntersecting)
          );

        if (visibleEntries.length > 0) {
          visibleEntries.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        setActiveId("contact");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    drawerTriggerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      drawerCloseRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      drawerTriggerRef.current?.focus();
    };
  }, [drawerOpen]);

  const preview =
    DRAWER_PREVIEWS[hoveredNavId] ?? DRAWER_PREVIEWS.projects;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#A2A2A2]/25 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0d1317]/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 rounded-md font-mono text-sm font-semibold tracking-tight text-[#11181C] transition-colors hover:text-[#5C7E8F] dark:text-[#e8eef1] dark:hover:text-[#7AABBC]"
          >
            <motion.svg
              style={{ rotate: emblemRotation }}
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-[#5C7E8F]"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M12 6v12M6 12h12"
                stroke="#11181C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </motion.svg>
            <span>{PORTFOLIO_DATA.brand}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#11181C]"
                      : "text-[#4A5A63] hover:text-[#11181C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 -z-10 rounded-md border border-[#5C7E8F]/25 bg-[#D4DDE2]/45"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={SNAPPY_SPRING}
                      className="absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full bg-[#5C7E8F]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden md:inline-flex" />
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C7E8F] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#466371]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="architectural-menu-drawer"
              aria-label={drawerOpen ? "Close navigation drawer" : "Open navigation drawer"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#A2A2A2]/35 bg-[#11181C] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#5C7E8F]"
            >
              <span>{drawerOpen ? "Close" : "Menu"}</span>
              {drawerOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Drawer Menu (WEFLASH .menu_overlay inspired) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="architectural-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site index navigation"
            initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 }}
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              transition: { ...KINETIC_REVEAL, duration: 0.5 },
            }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              opacity: 0.9,
              transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#F7F9FA] text-[#11181C]"
          >
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between border-b border-[#A2A2A2]/25 px-4 sm:px-6 lg:px-8">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#5C7E8F]">
                INDEX // {PORTFOLIO_DATA.brand.toUpperCase()}
              </span>
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#A2A2A2]/35 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#11181C] transition-colors hover:border-[#5C7E8F]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
              <nav aria-label="Full index navigation" className="lg:col-span-7">
                <ul className="space-y-2 sm:space-y-3">
                  {PORTFOLIO_DATA.navItems.map((item, index) => {
                    const isHovered = hoveredNavId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onMouseEnter={() => setHoveredNavId(item.id)}
                          onFocus={() => setHoveredNavId(item.id)}
                          onClick={() => setDrawerOpen(false)}
                          className={`group flex items-baseline gap-4 rounded-xl px-3 py-2 transition-opacity duration-200 ${
                            isHovered
                              ? "opacity-100"
                              : "opacity-55 hover:opacity-100"
                          }`}
                        >
                          <span className="font-mono text-xs font-medium text-[#5C7E8F]">
                            0{index + 1}
                          </span>
                          <span className="text-3xl font-semibold tracking-tight text-[#11181C] transition-transform duration-200 group-hover:translate-x-2 sm:text-5xl">
                            {item.label}
                          </span>
                          <ArrowUpRight
                            className="ml-auto h-5 w-5 text-[#5C7E8F] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Right-hand Tilted Live Preview Card (desktop) */}
              <div className="hidden lg:col-span-5 lg:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredNavId}
                    initial={{ opacity: 0, y: 12, rotate: -1.5 }}
                    animate={{ opacity: 1, y: 0, rotate: 1.5 }}
                    exit={{ opacity: 0, y: -8, rotate: 0 }}
                    transition={SNAPPY_SPRING}
                    className="rounded-2xl border border-[#11181C]/15 bg-[#11181C] p-7 text-white shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-[#D4DDE2]/15 pb-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#5C7E8F]">
                        {preview.index} / {preview.eyebrow}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#5C7E8F]" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                      {preview.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D4DDE2]/80">
                      {preview.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {preview.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md border border-[#D4DDE2]/20 bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-[#D4DDE2]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#A2A2A2]/25 px-4 py-5 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {PORTFOLIO_DATA.socialLinks.map((link) => {
                  const isExternal = link.kind !== "email";
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#A2A2A2]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#4A5A63] transition-colors hover:border-[#5C7E8F] hover:text-[#11181C]"
                    >
                      <SocialIcon kind={link.kind} className="h-3.5 w-3.5 text-[#5C7E8F]" />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setTimeout(() => startTour(), 260);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#11181C] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#5C7E8F]"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Guided Tour · 20s</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
