"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { formatUntil, type Offer } from "@/lib/promos";

interface PromoBannerProps {
  offers: Offer[];
  /** Number of menu items currently on promo */
  promoCount: number;
  onSeePromos: () => void;
}

/** Shown under the hero only while an offer or a promo is running. */
export function PromoBanner({ offers, promoCount, onSeePromos }: PromoBannerProps) {
  if (offers.length === 0 && promoCount === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      aria-label="Promotions"
      className="max-w-7xl mx-auto px-4 pt-4"
    >
      <div className="rounded-2xl bg-accent text-accent-foreground p-4 sm:p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="h-5 w-5" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em]">
            Offres du moment
          </p>
        </div>

        {offers.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {offers.map((offer) => {
              const until = formatUntil(offer.end);
              return (
                <li
                  key={`${offer.title}-${offer.end ?? ""}`}
                  className="rounded-xl bg-white/45 p-3 sm:p-4"
                >
                  <p className="text-base sm:text-lg font-extrabold leading-tight">
                    {offer.title}
                  </p>
                  <p className="mt-1 text-sm">{offer.text}</p>
                  {until && (
                    <p className="mt-1.5 text-xs font-semibold opacity-75">
                      Offre valable {until}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {promoCount > 0 && (
          <button
            type="button"
            onClick={onSeePromos}
            className={`${offers.length > 0 ? "mt-4" : ""} w-full sm:w-auto rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer`}
          >
            Voir {promoCount > 1 ? `les ${promoCount} articles en promo` : "l'article en promo"}
          </button>
        )}
      </div>
    </motion.section>
  );
}
