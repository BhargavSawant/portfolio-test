"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA, type CredentialItem } from "@/data/portfolio";
import { SMOOTH_REVEAL, STANDARD_VIEWPORT } from "@/lib/motion";

function CredentialIcon({ kind }: { kind: CredentialItem["kind"] }) {
  if (kind === "publication") {
    return <BookOpen className="h-4 w-4 text-[#5C7E8F]" aria-hidden="true" />;
  }
  if (kind === "education") {
    return (
      <GraduationCap className="h-4 w-4 text-[#5C7E8F]" aria-hidden="true" />
    );
  }
  return <Award className="h-4 w-4 text-[#5C7E8F]" aria-hidden="true" />;
}

export default function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="scroll-mt-20 bg-[#F7F9FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
              04 / Research & Credentials
            </p>
            <h2
              id="research-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#11181C] sm:text-4xl"
            >
              Publication, Education & Certifications
            </h2>
          </div>
        </motion.div>

        <div className="divide-y divide-[#A2A2A2]/25 overflow-hidden rounded-2xl border border-[#A2A2A2]/30 bg-white/85 backdrop-blur-md">
          {PORTFOLIO_DATA.researchAndCredentials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={STANDARD_VIEWPORT}
              transition={{ ...SMOOTH_REVEAL, delay: idx * 0.06 }}
              className="flex flex-col gap-3 p-6 transition-colors hover:bg-[#D4DDE2]/15 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A2A2A2]/30 bg-[#F7F9FA]">
                  <CredentialIcon kind={item.kind} />
                </span>

                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C7E8F]">
                    {item.badge}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-[#11181C] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A5A63]">
                    {item.detail}
                  </p>
                </div>
              </div>

              {item.meta && (
                <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-[#A2A2A2]/30 bg-[#F7F9FA] px-2.5 py-1 font-mono text-xs text-[#6E7B82]">
                  {item.meta}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
