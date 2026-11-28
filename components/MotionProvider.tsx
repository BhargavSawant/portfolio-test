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
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";
import IntroCurtain from "@/components/IntroCurtain";
import { TourProvider } from "@/components/TourContext";
import { SNAPPY_SPRING } from "@/lib/motion";

interface EmailCopyContextValue {
  copied: boolean;
  copyEmail: (email: string) => Promise<void>;
}

const EmailCopyContext = createContext<EmailCopyContextValue | null>(null);

export function useEmailCopy(): EmailCopyContextValue {
  const ctx = useContext(EmailCopyContext);
  if (!ctx) {
    throw new Error("useEmailCopy must be used within MotionProvider");
  }
  return ctx;
}

async function writeToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand("copy");
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyEmail = useCallback(async (email: string) => {
    const ok = await writeToClipboard(email);
    if (!ok) return;

    setCopied(true);
    setToastOpen(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setCopied(false);
      setToastOpen(false);
      timerRef.current = null;
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <EmailCopyContext.Provider value={{ copied, copyEmail }}>
        <TourProvider>
          <IntroCurtain />
          {children}

          <div
            className="pointer-events-none fixed bottom-6 right-6 z-50"
            aria-live="polite"
            role="status"
          >
            <AnimatePresence>
              {toastOpen && (
                <motion.div
                  key="email-copied-toast"
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={SNAPPY_SPRING}
                  className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#5C7E8F]/35 bg-white/95 px-4 py-2.5 text-xs font-medium text-[#11181C] shadow-sm backdrop-blur-md"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5C7E8F] text-white">
                    <Check
                      className="h-3 w-3"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-mono tracking-tight">Email copied</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </TourProvider>
      </EmailCopyContext.Provider>
    </MotionConfig>
  );
}
