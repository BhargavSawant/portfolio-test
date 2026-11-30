"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import { SNAPPY_SPRING } from "@/lib/motion";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A2A2A2]/30 bg-white/85 transition-colors hover:border-[#5C7E8F]/60 hover:bg-[#F7F9FA] dark:border-white/10 dark:bg-white/5 dark:hover:border-[#5C7E8F]/50 dark:hover:bg-white/10 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.span
            key="sun"
            initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0, rotate: 30 }}
            transition={SNAPPY_SPRING}
          >
            <Sun
              className="h-3.5 w-3.5 text-[#D4DDE2]"
              aria-hidden="true"
            />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ scale: 0.6, opacity: 0, rotate: 30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0, rotate: -30 }}
            transition={SNAPPY_SPRING}
          >
            <Moon
              className="h-3.5 w-3.5 text-[#4A5A63]"
              aria-hidden="true"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
