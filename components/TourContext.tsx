"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Square } from "lucide-react";
import { SNAPPY_SPRING } from "@/lib/motion";

const TOUR_STOPS = [
  { id: "top", label: "00 / Overview" },
  { id: "experience", label: "01 / Experience" },
  { id: "projects", label: "02 / Selected Work" },
  { id: "stack", label: "03 / Architecture" },
  { id: "research", label: "04 / Research" },
  { id: "contact", label: "05 / Contact" },
] as const;

interface TourContextValue {
  isTouring: boolean;
  tourCompleted: boolean;
  currentStopLabel: string;
  progress: number;
  startTour: () => void;
  stopTour: () => void;
  returnToTop: () => void;
}

const TourContext = createContext<TourContextValue | null>(null);

export function useGuidedTour(): TourContextValue {
  const ctx = useContext(TourContext);
  if (!ctx) {
    throw new Error("useGuidedTour must be used within TourProvider");
  }
  return ctx;
}

export function TourProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [isTouring, setIsTouring] = useState(false);
  const [tourCompleted, setTourCompleted] = useState(false);
  const [currentStopLabel, setCurrentStopLabel] = useState<string>(
    TOUR_STOPS[0].label
  );
  const [progress, setProgress] = useState(0);

  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const bannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cleanupAnimation = useCallback(() => {
    activeRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const stopTour = useCallback(() => {
    cleanupAnimation();
    setIsTouring(false);
  }, [cleanupAnimation]);

  const returnToTop = useCallback(() => {
    setTourCompleted(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [prefersReducedMotion]);

  const startTour = useCallback(() => {
    cleanupAnimation();
    setTourCompleted(false);

    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (maxScroll <= 0) return;

    if (prefersReducedMotion) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "auto" });
      return;
    }

    // Start cleanly from top or current scroll position
    const startY = window.scrollY > maxScroll * 0.85 ? 0 : window.scrollY;
    if (startY === 0 && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    const totalDuration = 18500;
    const distance = maxScroll - startY;
    const startTime = performance.now();

    activeRef.current = true;
    setIsTouring(true);
    setProgress(startY / maxScroll);

    const updateStopLabel = (currentScrollY: number) => {
      const marker = currentScrollY + window.innerHeight * 0.35;
      let activeLabel: string = TOUR_STOPS[0].label;

      for (const stop of TOUR_STOPS) {
        const el = document.getElementById(stop.id);
        if (el && el.offsetTop <= marker) {
          activeLabel = stop.label;
        }
      }
      setCurrentStopLabel(activeLabel);
    };

    const step = (now: number) => {
      if (!activeRef.current) return;

      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);
      // Smooth sine ease in/out across the full walkthrough
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      const nextY = startY + distance * eased;

      window.scrollTo({ top: nextY, behavior: "auto" });
      setProgress(nextY / maxScroll);
      updateStopLabel(nextY);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        cleanupAnimation();
        setIsTouring(false);
        setTourCompleted(true);
        if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
        bannerTimerRef.current = setTimeout(() => {
          setTourCompleted(false);
        }, 6500);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [cleanupAnimation, prefersReducedMotion]);

  // Cancel tour automatically if the user takes over scrolling or presses Escape
  useEffect(() => {
    if (!isTouring) return;

    const handleInterrupt = () => stopTour();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " ") {
        stopTour();
      }
    };

    window.addEventListener("wheel", handleInterrupt, { passive: true });
    window.addEventListener("touchstart", handleInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleInterrupt);
      window.removeEventListener("touchstart", handleInterrupt);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTouring, stopTour]);

  useEffect(() => {
    return () => {
      cleanupAnimation();
      if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    };
  }, [cleanupAnimation]);

  return (
    <TourContext.Provider
      value={{
        isTouring,
        tourCompleted,
        currentStopLabel,
        progress,
        startTour,
        stopTour,
        returnToTop,
      }}
    >
      {children}

      {/* Floating Tour Control Pill (WEFLASH Blitztour-inspired) */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          {isTouring && (
            <motion.div
              key="tour-active-pill"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={SNAPPY_SPRING}
              className="pointer-events-auto relative overflow-hidden rounded-full border border-[#D4DDE2]/25 bg-[#11181C]/92 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                style={{ transform: `scaleX(${progress})` }}
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#5C7E8F]"
              />
              <div className="flex items-center gap-3.5">
                <span className="flex items-center gap-2 font-mono text-[11px] text-[#D4DDE2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5C7E8F]" />
                  <span>{currentStopLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={stopTour}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-white/20"
                >
                  <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  <span>Stop tour</span>
                </button>
              </div>
            </motion.div>
          )}

          {!isTouring && tourCompleted && (
            <motion.div
              key="tour-complete-pill"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={SNAPPY_SPRING}
              className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#D4DDE2]/25 bg-[#11181C]/92 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md"
            >
              <span className="font-mono text-[11px] text-[#D4DDE2]">
                Tour complete
              </span>
              <button
                type="button"
                onClick={returnToTop}
                className="inline-flex items-center gap-1 rounded-full bg-[#5C7E8F] px-3 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-[#466371]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TourContext.Provider>
  );
}
