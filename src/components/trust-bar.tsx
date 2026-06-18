/**
 * TrustBar — Bandeau de réassurance post-hero.
 * Affiche les signaux de confiance immédiats pour rassurer
 * et pousser à l'action (téléphone / devis).
 */
import Link from "next/link";
import { SITE } from "@/lib/site";

export function TrustBar() {
  const trusts = [
    { label: "Garantie décennale", sub: "10 ans" },
    { label: "200+ chantiers", sub: "Martinique" },
    { label: "Devis transparent", sub: "Sous 48h" },
    { label: "Artisans qualifiés", sub: "Un seul contact" },
  ];

  return (
    <div className="border-y border-ligne bg-anthracite">
      <div className="container-om flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        {/* Signaux de confiance */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:gap-x-10">
          {trusts.map((t) => (
            <div key={t.label} className="flex items-center gap-2.5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-rouge" aria-hidden />
              <span className="text-sm text-craie">
                <strong>{t.label}</strong>
                <span className="ml-1 text-beton">{t.sub}</span>
              </span>
            </div>
          ))}
        </div>

        {/* CTA direct */}
        <div className="flex items-center gap-3">
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-ligne-claire px-5 py-2.5 text-sm font-medium text-craie transition-colors hover:border-craie"
          >
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {SITE.contact.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-rouge px-5 py-2.5 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
          >
            Devis gratuit <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
