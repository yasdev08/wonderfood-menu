/** Chrome's install event. It is not in TypeScript's DOM types yet. */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __wfInstall?: InstallPromptEvent;
  }
}

/**
 * Runs before React: Chrome may offer installation while the page is still
 * loading, and only once. preventDefault() also hides Chrome's own bar.
 */
export const CAPTURE_INSTALL_SCRIPT =
  'window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__wfInstall=e;window.dispatchEvent(new Event("wf:installable"))});';

const ORDER_SENT = "wf:order-sent";

/** Call when an order opens in WhatsApp. */
export function announceOrder(): void {
  window.dispatchEvent(new Event(ORDER_SENT));
}

export function onOrderSent(callback: () => void): () => void {
  window.addEventListener(ORDER_SENT, callback);
  return () => window.removeEventListener(ORDER_SENT, callback);
}

const DAY = 24 * 60 * 60 * 1000;
/** After "close", the bar stays away for a month. */
export const CLOSED_DAYS = 30;
/** After the menu was added to the phone. */
export const ADDED_DAYS = 365;
/** Coming back after this long counts as a new visit, not a reload. */
const NEW_VISIT_AFTER = 60 * 60 * 1000;

const KEY_SNOOZE = "wf-install-snooze-until";
const KEY_LAST_SEEN = "wf-last-seen";

// Storage can be blocked (private browsing): then the bar only follows orders.
function read(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

function write(key: string, value: number): void {
  try {
    localStorage.setItem(key, String(value));
  } catch {}
}

export const isSnoozed = () => Date.now() < read(KEY_SNOOZE);
export const snooze = (days: number) => write(KEY_SNOOZE, Date.now() + days * DAY);

/** True when this customer already came, at least an hour ago. */
export function recordVisit(): boolean {
  const last = read(KEY_LAST_SEEN);
  write(KEY_LAST_SEEN, Date.now());
  return last > 0 && Date.now() - last > NEW_VISIT_AFTER;
}

export type Phone = "android" | "ios" | null;

/** null where adding is impossible: computers, and browsers inside other apps. */
export function detectPhone(): Phone {
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Snapchat/i.test(ua)) return null;
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  return null;
}

export function isInstalled(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
