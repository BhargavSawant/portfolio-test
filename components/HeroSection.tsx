"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import CopyEmailButton from "@/components/CopyEmailButton";
import HeroShowcaseFrame from "@/components/HeroShowcaseFrame";
import MagneticButton from "@/components/MagneticButton";
import ProfileAvatar from "@/components/ProfileAvatar";
import SocialIcon from "@/components/SocialIcon";
import { useGuidedTour } from "@/components/TourContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  fadeLiftVariants,
  KINETIC_REVEAL,
  maskedLineVariants,
} from "@/lib/motion";

export default function HeroSection() {
  const { hero, socialLinks, email } = PORTFOLIO_DATA;
  const { startTour } = useGuidedTour();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#A2A2A2]/25 bg-[var(--bg-primary,#FFFFFF)]"
    >
      {/* Subtle architectural line & dot grid + soft steel-blue corner aura */}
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
              "radial-gradient(ellipse 80% 72% at 50% 38%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 72% at 50% 38%, #000 35%, transparent 100%)",
          }}
        />
        <div
          className="architectural-dots absolute inset-0 opacity-50"
          style={{
            maskImage:
              "radial-gradient(ellipse 65% 60% at 72% 28%, #000 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 60% at 72% 28%, #000 20%, transparent 100%)",
          }}
        />
      </motion.div>

      <div className="mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...KINETIC_REVEAL, delay: 0.28 }}
              className="mb-7 flex items-center gap-4"
            >
              <ProfileAvatar size={56} />
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#A2A2A2]/35 bg-[#D4DDE2]/35 px-3.5 py-1.5 backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full bg-[#5C7E8F]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium tracking-tight text-[#4A5A63]">
                  {hero.statusPill}
                </span>
              </div>
            </motion.div>

            {/* Masked Kinetic Line Reveal */}
            <div className="space-y-4">
              <div className="overflow-hidden">
                <motion.h1
                  id="hero-heading"
                  variants={maskedLineVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.34}
                  className="origin-left text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.04]"
                >
                  {hero.name}
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.p
                  variants={maskedLineVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.44}
                  className="origin-left text-lg font-medium leading-snug text-[#4A5A63] sm:text-2xl sm:leading-snug"
                >
                  {hero.subHeadline}
                </motion.p>
              </div>
            </div>

            {/* Bio */}
            <motion.p
              variants={fadeLiftVariants}
              initial="hidden"
              animate="visible"
              custom={0.56}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#4A5A63]"
            >
              {hero.bio}
            </motion.p>

            {/* Primary Actions (Magnetic CTAs + Guided Tour) */}
            <motion.div
              variants={fadeLiftVariants}
              initial="hidden"
              animate="visible"
              custom={0.64}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <a
                  href={hero.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#5C7E8F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#466371]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={startTour}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-[#11181C] bg-[#11181C] px-4 py-3 font-mono text-xs font-medium text-white transition-colors hover:bg-[#1e2930]"
                >
                  <span
                    aria-hidden="true"
                    className="animate-glint pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <Play className="h-3.5 w-3.5 fill-current text-[#5C7E8F]" aria-hidden="true" />
                  <span>Guided Tour · 20s</span>
                </button>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#A2A2A2]/40 bg-white/85 px-4 py-3 text-sm font-semibold text-[#11181C] backdrop-blur-md transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA]"
                >
                  <span>{hero.secondaryCta.label}</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social Links & Quick Email Copy */}
            <motion.div
              variants={fadeLiftVariants}
              initial="hidden"
              animate="visible"
              custom={0.72}
              className="mt-9 border-t border-[#A2A2A2]/25 pt-6"
            >
              <div className="flex flex-wrap items-center gap-2.5">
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
                <CopyEmailButton
                  email={email}
                  variant="subtle"
                  className="hidden sm:inline-flex"
                />
              </div>
            </motion.div>
          </div>

          {/* Right 3D Interactive Showcase Column */}
          <div className="lg:col-span-5">
            <HeroShowcaseFrame />
          </div>
        </div>
      </div>
    </section>
  );
}
