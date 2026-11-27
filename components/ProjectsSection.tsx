"use client";

import { useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import AnimatedMetric from "@/components/AnimatedMetric";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import SocialIcon from "@/components/SocialIcon";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { SMOOTH_REVEAL, STANDARD_VIEWPORT } from "@/lib/motion";

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
}) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const spotlightBackground = useMotionTemplate`radial-gradient(440px circle at ${mouseX}px ${mouseY}px, rgba(92, 126, 143, 0.12), transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={STANDARD_VIEWPORT}
      transition={{ ...SMOOTH_REVEAL, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A2A2A2]/30 bg-[#D4DDE2]/20 p-6 backdrop-blur-md transition-colors hover:border-[#5C7E8F]/60 sm:p-7 ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Pointer-tracking spotlight layer */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Full-card accessible trigger (no nested interactive elements) */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect architectural breakdown for ${project.title}`}
        className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C7E8F] focus-visible:ring-inset"
      />

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#5C7E8F] transition-transform duration-200 group-hover:translate-x-0.5">
              <span>Case Study</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#11181C] sm:text-2xl">
            {project.title}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              project.isPlaceholder ? "text-[#6E7B82] italic" : "text-[#4A5A63]"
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
              />
            ))}
          </div>

          <p
            className={`mt-5 text-sm leading-relaxed ${
              project.isPlaceholder ? "text-[#6E7B82] italic" : "text-[#4A5A63]"
            } ${project.featured ? "max-w-3xl" : ""}`}
          >
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#A2A2A2]/25 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#A2A2A2]/30 bg-[#F7F9FA] px-2.5 py-1 font-mono text-xs text-[#4A5A63]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pointer-events-auto relative z-10 flex flex-wrap items-center gap-2">
            {project.links.map((link) =>
              link.isPlaceholder ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onSelect}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#A2A2A2]/50 bg-white/80 px-2.5 py-1.5 font-mono text-[11px] text-[#6E7B82] transition-colors hover:border-[#5C7E8F]/60 hover:text-[#11181C]"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#A2A2A2]/35 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#11181C] transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA]"
                >
                  {link.kind === "github" && (
                    <SocialIcon kind="github" className="h-3.5 w-3.5" />
                  )}
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-[#A2A2A2]/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
              02 / Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#11181C] sm:text-3xl"
            >
              Case Studies & Systems
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E7B82]">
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

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
