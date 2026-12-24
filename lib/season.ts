import { isRunning } from "@/lib/promos";

// ─── Winter look ──────────────────────────────────────────────────────────────
// A seasonal touch, not tied to any holiday: light snow over the hero and a
// "Spécial hiver" banner pointing to hot drinks and crêpes.
// It shows only between `start` and `end` (YYYY-MM-DD, inclusive, Oran time),
// so it switches itself off after winter. Set `enabled: false` to hide it now.

export const WINTER = {
  enabled: true,
  start: "2026-12-01",
  end: "2027-03-20",
  title: "Spécial hiver",
  text: "Une boisson chaude et une crêpe pour se réchauffer.",
  /** Menu categories the banner buttons scroll to (must exist in lib/menu.ts) */
  links: [
    { category: "Hot Beverages", label: "Boissons chaudes" },
    { category: "Crepes", label: "Crêpes" },
  ],
};

export function isWinterOn(today: string | null): boolean {
  return WINTER.enabled && isRunning(WINTER, today);
}
