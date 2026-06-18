import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Réalisations — Rénovations & agencements en Martinique",
  description:
    "Découvrez une sélection de chantiers Om² : rénovations totales, suites parentales, lofts et agencements sur-mesure en Martinique.",
  alternates: { canonical: "/realisations" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Le savoir-faire,"
        accent="en images"
        intro="Une sélection de projets qui racontent notre exigence : volumes repensés, matières nobles et finitions précises."
      />

      <section className="container-om py-20 md:py-28">
        <div className="flex flex-col gap-px bg-ligne">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title}>
              <article
                className={`group grid items-stretch gap-px bg-ligne md:grid-cols-2 ${
                  i % 2 === 1 ? "md:[&>figure]:order-2" : ""
                }`}
              >
                <figure className="relative aspect-[4/3] overflow-hidden bg-anthracite md:aspect-auto md:min-h-[420px]">
                  <Image
                    src={p.src}
                    alt={`${p.title} — ${p.category}, ${p.place}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </figure>
                <div className="flex flex-col justify-center bg-noir p-8 md:p-14">
                  <span className="mono text-[11px] uppercase tracking-[0.2em] text-rouge">
                    {p.category}
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold text-craie md:text-4xl">
                    {p.title}
                  </h2>
                  <p className="mt-5 max-w-md text-base text-beton">
                    {p.description}
                  </p>
                  <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-ligne pt-6">
                    {[
                      ["Lieu", p.place],
                      ["Année", p.year],
                      ["Surface", p.surface],
                      ["Durée", p.duree],
                      ["Budget", p.budget],
                      ["Matériaux", p.materiaux],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="mono text-[10px] uppercase tracking-[0.2em] text-beton-2">
                          {k}
                        </dt>
                        <dd className="mt-1 font-display text-lg text-craie">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mono mt-12 text-center text-xs text-beton-2">
          Visuels d'illustration — remplaçables par vos photos de chantier réelles.
        </p>
      </section>

      <CtaBand
        title="Votre projet sera le prochain"
        text="Racontez-nous votre lieu et vos envies, on s'occupe de la suite."
      />
    </>
  );
}
