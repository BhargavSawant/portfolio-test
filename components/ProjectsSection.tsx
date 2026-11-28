"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import AnimatedMetric from "@/components/AnimatedMetric";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import SocialIcon from "@/components/SocialIcon";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import {
  CURSOR_SPRING,
  SMOOTH_REVEAL,
  SNAPPY_SPRING,
  STANDARD_VIEWPORT,
} from "@/lib/motion";

const PROJECT_STAMPS: Record<string, string> = {
  "aspect-based-sentiment-analysis-platform": "0.91 F1-SCORE",
  "ai-eye-tracking-reading-assistant": "468 LANDMARKS",
  "production-frontend-case-study": "EDITABLE SLOT",
};

function ProjectCard({
  project,
  index,
  onSelect,
  onCardHoverChange,
  horizontalMode = false,
}: {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
  onCardHoverChange?: (hovering: boolean) => void;
  horizontalMode?: boolean;
}) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const spotlightBackground = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(92, 126, 143, 0.18), transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const stampText = PROJECT_STAMPS[project.slug] ?? `0${index + 1}`;

  return (
    <motion.article
      initial={horizontalMode ? false : { opacity: 0, y: 18 }}
      whileInView={horizontalMode ? undefined : { opacity: 1, y: 0 }}
      viewport={horizontalMode ? undefined : STANDARD_VIEWPORT}
      transition={{ ...SMOOTH_REVEAL, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onCardHoverChange?.(true)}
      onMouseLeave={() => onCardHoverChange?.(false)}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4DDE2]/18 bg-white/[0.04] p-6 backdrop-blur-md transition-colors hover:border-[#5C7E8F]/75 sm:p-8 ${
        horizontalMode
          ? "h-[470px] w-[76vw] max-w-[660px] min-w-[520px] shrink-0"
          : project.featured
            ? "md:col-span-2"
            : ""
      }`}
    >
      {/* Pointer-tracking spotlight layer */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Full-card accessible trigger */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect architectural breakdown for ${project.title}`}
        className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C7E8F] focus-visible:ring-inset"
      />

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#5C7E8F]">
                0{index + 1}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#D4DDE2]/75">
                {project.category}
              </span>
            </div>

            {/* Tilted architectural metric stamp */}
            <span className="inline-flex -rotate-2 items-center rounded-md border border-[#5C7E8F]/45 bg-[#5C7E8F]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#D4DDE2] transition-transform duration-200 group-hover:rotate-0">
              {stampText}
            </span>
          </div>

          <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {project.title}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              project.isPlaceholder
                ? "text-[#D4DDE2]/60 italic"
                : "text-[#D4DDE2]/85"
            }`}
          >
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <AnimatedMetric
                key={metric.display}
                metric={metric}
                highlight={Boolean(project.featured)}
                tone="dark"
              />
            ))}
          </div>

          <p
            className={`mt-5 line-clamp-4 text-sm leading-relaxed ${
              project.isPlaceholder
                ? "text-[#D4DDE2]/55 italic"
                : "text-[#D4DDE2]/75"
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4DDE2]/15 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#D4DDE2]/18 bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-[#D4DDE2]/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            className="pointer-events-auto relative z-10 flex flex-wrap items-center gap-2"
            onMouseEnter={() => onCardHoverChange?.(false)}
            onMouseLeave={() => onCardHoverChange?.(true)}
          >
            {project.links.map((link) =>
              link.isPlaceholder ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onSelect}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#D4DDE2]/30 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[#D4DDE2]/75 transition-colors hover:border-[#5C7E8F] hover:text-white"
                >
                  {link.kind === "github" && (
                    <SocialIcon kind="github" className="h-3 w-3" />
                  )}
                  <span>{link.label}</span>
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDE2]/25 bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#5C7E8F] hover:bg-[#5C7E8F]"
                >
                  {link.kind === "github" && (
                    <SocialIcon kind="github" className="h-3.5 w-3.5" />
                  )}
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )
            )}
            <span className="inline-flex items-center gap-1 pl-1 font-mono text-xs font-medium text-[#5C7E8F]">
              <span>Architecture</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function HorizontalProjectsRail({
  onSelectProject,
  onRailMouseMove,
  onCardHoverChange,
}: {
  onSelectProject: (project: ProjectItem) => void;
  onRailMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
  onCardHoverChange: (hovering: boolean) => void;
}) {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [maxShift, setMaxShift] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (!viewportRef.current || !railRef.current) return;
      const shift = Math.max(
        0,
        railRef.current.scrollWidth - viewportRef.current.clientWidth
      );
      setMaxShift(shift);
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (railRef.current) observer.observe(railRef.current);

    window.addEventListener("resize", updateDimensions);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-2400, 0, 2400], [1.8, 0, -1.8]);
  const skewX = useSpring(rawSkew, { stiffness: 300, damping: 34 });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = PORTFOLIO_DATA.projects.length;
    const idx = Math.min(count - 1, Math.floor(latest * count * 0.99));
    setActiveCardIndex(idx);
  });

  function jumpToCard(index: number) {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(
      1,
      trackRef.current.offsetHeight - window.innerHeight
    );
    const ratio =
      PORTFOLIO_DATA.projects.length > 1
        ? index / (PORTFOLIO_DATA.projects.length - 1)
        : 0;
    window.scrollTo({
      top: trackTop + scrollable * ratio,
      behavior: "smooth",
    });
  }

  return (
    <div ref={trackRef} className="relative hidden h-[230vh] lg:block">
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden py-8">
        <div className="mx-auto w-full max-w-6xl px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
                02 / Selected Work
              </p>
              <h2
                id="projects-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-white xl:text-4xl"
              >
                Case Studies & Systems
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {PORTFOLIO_DATA.projects.map((proj, idx) => {
                  const active = idx === activeCardIndex;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => jumpToCard(idx)}
                      aria-label={`Jump to case study 0${idx + 1}: ${proj.title}`}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                        active
                          ? "border-[#5C7E8F] bg-[#5C7E8F] text-white"
                          : "border-[#D4DDE2]/20 bg-white/[0.04] text-[#D4DDE2]/70 hover:border-[#D4DDE2]/45 hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              <p className="max-w-xs text-right text-xs leading-relaxed text-[#D4DDE2]/65">
                Scroll to traverse rail · Click any card for architectural breakdown
              </p>
            </div>
          </div>

          <div className="mt-5 h-[1px] w-full overflow-hidden bg-[#D4DDE2]/15">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full origin-left bg-[#5C7E8F]"
            />
          </div>
        </div>

        <div
          ref={viewportRef}
          onMouseMove={onRailMouseMove}
          onMouseLeave={() => onCardHoverChange(false)}
          className="mt-8 w-full overflow-hidden"
        >
          <motion.div
            ref={railRef}
            style={{ x, skewX }}
            className="flex w-max items-stretch gap-6 pr-12 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          >
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                horizontalMode
                onSelect={() => onSelectProject(project)}
                onCardHoverChange={onCardHoverChange}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [cursorVisible, setCursorVisible] = useState(false);

  const cursorRawX = useMotionValue(-100);
  const cursorRawY = useMotionValue(-100);
  const cursorX = useSpring(cursorRawX, CURSOR_SPRING);
  const cursorY = useSpring(cursorRawY, CURSOR_SPRING);

  function handleRailMouseMove(e: MouseEvent<HTMLDivElement>) {
    cursorRawX.set(e.clientX + 16);
    cursorRawY.set(e.clientY + 16);
  }

  const showDesktopHorizontal = !prefersReducedMotion;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 border-b border-[#D4DDE2]/15 bg-[#11181C] text-white"
    >
      <div
        aria-hidden="true"
        className="architectural-dots-dark pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#5C7E8F]/14 blur-3xl"
      />

      {showDesktopHorizontal && (
        <HorizontalProjectsRail
          onSelectProject={setSelectedProject}
          onRailMouseMove={handleRailMouseMove}
          onCardHoverChange={setCursorVisible}
        />
      )}

      {/* Mobile / Tablet / Reduced-Motion Fallback Grid */}
      <div
        className={`relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 ${
          showDesktopHorizontal ? "lg:hidden" : ""
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
              02 / Selected Work
            </p>
            <h2
              id={showDesktopHorizontal ? undefined : "projects-heading"}
              className="mt-2 text-3xl font-semibold tracking-tight text-white"
            >
              Case Studies & Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D4DDE2]/70">
            Problem → architecture → measurable outcome. Select any card to inspect the system layer breakdown.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Floating Custom Cursor Pill */}
      <AnimatePresence>
        {cursorVisible && !selectedProject && (
          <motion.div
            key="inspect-cursor-pill"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={SNAPPY_SPRING}
            style={{ x: cursorX, y: cursorY }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden items-center gap-1.5 rounded-full border border-white/40 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#11181C] shadow-lg lg:inline-flex"
          >
            <span>INSPECT</span>
            <ArrowUpRight className="h-3 w-3 text-[#5C7E8F]" />
          </motion.div>
        )}
      </AnimatePresence>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
