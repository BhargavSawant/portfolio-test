"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { KINETIC_REVEAL } from "@/lib/motion";

export default function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  const shouldShow = visible && !prefersReducedMotion;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="intro-curtain"
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { ...KINETIC_REVEAL, duration: 0.65 },
          }}
          className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#11181C]"
        >
          <div className="flex flex-col items-center gap-4">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="h-12 w-12 text-[#D4DDE2]"
            >
              <motion.rect
                x="6"
                y="6"
                width="52"
                height="52"
                rx="12"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M21 19h14a7 7 0 0 1 0 13H21V19Zm0 13h15.5a7.5 7.5 0 0 1 0 14H21V32Z"
                stroke="#5C7E8F"
                strokeWidth="2.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#D4DDE2]/80"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#5C7E8F]" />
              <span>BHARGAV.DEV</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
