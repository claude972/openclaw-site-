import type { Metadata } from "next";
import { PageHero } from "@/components/sections";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et gestion des données personnelles (RGPD) du site Om².",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero
        eyebrow="Vos données"
        title="Politique de"
        accent="confidentialité"
      />
      <section className="container-om py-16 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-10 text-beton">
          <p className="text-base text-craie">
            {SITE.legalName} attache de l'importance à la protection de vos
            données personnelles, conformément au Règlement Général sur la
            Protection des Données (RGPD) et à la loi Informatique et Libertés.
          </p>

          <Block title="Données collectées">
            <p>
              Via notre formulaire de contact, nous collectons&nbsp;: nom,
              téléphone, e-mail, commune, type de projet, budget estimé et le
              contenu de votre message. Ces champs sont nécessaires pour traiter
              votre demande.
            </p>
          </Block>

          <Block title="Finalité & base légale">
            <p>
              Vos données sont utilisées uniquement pour répondre à votre
              demande, établir un devis et assurer le suivi commercial. La base
              légale est votre consentement et l'intérêt légitime à répondre à
              une sollicitation.
            </p>
          </Block>

          <Block title="Durée de conservation">
            <p>
              Les données des prospects sont conservées 3&nbsp;ans à compter du
              dernier contact. Les données contractuelles sont conservées selon
              les obligations légales et comptables en vigueur.
            </p>
          </Block>

          <Block title="Destinataires">
            <p>
              Vos données ne sont ni vendues, ni cédées. Elles sont accessibles
              uniquement à {SITE.name} et, le cas échéant, à ses sous-traitants
              techniques (hébergement, messagerie) tenus à la confidentialité.
            </p>
          </Block>

          <Block title="Cookies">
            <p>
              Le site utilise des cookies de mesure d'audience soumis à votre
              consentement via le bandeau dédié. Aucun traceur non essentiel
              n'est déposé tant que vous n'avez pas accepté. Vous pouvez modifier
              votre choix à tout moment en supprimant les cookies de votre
              navigateur.
            </p>
          </Block>

          <Block title="Vos droits">
            <p>
              Vous disposez d'un droit d'accès, de rectification, d'effacement,
              de limitation, d'opposition et de portabilité de vos données. Pour
              les exercer, écrivez-nous à{" "}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="text-craie link-underline"
              >
                {SITE.contact.email}
              </a>
              . Vous pouvez également introduire une réclamation auprès de la
              CNIL (
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-craie link-underline"
              >
                cnil.fr
              </a>
              ).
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
