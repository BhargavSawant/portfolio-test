"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CARD_TILT_SPRING, KINETIC_REVEAL, SNAPPY_SPRING } from "@/lib/motion";

const TELEMETRY_SLIDES = [
  {
    id: "nlp",
    index: "01",
    domain: "Applied AI / NLP",
    title: "Aspect-Based Sentiment Platform",
    pipeline: ["React Client", "FastAPI", "RoBERTa + KeyBERT", "MongoDB"],
    metrics: [
      { label: "F1-Score", value: "0.91" },
      { label: "Samples", value: "178K" },
      { label: "Aspects/Doc", value: "20+" },
    ],
  },
  {
    id: "cv",
    index: "02",
    domain: "Real-Time Computer Vision",
    title: "Eye-Tracking Reading Assistant",
    pipeline: ["OpenCV Feed", "MediaPipe 468pt", "Gemini + gTTS", "SQLite"],
    metrics: [
      { label: "Landmarks", value: "468" },
      { label: "Fixation Acc.", value: "~74%" },
      { label: "Accessibility", value: "+40%" },
    ],
  },
  {
    id: "web",
    index: "03",
    domain: "Full-Stack Production Web",
    title: "Infosys Springboard AI Stack",
    pipeline: ["Next.js UI", "NextAuth / JWT", "Async Batch API", "BSON Index"],
    metrics: [
      { label: "Inference", value: "<300ms" },
      { label: "Query Speed", value: "~40%↑" },
      { label: "Records", value: "10,000+" },
    ],
  },
] as const;

export default function HeroShowcaseFrame() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const layerShiftXRaw = useMotionValue(0);
  const layerShiftYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, CARD_TILT_SPRING);
  const rotateY = useSpring(rotateYRaw, CARD_TILT_SPRING);
  const layerShiftX = useSpring(layerShiftXRaw, CARD_TILT_SPRING);
  const layerShiftY = useSpring(layerShiftYRaw, CARD_TILT_SPRING);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TELEMETRY_SLIDES.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [paused, prefersReducedMotion]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    rotateYRaw.set(px * 14);
    rotateXRaw.set(-py * 12);
    layerShiftXRaw.set(-px * 10);
    layerShiftYRaw.set(-py * 10);
  }

  function handleMouseLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    layerShiftXRaw.set(0);
    layerShiftYRaw.set(0);
    setPaused(false);
  }

  const slide = TELEMETRY_SLIDES[activeIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...KINETIC_REVEAL, delay: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      {/* Cascading depth layers (WEFLASH .hero_frame stacked layers inspired) */}
      <motion.div
        aria-hidden="true"
        style={{ x: layerShiftX, y: layerShiftY }}
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-2xl border border-[#A2A2A2]/35 bg-[#D4DDE2]/45"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: layerShiftX, y: layerShiftY }}
        className="pointer-events-none absolute -right-5 -bottom-5 hidden h-full w-full rounded-2xl border border-[#A2A2A2]/20 bg-[#F7F9FA] sm:block"
      />

      {/* Interactive 3D-Tilted Telemetry Card */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative overflow-hidden rounded-2xl border border-[#D4DDE2]/20 bg-[#11181C] p-6 text-white shadow-xl"
      >
        <div
          aria-hidden="true"
          className="architectural-dots-dark pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#5C7E8F]/25 blur-3xl"
        />

        <div className="relative z-10">
          {/* Card Header + Slide Controls */}
          <div className="flex items-center justify-between gap-3 border-b border-[#D4DDE2]/15 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#5C7E8F]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#D4DDE2]/80">
                System Telemetry
              </span>
            </div>

            <div className="flex items-center gap-1" role="tablist" aria-label="Architecture highlights">
              {TELEMETRY_SLIDES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View ${item.domain} telemetry`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      isSelected
                        ? "bg-[#5C7E8F] text-white"
                        : "bg-white/[0.06] text-[#D4DDE2]/65 hover:bg-white/[0.14] hover:text-white"
                    }`}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Slide Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={SNAPPY_SPRING}
              className="mt-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C7E8F]">
                {slide.domain}
              </p>
              <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-white sm:text-xl">
                {slide.title}
              </h2>

              {/* Metrics Strip */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {slide.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#D4DDE2]/15 bg-white/[0.05] px-3 py-2.5"
                  >
                    <p className="font-mono text-base font-semibold tracking-tight text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#D4DDE2]/65">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pipeline Flow */}
              <div className="mt-5 rounded-xl border border-[#D4DDE2]/15 bg-black/25 p-3.5">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#D4DDE2]/55">
                  Execution Pipeline
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {slide.pipeline.map((node, nodeIdx) => (
                    <span
                      key={node}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D4DDE2]"
                    >
                      <span className="rounded border border-[#D4DDE2]/15 bg-white/[0.06] px-2 py-0.5">
                        {node}
                      </span>
                      {nodeIdx < slide.pipeline.length - 1 && (
                        <span className="text-[#5C7E8F]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between border-t border-[#D4DDE2]/15 pt-4">
            <span className="font-mono text-[11px] text-[#D4DDE2]/60">
              End-to-end model → UI
            </span>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#D4DDE2] transition-colors hover:text-white"
            >
              <span>Inspect case studies</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#5C7E8F]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
