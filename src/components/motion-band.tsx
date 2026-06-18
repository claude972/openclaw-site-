import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";

/**
 * Section « savoir-faire / réalisation » avec média en mouvement.
 * Si `videoSrc` est défini, on lit une vidéo (clip Higgsfield) ;
 * sinon, on anime lentement l'image (stand-in). Contenu pilotable par props.
 */
export function MotionBand({
  videoSrc,
  poster = "/sections/matiere-fluted.jpg",
  alt = "Détail de matière en mouvement",
  eyebrow = "Savoir-faire",
  title = "La matière",
  accent = "prend vie",
  text = "Cannelures, reliefs et jeux de lumière : nos finitions se révèlent au mouvement. Un aperçu de la texture et du soin qui habillent chacune de nos réalisations.",
  tag = "Matière en mouvement",
}: {
  videoSrc?: string;
  poster?: string;
  alt?: string;
  eyebrow?: string;
  title?: string;
  accent?: string;
  text?: string;
  tag?: string;
}) {
  return (
    <section className="border-t border-ligne bg-noir-pur">
      <div className="container-om grid gap-12 py-24 md:grid-cols-2 md:items-center md:gap-16 md:py-32">
        <div>
          <Reveal as="span" className="eyebrow">
            {eyebrow}
          </Reveal>
          <Reveal as="h2" delay={60} className="fluid-h2 mt-6 font-bold text-craie">
            {title} <span className="text-rouge">{accent}</span>
          </Reveal>
          <Reveal as="p" delay={120} className="mt-6 max-w-md text-base text-beton md:text-lg">
            {text}
          </Reveal>
          <Reveal delay={180} className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-rouge px-7 py-3.5 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
            >
              Demander un devis <span aria-hidden>→</span>
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center rounded-sm border border-ligne-claire px-7 py-3.5 text-sm text-craie transition-colors hover:border-craie"
            >
              Nos réalisations
            </Link>
          </Reveal>
        </div>

        <Reveal className="relative mx-auto w-full max-w-sm overflow-hidden border border-ligne md:ml-auto">
          <div className="relative aspect-[9/16] bg-anthracite">
            {videoSrc ? (
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={poster}
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={poster}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="animate-kenburns-loop object-cover"
              />
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-noir/20"
            />
            <span className="absolute bottom-4 left-4 mono text-[10px] uppercase tracking-[0.2em] text-craie">
              {tag}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
