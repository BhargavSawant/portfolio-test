"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CopyEmailButton from "@/components/CopyEmailButton";
import SocialIcon from "@/components/SocialIcon";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  fadeLiftVariants,
  maskedLineVariants,
  SMOOTH_REVEAL,
} from "@/lib/motion";

export default function HeroSection() {
  const { hero, socialLinks, email } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#A2A2A2]/25"
    >
      {/* Subtle architectural line & dot grid fading in on load */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="architectural-grid absolute inset-0 opacity-85"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
          }}
        />
        <div
          className="architectural-dots absolute inset-0 opacity-50"
          style={{
            maskImage:
              "radial-gradient(ellipse 65% 60% at 65% 25%, #000 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 60% at 65% 25%, #000 20%, transparent 100%)",
          }}
        />
      </motion.div>

      <div className="mx-auto max-w-5xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-28">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SMOOTH_REVEAL, delay: 0.04 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#A2A2A2]/35 bg-[#D4DDE2]/30 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#5C7E8F]"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-medium tracking-tight text-[#4A5A63]">
            {hero.statusPill}
          </span>
        </motion.div>

        {/* Masked Line Reveal for H1 & Sub-headline */}
        <div className="space-y-4">
          <div className="overflow-hidden">
            <motion.h1
              id="hero-heading"
              variants={maskedLineVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="text-4xl font-semibold tracking-tight text-[#11181C] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {hero.name}
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.p
              variants={maskedLineVariants}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="max-w-3xl text-lg font-medium leading-snug text-[#4A5A63] sm:text-2xl sm:leading-snug"
            >
              {hero.subHeadline}
            </motion.p>
          </div>
        </div>

        {/* Short Bio */}
        <motion.p
          variants={fadeLiftVariants}
          initial="hidden"
          animate="visible"
          custom={0.22}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A5A63]"
        >
          {hero.bio}
        </motion.p>

        {/* Primary Actions */}
        <motion.div
          variants={fadeLiftVariants}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-xl bg-[#5C7E8F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#466371]"
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-xl border border-[#A2A2A2]/40 bg-white/80 px-5 py-3 text-sm font-semibold text-[#11181C] backdrop-blur-md transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA]"
          >
            <span>{hero.secondaryCta.label}</span>
          </a>

          <CopyEmailButton
            email={email}
            variant="subtle"
            className="hidden sm:inline-flex"
          />
        </motion.div>

        {/* Social Links Row */}
        <motion.div
          variants={fadeLiftVariants}
          initial="hidden"
          animate="visible"
          custom={0.38}
          className="mt-10 border-t border-[#A2A2A2]/25 pt-7"
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="mr-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6E7B82]">
              Profiles
            </span>
            {socialLinks.map((link) => {
              const isExternal = link.kind !== "email";
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#A2A2A2]/30 bg-white/85 px-3 py-1.5 text-xs font-medium text-[#4A5A63] transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA] hover:text-[#11181C]"
                >
                  <SocialIcon
                    kind={link.kind}
                    className="h-3.5 w-3.5 text-[#5C7E8F] transition-colors group-hover:text-[#466371]"
                  />
                  <span>{link.label}</span>
                  {isExternal && (
                    <ArrowUpRight
                      className="h-3 w-3 text-[#6E7B82] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
