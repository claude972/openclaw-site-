import type { Metadata } from "next";
import { PageHero } from "@/components/sections";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Om² — Rénovation & Agencement.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Mentions" accent="légales" />
      <section className="container-om py-16 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-10 text-beton">
          <Block title="Éditeur du site">
            <p>
              <span className="text-craie">{SITE.legalName}</span>
              <br />
              {SITE.legal.forme} au capital de {SITE.legal.capital}
              <br />
              SIRET&nbsp;: {SITE.legal.siret} — RCS {SITE.legal.rcs}
              <br />
              Code APE&nbsp;: {SITE.legal.ape} — TVA intracom.&nbsp;: {SITE.legal.tva}
              <br />
              Siège&nbsp;: {SITE.contact.address}
              <br />
              Téléphone&nbsp;: {SITE.contact.phoneDisplay} — E-mail&nbsp;:{" "}
              {SITE.contact.email}
              <br />
              Directeur de la publication&nbsp;: {SITE.legal.directeur}
            </p>
            <p className="mono text-xs text-beton-2">
              ⚠️ Informations à compléter avant mise en ligne.
            </p>
          </Block>

          <Block title="Hébergement">
            <p>
              Site hébergé par&nbsp;: <span className="text-craie">Vercel Inc.</span>,
              340 S Lemon Ave #4133, Walnut, CA 91789, USA —{" "}
              <a
                href="https://vercel.com"
                className="text-craie link-underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                vercel.com
              </a>
              . <span className="mono text-xs text-beton-2">(à adapter si autre hébergeur)</span>
            </p>
          </Block>

          <Block title="Assurance">
            <p>{SITE.legal.assurance}.</p>
            <p>
              Couverture géographique&nbsp;: {SITE.contact.zones.join(", ")}.
            </p>
          </Block>

          <Block title="Propriété intellectuelle">
            <p>
              L'ensemble des contenus de ce site (textes, logo, visuels,
              structure) est la propriété de {SITE.name} ou de ses partenaires.
              Toute reproduction sans autorisation préalable est interdite.
            </p>
          </Block>

          <Block title="Responsabilité">
            <p>
              {SITE.name} s'efforce d'assurer l'exactitude des informations
              publiées mais ne saurait être tenue responsable des omissions, des
              inexactitudes ou d'une indisponibilité du service.
            </p>
          </Block>

          <Block title="Données personnelles">
            <p>
              Le traitement de vos données est détaillé dans notre{" "}
              <a href="/confidentialite" className="text-craie link-underline">
                politique de confidentialité
              </a>
              .
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-ligne pt-8">
      <h2 className="font-display text-xl font-semibold text-craie">{title}</h2>
      <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed md:text-base">
        {children}
      </div>
    </div>
  );
}
