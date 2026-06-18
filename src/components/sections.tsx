import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { SITE } from "@/lib/site";

export function SectionHeader({
  eyebrow,
  title,
  accent,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: string;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start"
      }`}
    >
      <Reveal as="span" className="eyebrow">
        {eyebrow}
      </Reveal>
      <Reveal as="h2" className="fluid-h2 font-bold text-craie" delay={60}>
        {title}
        {accent && <span className="text-rouge"> {accent}</span>}
      </Reveal>
      {intro && (
        <Reveal
          as="p"
          delay={120}
          className={`max-w-2xl text-base text-beton md:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ligne bg-noir-pur grain">
      <div className="container-om pb-16 pt-32 md:pb-24 md:pt-44">
        <span className="eyebrow animate-fadein">{eyebrow}</span>
        <h1 className="fluid-display mt-6 font-bold text-craie">
          {title}
          {accent && <span className="text-rouge"> {accent}</span>}
        </h1>
        {intro && (
          <p className="mt-7 max-w-2xl text-lg text-beton md:text-xl">{intro}</p>
        )}
      </div>
      <div
        aria-hidden
        className="absolute -right-20 top-0 hidden h-full w-px bg-ligne md:block"
        style={{ right: "12%" }}
      />
    </section>
  );
}

export function CtaBand({
  title = "Un projet de rénovation ou d'agencement ?",
  text = "Parlons-en. Étude et devis gratuits, partout en Martinique.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-y border-ligne bg-anthracite grain">
      <div className="container-om py-20 md:py-28">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="fluid-h2 font-bold text-craie text-balance">
              {title}
            </h2>
            <p className="mt-4 text-base text-beton md:text-lg">{text}</p>
            <p className="mono mt-5 text-[11px] uppercase tracking-[0.18em] text-beton-2">
              Gratuit · Sans engagement · Réponse sous 48 h
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-rouge px-7 py-4 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
            >
              Demander un devis <span aria-hidden>→</span>
            </Link>
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-ligne-claire px-7 py-4 text-sm font-medium text-craie transition-colors hover:border-craie"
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
