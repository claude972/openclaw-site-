"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

export type VideoSlide = {
  src: string;
  poster: string;
  label: string;
  sublabel?: string;
};

/**
 * Slider de réalisations en mouvement : une vidéo verticale à la fois,
 * crossfade, auto-avance (pause au survol), flèches + points, clavier, swipe.
 */
export function VideoSlider({ items }: { items: VideoSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(false);
  const touchX = useRef<number | null>(null);

  const count = items.length;
  const go = useCallback((n: number) => setIndex((n + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Auto-avance
  useEffect(() => {
    if (paused || reduce.current) return;
    const id = setTimeout(next, 7000);
    return () => clearTimeout(id);
  }, [index, paused, next]);

  const active = items[index];

  return (
    <section className="border-t border-ligne bg-noir-pur">
      <div className="container-om py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          {/* Texte + contrôles */}
          <div>
            <span className="eyebrow">Savoir-faire</span>
            <h2 className="fluid-h2 mt-6 font-bold text-craie">
              Nos réalisations,{" "}
              <span className="text-rouge">en mouvement</span>
            </h2>
            <p className="mt-6 max-w-md text-base text-beton md:text-lg">
              Matières, reliefs et mises en lumière : un aperçu filmé du soin que
              nous mettons dans chaque finition.
            </p>

            <div key={index} className="mt-8 animate-fadein">
              {active.sublabel && (
                <span className="mono text-[11px] uppercase tracking-[0.2em] text-rouge">
                  {active.sublabel}
                </span>
              )}
              <p className="mt-1.5 font-display text-2xl font-semibold text-craie">
                {active.label}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <div className="flex gap-2" role="tablist" aria-label="Réalisations">
                {items.map((s, i) => (
                  <button
                    key={s.src}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Voir : ${s.label}`}
                    onClick={() => go(i)}
                    className={`h-[3px] w-10 rounded-full transition-colors ${
                      i === index ? "bg-rouge" : "bg-craie/25 hover:bg-craie/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  aria-label="Réalisation précédente"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ligne-claire text-craie transition-colors hover:border-craie hover:bg-noir/40"
                >
                  <span aria-hidden>←</span>
                </button>
                <button
                  onClick={next}
                  aria-label="Réalisation suivante"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ligne-claire text-craie transition-colors hover:border-craie hover:bg-noir/40"
                >
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-sm bg-rouge px-7 py-3.5 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
            >
              Demander un devis <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Vidéos (crossfade) */}
          <div
            className="relative mx-auto w-full max-w-sm overflow-hidden border border-ligne md:ml-auto"
            tabIndex={0}
            aria-roledescription="carrousel"
            aria-label="Réalisations en vidéo"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") next();
              if (e.key === "ArrowLeft") prev();
            }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
              touchX.current = null;
            }}
          >
            <div className="relative aspect-[9/16] bg-anthracite">
              {items.map((s, i) => (
                <video
                  key={s.src}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                    i === index ? "opacity-100" : "opacity-0"
                  }`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={s.poster}
                >
                  <source src={s.src} type="video/mp4" />
                </video>
              ))}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 right-4 mono text-[10px] tracking-[0.15em] text-craie/80">
                {index + 1} / {count}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
