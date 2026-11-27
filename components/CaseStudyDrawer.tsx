"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, X } from "lucide-react";
import AnimatedMetric from "@/components/AnimatedMetric";
import SocialIcon from "@/components/SocialIcon";
import type { ProjectItem } from "@/data/portfolio";
import { SNAPPY_SPRING } from "@/lib/motion";

export default function CaseStudyDrawer({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#11181C]/25 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={SNAPPY_SPRING}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#A2A2A2]/30 bg-white/95 shadow-xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#A2A2A2]/25 bg-white/90 px-6 py-5 backdrop-blur-md sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
                    {project.category}
                  </span>
                  {project.isPlaceholder && (
                    <span className="rounded border border-dashed border-[#A2A2A2]/50 bg-[#F7F9FA] px-2 py-0.5 font-mono text-[10px] text-[#6E7B82]">
                      Placeholder Slot
                    </span>
                  )}
                </div>
                <h2
                  id="case-study-drawer-title"
                  className="mt-1 text-xl font-semibold tracking-tight text-[#11181C] sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A2A2A2]/35 bg-[#F7F9FA] text-[#11181C] transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#D4DDE2]/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-7 px-6 py-6 sm:px-8 sm:py-8">
              <p className="text-base leading-relaxed text-[#4A5A63]">
                {project.tagline}
              </p>

              {/* Metrics */}
              <div className="flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <AnimatedMetric
                    key={metric.display}
                    metric={metric}
                    highlight
                  />
                ))}
              </div>

              {/* Problem -> Architecture -> Measurable Outcome */}
              <div className="space-y-4">
                <div className="rounded-xl border border-[#A2A2A2]/30 bg-[#F7F9FA] p-5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
                    01 / Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A63]">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[#A2A2A2]/30 bg-[#D4DDE2]/20 p-5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
                    02 / Architecture
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A63]">
                    {project.caseStudy.architecture}
                  </p>
                </div>

                <div className="rounded-xl border border-[#5C7E8F]/30 bg-[#D4DDE2]/30 p-5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
                    03 / Measurable Outcome
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#11181C]">
                    {project.caseStudy.outcome}
                  </p>
                </div>
              </div>

              {/* System Layers */}
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#11181C]">
                  <Layers
                    className="h-3.5 w-3.5 text-[#5C7E8F]"
                    aria-hidden="true"
                  />
                  <span className="font-mono">System Layer Breakdown</span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {project.caseStudy.layers.map((layer) => (
                    <div
                      key={layer.label}
                      className="rounded-xl border border-[#A2A2A2]/30 bg-white p-4"
                    >
                      <h3 className="font-mono text-xs font-semibold text-[#11181C]">
                        {layer.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A5A63]">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div>
                <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#6E7B82]">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#A2A2A2]/30 bg-[#F7F9FA] px-2.5 py-1 font-mono text-xs text-[#4A5A63]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="border-t border-[#A2A2A2]/25 pt-5">
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-[#6E7B82]">
                  Project Links
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) =>
                    link.isPlaceholder ? (
                      <span
                        key={link.label}
                        className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#A2A2A2]/50 bg-[#F7F9FA] px-3.5 py-2 font-mono text-xs text-[#6E7B82]"
                      >
                        {link.kind === "github" && (
                          <SocialIcon kind="github" className="h-3.5 w-3.5" />
                        )}
                        <span>{link.label} (Placeholder Link)</span>
                      </span>
                    ) : (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#5C7E8F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#466371]"
                      >
                        {link.kind === "github" && (
                          <SocialIcon kind="github" className="h-3.5 w-3.5" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
