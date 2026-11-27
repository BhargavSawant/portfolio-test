"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SMOOTH_REVEAL, SNAPPY_SPRING, STANDARD_VIEWPORT } from "@/lib/motion";

const LAYER_ICONS = [Layers, Database, Cpu] as const;

export default function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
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
              03 / Technical Architecture
            </p>
            <h2
              id="stack-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#11181C] sm:text-3xl"
            >
              System Stack by Layer
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E7B82]">
            Core technologies grouped from user-facing interfaces down to APIs, storage engines, and ML models.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_DATA.stackLayers.map((layer, colIdx) => {
            const Icon = LAYER_ICONS[colIdx] ?? Layers;
            const colDelay = colIdx * 0.1;

            return (
              <motion.div
                key={layer.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={STANDARD_VIEWPORT}
                transition={{ ...SMOOTH_REVEAL, delay: colDelay }}
                className="flex flex-col rounded-2xl border border-[#A2A2A2]/30 bg-white p-6 transition-colors hover:border-[#5C7E8F]/60"
              >
                <div className="flex items-center justify-between border-b border-[#A2A2A2]/25 pb-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#5C7E8F]">
                    {layer.index} /
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A2A2A2]/30 bg-[#F7F9FA] text-[#5C7E8F]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#11181C]">
                  {layer.title}
                </h3>
                <p className="mt-1 text-xs text-[#6E7B82]">{layer.subtitle}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {layer.items.map((item, tagIdx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={STANDARD_VIEWPORT}
                      transition={{
                        ...SMOOTH_REVEAL,
                        delay: colDelay + tagIdx * 0.03,
                      }}
                      className="inline-block"
                    >
                      <motion.span
                        whileHover={{ y: -2 }}
                        transition={SNAPPY_SPRING}
                        className="inline-flex cursor-default items-center rounded-md border border-[#A2A2A2]/30 bg-[#F7F9FA] px-2.5 py-1.5 font-mono text-xs text-[#11181C] transition-colors hover:border-[#5C7E8F] hover:bg-[#D4DDE2]/25"
                      >
                        {item}
                      </motion.span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
