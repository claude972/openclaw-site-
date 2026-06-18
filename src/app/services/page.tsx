import type { Metadata } from "next";
import { PageHero, CtaBand, SectionHeader } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { ClimatePoints, AidesList } from "@/components/blocks";
import { SERVICES, CLIMATE, AIDES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Rénovation, agencement & finitions",
  description:
    "Rénovation complète, agencement sur-mesure, cuisine & salle de bain, électricité & domotique, sols & finitions, suivi de chantier. Om² coordonne tout votre projet en Martinique.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos métiers"
        title="Des services"
        accent="de bout en bout"
        intro="Une entreprise générale qui réunit toutes les compétences du second œuvre. Vous avez un interlocuteur unique, nous gérons le reste."
      />

      {/* Fiches services détaillées */}
      <section className="container-om py-16 md:py-24">
        <div className="border-t border-ligne">
          {SERVICES.map((s) => (
            <Reveal
              as="article"
              key={s.num}
              className="grid gap-8 border-b border-ligne py-12 md:grid-cols-12 md:gap-12 md:py-16"
            >
              <div className="md:col-span-4">
                <span className="mono text-sm text-rouge">{s.num}</span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-craie md:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-3 text-beton">{s.excerpt}</p>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-beton md:text-lg">{s.longText}</p>
                <ul className="mt-7 grid gap-2.5 border-t border-ligne pt-6 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-start gap-2.5 text-sm text-craie"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] h-1 w-1 shrink-0 bg-rouge"
                      />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Climat tropical */}
      <section className="border-t border-ligne bg-noir-pur">
        <div className="container-om py-20 md:py-28">
          <SectionHeader
            eyebrow="Rénover en Martinique"
            title="Ce que le climat"
            accent="impose"
            intro="Humidité, sel, termites, cyclones : sous les tropiques, les bons choix techniques ne sont pas négociables. C'est ce qui sépare une rénovation qui dure d'une rénovation qui cloque."
          />
          <div className="mt-14">
            <ClimatePoints items={CLIMATE} />
          </div>
        </div>
      </section>

      {/* Aides au financement */}
      <section className="container-om py-20 md:py-28">
        <SectionHeader
          eyebrow="Financement"
          title="Les aides"
          accent="mobilisables"
          intro="En Martinique, plusieurs dispositifs allègent le coût de vos travaux. Nous identifions ceux auxquels vous avez droit avant même de chiffrer."
        />
        <div className="mt-14">
          <AidesList items={AIDES} />
        </div>
        <p className="mono mt-8 text-xs text-beton-2">
          Montants et conditions donnés à titre indicatif (sources officielles
          liées) — à vérifier selon votre situation au moment des travaux.
        </p>
      </section>

      <CtaBand
        title="Dites-nous ce que vous imaginez"
        text="On évalue la faisabilité et on vous remet un devis détaillé, gratuitement."
      />
    </>
  );
}
