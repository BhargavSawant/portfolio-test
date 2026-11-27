"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import CopyEmailButton from "@/components/CopyEmailButton";
import SocialIcon from "@/components/SocialIcon";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SMOOTH_REVEAL, STANDARD_VIEWPORT } from "@/lib/motion";

export default function FooterContact() {
  const externalProfiles = PORTFOLIO_DATA.socialLinks.filter(
    (link) => link.kind !== "email"
  );

  return (
    <footer id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="rounded-2xl border border-[#A2A2A2]/30 bg-[#D4DDE2]/25 p-7 backdrop-blur-md sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
                05 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#11181C] sm:text-3xl">
                {PORTFOLIO_DATA.footer.ctaHeadline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5A63]">
                {PORTFOLIO_DATA.footer.ctaSubcopy}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <CopyEmailButton email={PORTFOLIO_DATA.email} variant="primary" />

              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4A5A63] transition-colors hover:text-[#5C7E8F]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open default mail client</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#A2A2A2]/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              {externalProfiles.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#A2A2A2]/30 bg-white/85 px-3 py-1.5 text-xs font-medium text-[#4A5A63] transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA] hover:text-[#11181C]"
                >
                  <SocialIcon
                    kind={link.kind}
                    className="h-3.5 w-3.5 text-[#5C7E8F]"
                  />
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3 w-3 text-[#6E7B82] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <p className="font-mono text-xs text-[#6E7B82]">
              {PORTFOLIO_DATA.brand} • © 2026 {PORTFOLIO_DATA.hero.name}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
