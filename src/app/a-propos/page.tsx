import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand, SectionHeader } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { CertBand } from "@/components/blocks";
import { STATS, SITE, CERTIFICATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos — L'atelier Om²",
  description:
    "Om², entreprise de rénovation et d'agencement en Martinique : notre approche, nos engagements et notre exigence du détail bien fait.",
  alternates: { canonical: "/a-propos" },
};

const VALEURS = [
  {
    title: "Le détail, d'abord",
    text: "La qualité se joue sur les jonctions, les niveaux, les alignements. C'est ce qui sépare un chantier fini d'un chantier bien fini.",
  },
  {
    title: "La parole tenue",
    text: "Un devis clair, un planning respecté, des délais annoncés et tenus. Pas de surprise en cours de route.",
  },
  {
    title: "Le sur-mesure",
    text: "Votre lieu est unique. Nos solutions le sont aussi : rien d'imposé, tout est pensé pour votre usage et votre budget.",
  },
  {
    title: "Le local",
    text: "Ancrés en Martinique, nous connaissons le climat, les contraintes et les matériaux qui tiennent dans la durée sous nos latitudes.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow={`Atelier Om² · ${SITE.region}`}
        title="Bâtir mieux,"
        accent="finir juste"
        intro="Om² est née d'une conviction simple : une rénovation réussie, c'est un seul interlocuteur, des artisans qui maîtrisent leur geste, et une obsession pour la finition."
      />

      {/* Récit */}
      <section className="container-om py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal as="h2" className="fluid-h2 font-bold text-craie">
              Une entreprise générale,{" "}
              <span className="text-rouge">à taille humaine</span>
            </Reveal>
            <Reveal as="div" delay={80} className="mt-8 flex flex-col gap-5 text-base text-beton md:text-lg">
              <p>
                Nous intervenons sur la rénovation intérieure et l'agencement
                sur-mesure : appartements, villas, espaces professionnels. De la
                dépose à la dernière couche de peinture, nous coordonnons chaque
                corps de métier pour vous éviter la complexité de devoir
                jongler entre dix intervenants.
              </p>
              <p>
                Notre héritage technique — électricité, courant faible et
                domotique — nous permet d'intégrer dès la conception les
                contraintes que d'autres découvrent trop tard. Résultat : des
                chantiers fluides et des finitions à la hauteur.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal className="relative aspect-[4/5] overflow-hidden border border-ligne">
              <Image
                src="/hero/slide-4.jpg"
                alt="Détail du savoir-faire Om² : finition d'un agencement bois sur mesure"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="border-y border-ligne bg-anthracite grain">
        <div className="container-om grid grid-cols-2 gap-y-12 py-16 md:grid-cols-4 md:py-20">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="flex flex-col items-center text-center">
              <span className="font-display text-5xl font-bold text-craie md:text-6xl">
                {s.value}
                <span className="text-rouge">{s.suffix}</span>
              </span>
              <span className="mono mt-3 text-[11px] uppercase tracking-[0.18em] text-beton">
                {s.label}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Valeurs */}
      <section className="container-om py-20 md:py-28">
        <Reveal as="span" className="eyebrow">
          Nos engagements
        </Reveal>
        <Reveal as="h2" delay={60} className="fluid-h2 mt-6 max-w-3xl font-bold text-craie">
          Ce sur quoi vous pouvez{" "}
          <span className="text-rouge">compter</span>
        </Reveal>
        <div className="mt-14 grid gap-px bg-ligne sm:grid-cols-2">
          {VALEURS.map((v, i) => (
            <Reveal
              key={v.title}
              delay={(i % 2) * 80}
              className="flex flex-col bg-noir p-8 md:p-10"
            >
              <span className="mono text-sm text-rouge">
                0{i + 1}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-craie">
                {v.title}
              </h3>
              <p className="mt-3 text-base text-beton">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications & garanties */}
      <section className="border-t border-ligne bg-noir-pur">
        <div className="container-om py-20 md:py-28">
          <SectionHeader
            eyebrow="Garanties & certifications"
            title="Des engagements"
            accent="qui vous protègent"
            intro="La rénovation se choisit aussi sur les garanties. Voici le cadre qui sécurise votre projet — du premier jour de chantier à dix ans après."
          />
          <div className="mt-14">
            <CertBand items={CERTIFICATIONS} />
          </div>
          <p className="mono mt-8 text-xs text-beton-2">
            Mentions « à confirmer » : à documenter avec les attestations réelles
            d'Om² avant mise en ligne.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
