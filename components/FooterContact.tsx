"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import CopyEmailButton from "@/components/CopyEmailButton";
import MagneticButton from "@/components/MagneticButton";
import SocialIcon from "@/components/SocialIcon";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  KINETIC_REVEAL,
  SMOOTH_REVEAL,
  STANDARD_VIEWPORT,
} from "@/lib/motion";

export default function FooterContact() {
  const externalProfiles = PORTFOLIO_DATA.socialLinks.filter(
    (link) => link.kind !== "email"
  );

  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-[#11181C] pt-20 pb-8 text-white sm:pt-24"
    >
      {/* Atmospheric steel-blue haze + subtle noise texture (WEFLASH footer_cta inspired) */}
      <div
        aria-hidden="true"
        className="architectural-dots-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[#5C7E8F]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Primary CTA Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STANDARD_VIEWPORT}
          transition={SMOOTH_REVEAL}
          className="rounded-2xl border border-[#D4DDE2]/20 bg-white/[0.04] p-7 backdrop-blur-md sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C7E8F]">
                05 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {PORTFOLIO_DATA.footer.ctaHeadline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D4DDE2]/80">
                {PORTFOLIO_DATA.footer.ctaSubcopy}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <MagneticButton>
                <CopyEmailButton email={PORTFOLIO_DATA.email} variant="primary" />
              </MagneticButton>

              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D4DDE2]/75 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#5C7E8F]" aria-hidden="true" />
                <span>Open default mail client</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D4DDE2]/15 pt-7 md:grid-cols-3 md:items-center">
            {/* Quick Navigation */}
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
              {PORTFOLIO_DATA.navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="font-mono text-xs text-[#D4DDE2]/70 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PORTFOLIO_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#5C7E8F] transition-colors hover:text-white"
              >
                Resume
              </a>
            </nav>

            {/* Social Profiles */}
            <div className="flex flex-wrap items-center gap-2 md:justify-center">
              {externalProfiles.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#D4DDE2]/20 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[#D4DDE2] transition-colors hover:border-[#5C7E8F] hover:bg-[#5C7E8F] hover:text-white"
                >
                  <SocialIcon
                    kind={link.kind}
                    className="h-3.5 w-3.5 text-[#5C7E8F] transition-colors group-hover:text-white"
                  />
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 md:justify-end">
              <p className="font-mono text-xs text-[#D4DDE2]/55">
                © 2026 {PORTFOLIO_DATA.hero.name}
              </p>
              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex items-center gap-1 rounded-lg border border-[#D4DDE2]/20 bg-white/[0.05] px-2.5 py-1.5 font-mono text-xs text-[#D4DDE2] transition-colors hover:border-[#5C7E8F] hover:text-white"
              >
                <span>Top</span>
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Giant Architectural Display Wordmark (WEFLASH footer wordmark inspired) */}
        <div className="mt-10 overflow-hidden border-t border-[#D4DDE2]/10 pt-6">
          <motion.p
            initial={{ y: "55%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={STANDARD_VIEWPORT}
            transition={KINETIC_REVEAL}
            aria-hidden="true"
            className="text-center font-mono text-[clamp(2.65rem,12.5vw,9.5rem)] font-bold tracking-[-0.06em] leading-[0.88] text-[#D4DDE2]/12 uppercase select-none"
          >
            {PORTFOLIO_DATA.brand}
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
