"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { MetricItem } from "@/data/portfolio";

function formatNumber(
  value: number,
  decimals: number,
  format: "comma" | "plain"
): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  if (format === "comma") {
    const [intPart, decPart] = fixed.split(".");
    const formattedInt = Number(intPart).toLocaleString("en-US");
    return decPart ? `${formattedInt}.${decPart}` : formattedInt;
  }
  return fixed;
}

export default function AnimatedMetric({
  metric,
  highlight = false,
  tone = "light",
}: {
  metric: MetricItem;
  highlight?: boolean;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(metric.display);

  useEffect(() => {
    const numeric = metric.numeric;
    if (!numeric || !isInView || prefersReducedMotion) {
      return;
    }

    const decimals = numeric.decimals ?? 0;
    const prefix = numeric.prefix ?? "";
    const suffix = numeric.suffix ?? "";
    const format = numeric.format ?? "plain";

    const controls = animate(0, numeric.target, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayText(
          `${prefix}${formatNumber(latest, decimals, format)}${suffix}`
        );
      },
      onComplete: () => {
        setDisplayText(metric.display);
      },
    });

    return () => controls.stop();
  }, [isInView, metric, prefersReducedMotion]);

  const isPlaceholder = !metric.numeric && metric.display.startsWith("[");

  const badgeTone =
    tone === "dark"
      ? isPlaceholder
        ? "border-dashed border-[#D4DDE2]/25 bg-white/[0.04] text-[#D4DDE2]/65"
        : highlight
          ? "border-[#5C7E8F]/60 bg-[#5C7E8F]/25 font-medium text-white"
          : "border-[#D4DDE2]/20 bg-white/[0.07] font-medium text-[#D4DDE2]"
      : isPlaceholder
        ? "border-dashed border-[#A2A2A2]/50 bg-[#F7F9FA] text-[#6E7B82]"
        : highlight
          ? "border-[#5C7E8F]/35 bg-[#D4DDE2]/35 font-medium text-[#11181C]"
          : "border-[#A2A2A2]/30 bg-[#F7F9FA] font-medium text-[#11181C]";

  return (
    <span
      ref={ref}
      aria-label={metric.display}
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs tracking-tight tabular-nums ${badgeTone}`}
    >
      <span
        className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#5C7E8F]"
        aria-hidden="true"
      />
      <span>{displayText}</span>
    </span>
  );
}
