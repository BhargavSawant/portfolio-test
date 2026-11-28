"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import AnimatedMetric from "@/components/AnimatedMetric";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SMOOTH_REVEAL, STANDARD_VIEWPORT } from "@/lib/motion";

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-[#A2A2A2]/25 bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
              01 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#11181C] sm:text-4xl"
            >
              Engineering Experience
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E7B82]">
            Production frontend interfaces paired with authenticated APIs, indexed persistence, and low-latency ML services.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          {/* Passive rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[9px] w-[1px] bg-[#A2A2A2]/30 sm:left-[13px]"
          />

          {/* Scroll-drawn steel-blue rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-[8.5px] w-[2px] origin-top bg-[#5C7E8F] sm:left-[12.5px]"
          />

          <div className="space-y-8">
            {PORTFOLIO_DATA.experience.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={STANDARD_VIEWPORT}
                transition={{ ...SMOOTH_REVEAL, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#5C7E8F] bg-white sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5C7E8F]" />
                </span>

                <div className="rounded-2xl border border-[#A2A2A2]/30 bg-[#D4DDE2]/20 p-6 backdrop-blur-md transition-colors hover:border-[#5C7E8F]/60 sm:p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-[#11181C] sm:text-xl">
                          {item.role}
                        </h3>
                        {item.isPlaceholder && (
                          <span className="rounded-md border border-dashed border-[#A2A2A2]/50 bg-white/80 px-2 py-0.5 font-mono text-[11px] text-[#6E7B82]">
                            Editable Slot
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[#5C7E8F]">
                        {item.company}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-md border border-[#A2A2A2]/30 bg-white/85 px-3 py-1 font-mono text-xs text-[#4A5A63]">
                      {item.period}
                    </span>
                  </div>

                  {item.metrics && item.metrics.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.metrics.map((metric) => (
                        <AnimatedMetric
                          key={metric.display}
                          metric={metric}
                          highlight
                        />
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {item.bullets.map((bullet) => {
                      const isPlaceholderBullet =
                        bullet.startsWith("[Placeholder");
                      return (
                        <li
                          key={bullet}
                          className={`flex items-start gap-3 text-sm leading-relaxed ${
                            isPlaceholderBullet
                              ? "text-[#6E7B82] italic"
                              : "text-[#4A5A63]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#5C7E8F]"
                          />
                          <span>{bullet}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#A2A2A2]/25 pt-4">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#A2A2A2]/30 bg-[#F7F9FA] px-2.5 py-1 font-mono text-xs text-[#4A5A63]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
