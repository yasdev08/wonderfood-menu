"use client";

import { motion } from "framer-motion";
import { Coffee, Snowflake } from "lucide-react";
import { WINTER } from "@/lib/season";

interface WinterBannerProps {
  /** Categories that actually exist on the menu right now */
  available: string[];
  onGoTo: (category: string) => void;
}

export function WinterBanner({ available, onGoTo }: WinterBannerProps) {
  const links = WINTER.links.filter((l) => available.includes(l.category));

  return (
    <motion.section
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      aria-label={WINTER.title}
      className="max-w-7xl mx-auto px-4 pt-4"
    >
      <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-[#6A2A10] via-[#4A1A08] to-[#3A1406] p-4 sm:p-6 shadow-lg">
        <Snowflake
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 text-white/10"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-accent">
              <Coffee className="h-4 w-4" aria-hidden="true" />
              {WINTER.title}
            </p>
            <p className="mt-1.5 text-base sm:text-lg font-semibold text-white">
              {WINTER.text}
            </p>
          </div>
          {links.length > 0 && (
            <div className="flex gap-2">
              {links.map((l) => (
                <button
                  key={l.category}
                  type="button"
                  onClick={() => onGoTo(l.category)}
                  className="flex-1 sm:flex-none rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground shadow-md transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer whitespace-nowrap"
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
