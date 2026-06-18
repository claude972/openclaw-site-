"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

/**
 * Barre d'action collante (mobile) — levier de conversion principal.
 * Apparaît après le hero. Deux actions : appeler + demander un devis.
 * Masquée sur la page contact (le formulaire y est déjà l'action).
 */
export function StickyCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/contact") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ligne bg-noir/95 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={SITE.contact.phoneHref}
          className="flex items-center justify-center gap-2 rounded-sm border border-ligne-claire py-3 text-sm font-medium text-craie"
        >
          <PhoneGlyph />
          Appeler
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 rounded-sm bg-rouge py-3 text-sm font-medium text-blanc"
        >
          Devis gratuit
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function PhoneGlyph() {
  return (
    <svg
      aria-hidden
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
