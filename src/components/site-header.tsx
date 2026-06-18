"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { NAV, SITE } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Ferme le menu au changement de page
  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled || !isHome || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-ligne bg-noir/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-om flex h-[68px] items-center justify-between md:h-[80px]">
        <Logo className="text-[26px] md:text-[30px]" />

        {/* Navigation desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-9 lg:flex"
        >
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`mono text-[12px] uppercase tracking-[0.18em] transition-colors link-underline ${
                  active ? "text-rouge" : "text-craie hover:text-blanc"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={SITE.contact.phoneHref}
            className="hidden items-center gap-2 text-sm font-medium text-craie transition-colors hover:text-rouge md:inline-flex"
            aria-label={`Appeler le ${SITE.contact.phoneDisplay}`}
          >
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
              className="text-rouge"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {SITE.contact.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="hidden rounded-sm bg-rouge px-5 py-2.5 text-[13px] font-medium text-blanc transition-colors hover:bg-rouge-vif sm:inline-flex"
          >
            Devis gratuit
          </Link>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-6 flex-col gap-[6px]">
              <span
                className={`h-[2px] w-full bg-craie transition-transform duration-300 ${
                  menuOpen ? "translate-y-[8px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-craie transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-craie transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[8px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-noir transition-all duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Navigation mobile"
          className="container-om flex flex-1 flex-col justify-center gap-1 pt-20"
        >
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-baseline gap-4 border-b border-ligne py-5 font-display text-3xl font-semibold text-craie transition-colors hover:text-rouge"
            >
              <span className="mono text-xs text-beton-2">
                0{i + 1}
              </span>
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-2">
            <a
              href={SITE.contact.phoneHref}
              className="mono text-sm text-craie"
            >
              {SITE.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.contact.email}`}
              className="mono text-sm text-beton"
            >
              {SITE.contact.email}
            </a>
            <Link
              href="/contact"
              className="mt-4 inline-flex w-fit rounded-sm bg-rouge px-6 py-3 text-sm font-medium text-blanc"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
