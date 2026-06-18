import Link from "next/link";
import { Reveal } from "./reveal";
import { SectionHeader } from "./sections";

export type ShowcaseItem = {
  src: string;
  poster: string;
  label: string;
  sublabel?: string;
};

/**
 * Galerie de réalisations en mouvement (clips verticaux Higgsfield).
 * Chaque tuile lit une vidéo en boucle, muette, avec poster instantané.
 */
export function VideoShowcase({ items }: { items: ShowcaseItem[] }) {
  return (
    <section className="border-t border-ligne bg-noir-pur">
      <div className="container-om py-24 md:py-32">
        <SectionHeader
          eyebrow="Savoir-faire"
          title="Nos réalisations,"
          accent="en mouvement"
          intro="Matières, reliefs et mises en lumière : un aperçu filmé du soin que nous mettons dans chaque finition."
        />

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              key={it.src}
              delay={(i % 2) * 90}
              className="group relative overflow-hidden border border-ligne"
            >
              <div className="relative aspect-[9/16] bg-anthracite">
                <video
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={it.poster}
                >
                  <source src={it.src} type="video/mp4" />
                </video>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/85 via-transparent to-noir/10"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  {it.sublabel && (
                    <span className="mono text-[10px] uppercase tracking-[0.2em] text-rouge">
                      {it.sublabel}
                    </span>
                  )}
                  <h3 className="mt-1 font-display text-lg font-semibold text-craie">
                    {it.label}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-rouge px-7 py-3.5 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
          >
            Demander un devis <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
