import type { MenuItem } from "@/lib/menu";

// ─── Promotions ───────────────────────────────────────────────────────────────
//
// Two kinds of offers, both edited in this file only:
//
// 1. PROMOS: a reduced price on one menu item. The item shows the old price
//    crossed out, a badge, and appears in a "Promos" section at the top of the
//    menu. The cart and the WhatsApp order use the promo price automatically.
//
//      { itemId: "11", price: 450, label: "-25 %", start: "2027-01-05", end: "2027-01-12" }
//
//    itemId  → the item's `id` in lib/menu.ts
//    price   → the new price in DA (must be lower than the normal price)
//    label   → optional badge text (default: the percentage, e.g. "-25 %")
//    start / end → optional, "YYYY-MM-DD", both days included, Oran time.
//                  Without dates the promo runs until it is removed.
//
// 2. OFFERS: a banner message for deals that are not a single price,
//    e.g. "1 crêpe achetée = 1 café offert, du dimanche au jeudi".
//
//      { title: "Café offert", text: "Pour toute crêpe achetée avant 16h.", end: "2027-01-31" }
//
// Leave both lists empty and nothing promotional is shown.

export interface Promo {
  itemId: string;
  price: number;
  label?: string;
  start?: string;
  end?: string;
}

export interface Offer {
  title: string;
  text: string;
  start?: string;
  end?: string;
}

export const PROMOS: Promo[] = [];

export const OFFERS: Offer[] = [];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Today's date in Oran as "YYYY-MM-DD". */
export function todayInOran(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Algiers",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Whether a dated entry is running. `today` is null until the browser has
 * checked the date: dated entries stay hidden until then, so a page built
 * days ago never shows an expired promo.
 */
export function isRunning(
  entry: { start?: string; end?: string },
  today: string | null,
): boolean {
  if (!entry.start && !entry.end) return true;
  if (!today) return false;
  if (entry.start && today < entry.start) return false;
  if (entry.end && today > entry.end) return false;
  return true;
}

/** "jusqu'au 12 janv." for an end date, or null. */
export function formatUntil(end?: string): string | null {
  if (!end) return null;
  const [y, m, d] = end.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  const label = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
  return `jusqu'au ${label}`;
}

/**
 * Returns the menu with running promos applied: `price` becomes the promo
 * price and the normal price moves to `originalPrice`. Invalid promos (unknown
 * item, price not lower than the normal one) are ignored.
 */
export function applyPromos(
  items: MenuItem[],
  promos: Promo[],
  today: string | null,
): MenuItem[] {
  const running = new Map<string, Promo>();
  for (const promo of promos) {
    if (isRunning(promo, today)) running.set(promo.itemId, promo);
  }
  if (running.size === 0) return items;

  return items.map((item) => {
    const promo = running.get(item.id);
    if (!promo || !(promo.price > 0) || promo.price >= item.price) return item;
    const percent = Math.round((1 - promo.price / item.price) * 100);
    return {
      ...item,
      price: promo.price,
      originalPrice: item.price,
      promoLabel: promo.label ?? `-${percent} %`,
      promoUntil: formatUntil(promo.end) ?? undefined,
    };
  });
}
