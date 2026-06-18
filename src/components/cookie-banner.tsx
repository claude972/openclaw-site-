"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "om2-consent";

/**
 * Bandeau cookies conforme (FR/DOM) : consentement réel,
 * aucun traceur posé avant choix explicite. Stocke le choix en localStorage.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch {
      /* localStorage indisponible : on n'affiche rien */
    }
  }, []);

  function decide(value: "accept" | "refuse") {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setOpen(false);
    // Branche ici l'activation de tes traceurs si value === "accept".
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Gestion des cookies"
      className="fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-3xl rounded-lg border border-ligne bg-anthracite/95 p-5 shadow-2xl backdrop-blur md:inset-x-auto md:left-6 md:bottom-6 md:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-beton">
          Nous utilisons des cookies pour mesurer l'audience et améliorer votre
          navigation. Vous pouvez accepter ou refuser. En savoir plus dans notre{" "}
          <Link
            href="/confidentialite"
            className="text-craie link-underline"
          >
            politique de confidentialité
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => decide("refuse")}
            className="rounded-sm border border-ligne px-4 py-2 text-sm text-craie transition-colors hover:border-beton-2 hover:bg-noir"
          >
            Refuser
          </button>
          <button
            onClick={() => decide("accept")}
            className="rounded-sm bg-rouge px-4 py-2 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
