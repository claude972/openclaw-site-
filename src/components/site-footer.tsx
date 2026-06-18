import Link from "next/link";
import { Logo } from "./logo";
import { NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ligne bg-noir-pur">
      <div className="container-om pt-16 pb-28 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marque */}
          <div>
            <Logo className="text-[34px]" withTagline />
            <p className="mt-6 max-w-xs text-sm text-beton">
              Entreprise de rénovation et d'agencement sur-mesure en{" "}
              {SITE.region}. De l'étude aux finitions, un seul interlocuteur.
            </p>
            <p className="mono mt-6 text-[11px] uppercase tracking-[0.2em] text-beton-2">
              Zones&nbsp;: {SITE.contact.zones.join(" · ")}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Pied de page" className="flex flex-col gap-3">
            <p className="mono mb-2 text-[11px] uppercase tracking-[0.2em] text-rouge">
              Navigation
            </p>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-craie transition-colors hover:text-rouge"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="mono mb-2 text-[11px] uppercase tracking-[0.2em] text-rouge">
              Contact
            </p>
            <a
              href={SITE.contact.phoneHref}
              className="w-fit text-sm text-craie transition-colors hover:text-rouge"
            >
              {SITE.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.contact.email}`}
              className="w-fit text-sm text-craie transition-colors hover:text-rouge"
            >
              {SITE.contact.email}
            </a>
            <p className="text-sm text-beton">{SITE.contact.address}</p>
            <p className="mono mt-2 text-[11px] uppercase tracking-[0.15em] text-beton-2">
              {SITE.contact.hours}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ligne pt-7 text-[12px] text-beton-2 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-craie">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-craie">
              Confidentialité
            </Link>
            <a href="#top" className="hover:text-craie">
              Haut de page ↑
            </a>
          </div>
        </div>
      </div>
      {/* Liseré marque */}
      <div
        aria-hidden
        className="h-[5px] w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--color-noir) 0 62%, var(--color-rouge) 62% 100%)",
        }}
      />
    </footer>
  );
}
