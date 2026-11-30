"use client";

import { motion } from "framer-motion";

/**
 * ProfileAvatar — geometric initials avatar that doubles as a personal
 * branding mark in the hero section. Replace the inner content with an
 * actual <Image> tag once a photo is available.
 *
 * To use a real photo:
 *   import Image from "next/image";
 *   replace the <div> initials block with:
 *   <Image src="/avatar.jpg" alt="Bhargav Sawant B" fill className="object-cover rounded-full" />
 */
export default function ProfileAvatar({
  size = 72,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Outer ring — frosted aura */}
      <div
        className="absolute inset-0 rounded-full border border-[#5C7E8F]/30 bg-[#D4DDE2]/20 backdrop-blur-sm"
        style={{ width: size, height: size }}
      />

      {/* Inner avatar circle */}
      <div
        className="absolute inset-[3px] flex items-center justify-center rounded-full bg-gradient-to-br from-[#1E2930] to-[#11181C]"
      >
        {/* Initials */}
        <span
          className="select-none font-mono font-bold text-white"
          style={{ fontSize: Math.round(size * 0.32), letterSpacing: "-0.04em" }}
        >
          B
        </span>
      </div>

      {/* Steel-blue accent dot — top-right */}
      <div
        className="absolute rounded-full bg-[#5C7E8F]"
        style={{
          width: Math.round(size * 0.14),
          height: Math.round(size * 0.14),
          top: Math.round(size * 0.04),
          right: Math.round(size * 0.04),
        }}
      />

      {/* Corner marker lines */}
      <svg
        className="pointer-events-none absolute inset-0"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-hidden="true"
      >
        {/* top-left L */}
        <line
          x1="0"
          y1={size * 0.18}
          x2="0"
          y2="0"
          stroke="rgba(92,126,143,0.45)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="0"
          x2={size * 0.18}
          y2="0"
          stroke="rgba(92,126,143,0.45)"
          strokeWidth="1"
        />
        {/* bottom-right L */}
        <line
          x1={size}
          y1={size * 0.82}
          x2={size}
          y2={size}
          stroke="rgba(92,126,143,0.45)"
          strokeWidth="1"
        />
        <line
          x1={size}
          y1={size}
          x2={size * 0.82}
          y2={size}
          stroke="rgba(92,126,143,0.45)"
          strokeWidth="1"
        />
      </svg>
    </motion.div>
  );
}
