"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SLIDES, SITE } from "@/lib/site";

const DURATION = 6500; // ms par diapo

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const reduce = useRef(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const count = SLIDES.length;
  const go = useCallback((n: number) => setIndex((n + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Défilement automatique
  useEffect(() => {
    if (paused || reduce.current) return;
    const id = setTimeout(next, DURATION);
    return () => clearTimeout(id);
  }, [index, paused, next]);

  // Pause si l'onglet est en arrière-plan
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Lecture vidéo : seul le slide actif joue (les autres sont en pause)
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [index]);

  return (
    <section
      id="top"
      aria-roledescription="carrousel"
      aria-label="Réalisations Om²"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-noir"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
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
      tabIndex={0}
    >
      {/* Calques (image ou vidéo plein écran) */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.video ? (
            <video
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              className="h-full w-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
              poster={slide.src}
            >
              <source src={slide.video} type="video/mp4" />
            </video>
          ) : (
            <div
              className={`relative h-full w-full ${
                i === index ? "animate-kenburns" : ""
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      ))}

      {/* Dégradés de lisibilité */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,.72) 0%, rgba(10,10,10,.28) 32%, rgba(10,10,10,.45) 64%, rgba(10,10,10,.92) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,10,10,.7) 0%, rgba(10,10,10,.15) 45%, transparent 70%)",
        }}
      />

      {/* Contenu */}
      <div className="container-om relative z-10 flex h-full flex-col justify-end pb-24 pt-28 md:justify-center md:pb-0">
        <div key={index} className="max-w-3xl animate-fadein">
          <span className="eyebrow">
            <span className="num">
              0{index + 1} — 0{count}
            </span>
            {SLIDES[index].kicker}
          </span>

          <h1 className="fluid-display mt-6 font-bold text-craie">
            {SLIDES[index].title}
            {SLIDES[index].titleAccent && (
              <>
                {" "}
                <span className="text-rouge">{SLIDES[index].titleAccent}</span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base text-beton md:text-lg">
            {SLIDES[index].text}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-rouge px-7 py-3.5 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
            >
              Devis gratuit — 48h
              <span aria-hidden>→</span>
            </Link>
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-ligne-claire px-7 py-3.5 text-sm text-craie transition-colors hover:border-craie hover:bg-noir/40"
            >
              <PhoneIcon />
              {SITE.contact.phoneDisplay}
            </a>
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-beton">
            <span className="text-craie">✅ Garantie décennale</span>
            <span aria-hidden className="text-beton-2">·</span>
            <span>200+ chantiers livrés</span>
            <span aria-hidden className="text-beton-2">·</span>
            <span>Martinique & Caraïbe</span>
          </p>
        </div>
      </div>

      {/* Contrôles bas */}
      <div className="container-om absolute inset-x-0 bottom-7 z-20 flex items-center justify-between">
        {/* Indicateurs */}
        <div className="flex items-center gap-3" role="tablist" aria-label="Diapositives">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              role="tab"
              aria-selected={i === index}
              aria-label={`Aller à la diapositive ${i + 1} : ${slide.kicker}`}
              onClick={() => go(i)}
              className="group relative h-[3px] w-10 overflow-hidden rounded-full bg-craie/25 md:w-14"
            >
              <span
                className={`absolute inset-0 origin-left bg-rouge ${
                  i === index && !paused && !reduce.current
                    ? "animate-[om-progress_6.5s_linear]"
                    : i < index
                      ? "scale-x-100"
                      : "scale-x-0"
                }`}
                style={
                  i === index
                    ? { transform: paused ? "scaleX(1)" : undefined }
                    : undefined
                }
              />
            </button>
          ))}
        </div>

        {/* Flèches */}
        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={prev}
            aria-label="Diapositive précédente"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ligne-claire text-craie transition-colors hover:border-craie hover:bg-noir/50"
          >
            <span aria-hidden>←</span>
          </button>
          <button
            onClick={next}
            aria-label="Diapositive suivante"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ligne-claire text-craie transition-colors hover:border-craie hover:bg-noir/50"
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>

      {/* Indice de défilement */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="mono text-[10px] uppercase tracking-[0.3em] text-beton">
          Défiler
        </span>
        <span className="h-9 w-[1px] bg-gradient-to-b from-craie/60 to-transparent" />
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
