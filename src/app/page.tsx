import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { TrustBar } from "@/components/trust-bar";
import { Reveal } from "@/components/reveal";
import { SectionHeader, CtaBand } from "@/components/sections";
import { ServiceCard, ProjectCard } from "@/components/cards";
import {
  Differentiators,
  MaterialsGrid,
  Testimonials,
} from "@/components/blocks";
import { Faq } from "@/components/faq";
import { VideoSlider } from "@/components/video-slider";
import {
  SERVICES,
  PROCESS,
  PROJECTS,
  STATS,
  SITE,
  DIFFERENTIATORS,
  MATERIALS,
  TESTIMONIALS,
  FAQ_ITEMS,
  ZONES_COMMUNES,
} from "@/lib/site";

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSlider />
      <TrustBar />

      {/* Manifeste / positionnement */}
      <section className="container-om py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal as="span" className="eyebrow">
              Atelier Om² · {SITE.region}
            </Reveal>
            <Reveal
              as="h2"
              delay={60}
              className="fluid-h2 mt-6 font-bold text-craie"
            >
              Nous rénovons des lieux,{" "}
              <span className="text-rouge">pas seulement des murs.</span>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal as="p" className="text-lg text-beton md:text-xl">
              Om² est une entreprise générale de{" "}
              <span className="text-craie">rénovation et d'agencement</span>{" "}
              sur-mesure. Nous prenons en charge votre projet dans son entièreté
              — étude, conception, coordination des corps de métier et finitions
              — pour livrer un espace qui vous ressemble, dans les délais et sans
              mauvaise surprise.
            </Reveal>
            <Reveal
              as="div"
              delay={120}
              className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-ligne pt-8"
            >
              {[
                "Un seul interlocuteur",
                "Devis transparent",
                "Garantie décennale",
                "Artisans qualifiés",
              ].map((p) => (
                <span
                  key={p}
                  className="flex items-center gap-2 text-sm text-craie"
                >
                  <span aria-hidden className="h-1.5 w-1.5 bg-rouge" />
                  {p}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-ligne bg-noir-pur">
        <div className="container-om py-24 md:py-32">
          <SectionHeader
            eyebrow="Nos métiers"
            title="Tout ce qu'il faut pour"
            accent="transformer votre espace"
            intro="Six expertises complémentaires, réunies sous un même toit pour piloter votre chantier de A à Z."
          />
          <div className="mt-14 grid gap-px bg-ligne sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.num} delay={(i % 3) * 80}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm text-craie link-underline"
            >
              Détail de nos services <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Pourquoi Om² */}
      <section className="container-om py-24 md:py-32">
        <SectionHeader
          eyebrow="Pourquoi Om²"
          title="La différence se voit"
          accent="dans le résultat"
          intro="Ce qui change quand votre rénovation est confiée à une entreprise générale exigeante."
        />
        <div className="mt-14">
          <Differentiators items={DIFFERENTIATORS} />
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="border-y border-ligne bg-anthracite grain">
        <div className="container-om grid grid-cols-2 gap-y-12 py-16 md:grid-cols-4 md:py-20">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="flex flex-col items-center text-center"
            >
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

      {/* Méthode */}
      <section className="container-om py-24 md:py-32">
        <SectionHeader
          eyebrow="Notre méthode"
          title="Six étapes,"
          accent="zéro improvisation"
          intro="Un cadre clair du premier contact à la remise des clés."
        />
        <ol className="mt-14 grid gap-px bg-ligne sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step, i) => (
            <Reveal
              as="li"
              key={step.num}
              delay={(i % 3) * 80}
              className="flex flex-col bg-noir p-8"
            >
              <span className="font-display text-4xl font-bold text-ligne-claire">
                {step.num}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-craie">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-beton">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Matériaux & finitions */}
      <section className="border-t border-ligne bg-noir-pur">
        <div className="container-om py-24 md:py-32">
          <SectionHeader
            eyebrow="Matériaux & finitions"
            title="La matière fait"
            accent="la différence"
            intro="Notre nouvelle gamme de matières décoratives — panneaux effet marbre, mosaïques, profilés laiton et mises en lumière LED — sélectionnées pour leur allure autant que pour leur tenue sous le climat tropical."
          />
          <Reveal className="mt-14 overflow-hidden border border-ligne">
            <div className="relative aspect-[21/9] w-full">
              <Image
                src="/sections/materiaux.jpg"
                alt="Échantillons de matériaux premium : chêne, pierre, microciment, laiton et terrazzo"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="mt-px">
            <MaterialsGrid items={MATERIALS} />
          </div>
        </div>
      </section>

      {/* Réalisations en mouvement — slider vidéo */}
      <VideoSlider
        items={[
          {
            src: "/video/realisation-escalier.mp4",
            poster: "/sections/escalier-led-poster.jpg",
            label: "Escalier LED",
            sublabel: "Éclairage & agencement",
          },
          {
            src: "/video/realisation-cannelure.mp4",
            poster: "/sections/realisation-cannelure-poster.jpg",
            label: "Mur cannelé & banc suspendu",
            sublabel: "Microciment & cove LED",
          },
        ]}
      />

      {/* Réalisations */}
      <section className="container-om py-24 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Réalisations"
            title="Notre travail,"
            accent="en lumière"
          />
          <Reveal>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 text-sm text-craie link-underline"
            >
              Toutes les réalisations <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <ProjectCard project={p} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section className="border-t border-ligne bg-noir-pur">
        <div className="container-om py-24 md:py-32">
          <SectionHeader
            eyebrow="Ils nous ont fait confiance"
            title="La parole"
            accent="à nos clients"
          />
          <div className="mt-14">
            <Testimonials items={TESTIMONIALS} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-om py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Questions fréquentes"
              title="Tout ce que vous"
              accent="vous demandez"
              intro="Et si la réponse n'y est pas, on en discute de vive voix."
            />
            <Reveal className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-rouge px-6 py-3 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
              >
                Poser ma question <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Zones d'intervention */}
      <section className="border-y border-ligne bg-anthracite grain">
        <div className="container-om py-16 md:py-20">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="eyebrow">Zones d'intervention</span>
              <h2 className="fluid-h2 mt-5 font-bold text-craie">
                Partout en <span className="text-rouge">Martinique</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-beton">
              Basés au Vauclin, nous nous déplaçons sur toute l'île pour la
              visite et le chantier.
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {ZONES_COMMUNES.map((z) => (
              <li
                key={z}
                className="rounded-sm border border-ligne bg-noir px-3.5 py-2 text-sm text-craie transition-colors hover:border-rouge"
              >
                {z}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
