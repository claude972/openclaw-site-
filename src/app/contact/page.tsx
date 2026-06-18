import type { Metadata } from "next";
import { PageHero } from "@/components/sections";
import { ContactForm } from "@/components/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Demandez votre devis gratuit",
  description:
    "Contactez Om² pour votre projet de rénovation ou d'agencement en Martinique. Étude et devis gratuits, réponse sous 48 h.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de"
        accent="votre projet"
        intro="Décrivez-nous votre lieu et vos envies. On revient vers vous sous 48 h ouvrées avec les prochaines étapes."
      />

      <section className="container-om py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Coordonnées */}
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="mono text-[11px] uppercase tracking-[0.2em] text-rouge">
                Coordonnées
              </h2>
              <div className="mt-6 flex flex-col gap-6">
                <ContactRow label="Téléphone">
                  <a
                    href={SITE.contact.phoneHref}
                    className="text-craie link-underline"
                  >
                    {SITE.contact.phoneDisplay}
                  </a>
                </ContactRow>
                <ContactRow label="E-mail">
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="text-craie link-underline"
                  >
                    {SITE.contact.email}
                  </a>
                </ContactRow>
                <ContactRow label="Adresse">
                  <span className="text-craie">{SITE.contact.address}</span>
                </ContactRow>
                <ContactRow label="Horaires">
                  <span className="text-craie">{SITE.contact.hours}</span>
                </ContactRow>
              </div>
            </div>

            <div className="border-t border-ligne pt-8">
              <h2 className="mono text-[11px] uppercase tracking-[0.2em] text-rouge">
                Zones d'intervention
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {SITE.contact.zones.map((z) => (
                  <li
                    key={z}
                    className="rounded-sm border border-ligne px-3 py-1.5 text-sm text-craie"
                  >
                    {z}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-ligne bg-anthracite p-6">
              <p className="text-sm text-beton">
                <span className="text-craie">Devis gratuit & sans engagement.</span>{" "}
                Nous étudions chaque demande et vous proposons une visite
                technique si nécessaire.
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="mono text-[10px] uppercase tracking-[0.2em] text-beton-2">
        {label}
      </span>
      <span className="text-lg">{children}</span>
    </div>
  );
}
