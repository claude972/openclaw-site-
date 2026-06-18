/**
 * HeroEditorial — Direction artistique forte pour Om²
 * Plein écran, asymétrique, typographie massive, photo signature.
 * Rien à voir avec un template slider IA.
 */
import Link from "next/link";
import { SITE } from "@/lib/site";

export function HeroEditorial() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-noir">
      {/* Image de fond — full bleed */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero/slide-1.jpg')" }}
        />
        {/* Overlay — dégradé éditorial */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.55) 45%, rgba(8,8,8,0.3) 70%, rgba(8,8,8,0.15) 100%)",
          }}
        />
        {/* Texture grain subtile */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E\")",
            backgroundSize: "256px",
          }}
        />
      </div>

      {/* Ligne verticale décorative */}
      <div
        aria-hidden
        className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-ocre/0 via-ocre/20 to-ocre/0 md:left-16 lg:block"
      />

      {/* Contenu */}
      <div className="relative z-10 flex h-full min-h-[100svh] flex-col justify-center">
        <div className="container-om py-24 md:py-0 lg:pl-24">
          {/* Label */}
          <span className="eyebrow inline-flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-ocre/60" />
            Atelier Om² · Martinique
          </span>

          {/* Titre massif — Playfair Display */}
          <h1 className="mt-8 max-w-3xl font-display text-5xl font-bold leading-[0.95] text-craie md:text-7xl lg:text-8xl">
            L&apos;espace
            <br />
            <span className="italic text-ocre">repensé,</span>
            <br />
            le détail maîtrisé.
          </h1>

          {/* Sous-titre */}
          <p className="mt-8 max-w-xl text-base leading-relaxed text-beton md:text-lg">
            Entreprise générale de rénovation et d&apos;agencement en Martinique.
            Nous concevons et réalisons des intérieurs sur-mesure — de
            l&apos;étude à la remise des clés, sans intermédiaire.
          </p>

          {/* CTAs — espacement généreux */}
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-sm bg-ocre px-8 py-4 text-sm font-semibold text-noir transition-all hover:bg-sable"
            >
              Demander un devis
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-craie transition-colors hover:text-ocre"
            >
              <svg
                aria-hidden
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {SITE.contact.phoneDisplay}
            </a>
          </div>

          {/* Signaux de confiance — discrets */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-ligne pt-6 text-xs text-beton">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-ocre" />
              Garantie décennale
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-ocre" />
              200+ chantiers livrés
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-ocre" />
              Devis sous 48h
            </span>
          </div>
        </div>
      </div>

      {/* Indice scroll — discret */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="mono text-[10px] uppercase tracking-[0.3em] text-beton-2">
            Défiler
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-ocre/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
