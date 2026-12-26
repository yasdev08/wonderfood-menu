"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Share, SquarePlus, X } from "lucide-react";
import {
  ADDED_DAYS,
  CLOSED_DAYS,
  detectPhone,
  isInstalled,
  isSnoozed,
  onOrderSent,
  recordVisit,
  snooze,
  type Phone,
} from "@/lib/install";

const DELAY_AFTER_ORDER = 1200;
const DELAY_RETURNING = 8000;

interface InstallBarProps {
  /** Hide while the customer is ordering: the order always comes first. */
  busy: boolean;
}

/** Suggests adding the menu to the phone, after an order or on a later visit. */
export function InstallBar({ busy }: InstallBarProps) {
  const [phone, setPhone] = useState<Phone>(null);
  const [canPrompt, setCanPrompt] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    if (isInstalled()) return;
    const returning = recordVisit();
    if (isSnoozed()) return;

    setPhone(detectPhone());
    setCanPrompt(Boolean(window.__wfInstall));

    let timer: ReturnType<typeof setTimeout> | undefined;
    let waitForReturn: (() => void) | undefined;
    const showAfter = (delay: number) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // WhatsApp is in front: wait until the customer is back on the menu.
        if (document.hidden) {
          waitForReturn = () => {
            if (document.hidden) return;
            document.removeEventListener("visibilitychange", waitForReturn!);
            setWanted(true);
          };
          document.addEventListener("visibilitychange", waitForReturn);
        } else {
          setWanted(true);
        }
      }, delay);
    };

    if (returning) showAfter(DELAY_RETURNING);
    const offOrder = onOrderSent(() => {
      if (!isSnoozed()) showAfter(DELAY_AFTER_ORDER);
    });
    const onInstallable = () => setCanPrompt(true);
    const onInstalled = () => {
      snooze(ADDED_DAYS);
      setWanted(false);
    };
    window.addEventListener("wf:installable", onInstallable);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      clearTimeout(timer);
      if (waitForReturn) document.removeEventListener("visibilitychange", waitForReturn);
      offOrder();
      window.removeEventListener("wf:installable", onInstallable);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const close = useCallback(() => {
    snooze(CLOSED_DAYS);
    setWanted(false);
  }, []);

  const add = useCallback(async () => {
    if (phone === "ios") {
      setShowSteps(true);
      return;
    }
    const event = window.__wfInstall;
    if (!event) return;
    window.__wfInstall = undefined; // Chrome allows one use per event
    setCanPrompt(false);
    setWanted(false);
    try {
      await event.prompt();
      const { outcome } = await event.userChoice;
      snooze(outcome === "accepted" ? ADDED_DAYS : CLOSED_DAYS);
    } catch {
      snooze(CLOSED_DAYS);
    }
  }, [phone]);

  const possible = phone === "ios" || (phone === "android" && canPrompt);

  return (
    <AnimatePresence>
      {wanted && possible && !busy && (
        <motion.section
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
          aria-label="Garder le menu sur votre téléphone"
          className="fixed inset-x-3 z-30 mx-auto max-w-md rounded-2xl border border-black/5 bg-white p-3 text-neutral-900 shadow-2xl"
          style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-192.png" alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl" />
            <p className="min-w-0 flex-1 text-[15px] font-bold leading-snug">
              Gardez le menu sur votre téléphone
            </p>
            {!showSteps && (
              <button
                type="button"
                onClick={add}
                className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#C9060F] px-4 text-sm font-bold text-white transition-transform active:scale-95"
              >
                Ajouter
              </button>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="-mr-1 flex h-11 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-500"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {showSteps && (
            <div className="mt-3 border-t border-neutral-200 pt-3 text-sm" role="status">
              <ol className="space-y-2.5">
                <li className="flex items-center gap-3">
                  <Share className="h-5 w-5 shrink-0 text-[#C9060F]" aria-hidden="true" />
                  <span>
                    Touchez <strong>Partager</strong> dans votre navigateur
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <SquarePlus className="h-5 w-5 shrink-0 text-[#C9060F]" aria-hidden="true" />
                  <span>
                    Choisissez <strong>Sur l&apos;écran d&apos;accueil</strong>, puis <strong>Ajouter</strong>
                  </span>
                </li>
              </ol>
              <p className="mt-3 text-xs text-neutral-600">
                Pas de bouton Partager&nbsp;? Touchez d&apos;abord les trois points (···).
              </p>
            </div>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
