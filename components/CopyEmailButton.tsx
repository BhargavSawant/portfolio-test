"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEmailCopy } from "@/components/MotionProvider";
import { SNAPPY_SPRING } from "@/lib/motion";

export default function CopyEmailButton({
  email,
  variant = "primary",
  className = "",
}: {
  email: string;
  variant?: "primary" | "subtle";
  className?: string;
}) {
  const { copied, copyEmail } = useEmailCopy();

  const baseStyles =
    variant === "primary"
      ? "inline-flex items-center gap-2.5 rounded-xl bg-[#5C7E8F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#466371]"
      : "inline-flex items-center gap-2 rounded-lg border border-[#A2A2A2]/35 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#11181C] backdrop-blur-md transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA]";

  return (
    <button
      type="button"
      onClick={() => void copyEmail(email)}
      aria-label={`Copy email address ${email}`}
      className={`${baseStyles} ${className}`.trim()}
    >
      <span className="font-mono">{email}</span>
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied-icon"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={SNAPPY_SPRING}
              className="inline-flex items-center justify-center"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="copy-icon"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={SNAPPY_SPRING}
              className="inline-flex items-center justify-center"
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
