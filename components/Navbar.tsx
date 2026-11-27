"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SNAPPY_SPRING } from "@/lib/motion";

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>(
    PORTFOLIO_DATA.navItems[0].id
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navItems.map((item) => item.id);
    const visibleMap = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry);
        }

        const visibleEntries = ids
          .map((id) => visibleMap.get(id))
          .filter(
            (entry): entry is IntersectionObserverEntry =>
              Boolean(entry && entry.isIntersecting)
          );

        if (visibleEntries.length > 0) {
          visibleEntries.sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        setActiveId("contact");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#A2A2A2]/25 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-md font-mono text-sm font-semibold tracking-tight text-[#11181C] transition-colors hover:text-[#5C7E8F]"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#5C7E8F] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
          <span>{PORTFOLIO_DATA.brand}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {PORTFOLIO_DATA.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#11181C]"
                    : "text-[#4A5A63] hover:text-[#11181C]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={SNAPPY_SPRING}
                    className="absolute inset-0 -z-10 rounded-md border border-[#5C7E8F]/25 bg-[#D4DDE2]/45"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={SNAPPY_SPRING}
                    className="absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full bg-[#5C7E8F]"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO_DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C7E8F] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#466371]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#A2A2A2]/30 bg-white/80 text-[#11181C] transition-colors hover:border-[#5C7E8F]/60 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SNAPPY_SPRING}
            className="border-t border-[#A2A2A2]/25 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {PORTFOLIO_DATA.navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-[#5C7E8F]/25 bg-[#D4DDE2]/35 text-[#11181C]"
                          : "text-[#4A5A63] hover:bg-[#F7F9FA] hover:text-[#11181C]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#5C7E8F]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
