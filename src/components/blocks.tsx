import Image from "next/image";
import { Reveal } from "./reveal";
import type { Material } from "@/lib/site";

/* ---------- Différenciateurs / Pourquoi Om² ---------- */
export function Differentiators({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <div className="grid gap-px bg-ligne sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal
          key={it.title}
          delay={(i % 3) * 70}
          className="flex flex-col bg-noir p-7 md:p-8"
        >
          <span className="mono text-sm text-rouge">0{i + 1}</span>
          <h3 className="mt-5 font-display text-xl font-semibold text-craie">
            {it.title}
          </h3>
          <p className="mt-3 text-sm text-beton">{it.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Matériaux & finitions (galerie visuelle) ---------- */
export function MaterialsGrid({ items }: { items: Material[] }) {
  return (
    <div className="grid gap-px bg-ligne sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m, i) => (
        <Reveal
          key={m.name}
          delay={(i % 3) * 70}
          className="group flex flex-col bg-anthracite"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {m.img ? (
              <Image
                src={m.img}
                alt={m.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div
                aria-hidden
                className="grain h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ background: m.tint }}
              />
            )}
            <span className="absolute left-3 top-3 rounded-sm bg-noir/55 px-2 py-1 mono text-[10px] uppercase tracking-[0.16em] text-craie backdrop-blur-sm">
              {m.tag}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-lg font-semibold text-craie">
              {m.name}
            </h3>
            <p className="mt-2 text-sm text-beton">{m.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Points climat tropical ---------- */
export function ClimatePoints({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <div className="grid gap-px bg-ligne md:grid-cols-2">
      {items.map((c, i) => (
        <Reveal
          key={c.title}
          delay={(i % 2) * 70}
          className="flex flex-col bg-noir p-7 md:p-8"
        >
          <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-craie">
            <span aria-hidden className="h-1.5 w-1.5 bg-rouge" />
            {c.title}
          </h3>
          <p className="mt-3 pl-[18px] text-sm text-beton">{c.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Certifications & garanties ---------- */
export function CertBand({
  items,
}: {
  items: { name: string; benefit: string; note: string }[];
}) {
  return (
    <div className="grid gap-px bg-ligne sm:grid-cols-2 lg:grid-cols-4">
      {items.map((c, i) => (
        <Reveal
          key={c.name + i}
          delay={(i % 4) * 60}
          className="flex flex-col bg-anthracite p-7"
        >
          <span className="font-display text-lg font-bold text-craie">
            {c.name}
          </span>
          <p className="mt-2 text-sm text-beton">{c.benefit}</p>
          {c.note && (
            <p className="mono mt-3 text-[10px] uppercase tracking-[0.15em] text-beton-2">
              {c.note}
            </p>
          )}
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Témoignages clients ---------- */
export function Testimonials({
  items,
}: {
  items: { name: string; place: string; project: string; quote: string }[];
}) {
  return (
    <div className="grid gap-px bg-ligne md:grid-cols-2">
      {items.map((t, i) => (
        <Reveal
          key={t.name + i}
          delay={(i % 2) * 80}
          className="flex flex-col bg-noir p-8 md:p-10"
        >
          <span aria-hidden className="font-display text-5xl leading-none text-rouge">
            &ldquo;
          </span>
          <blockquote className="mt-3 text-lg text-craie">{t.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-ligne pt-5">
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-full bg-rouge/10 font-display text-sm font-bold text-rouge"
            >
              {t.name.slice(0, 1)}
            </span>
            <span>
              <span className="block font-display text-sm font-semibold text-craie">
                {t.name} · {t.place}
              </span>
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-beton">
                {t.project}
              </span>
            </span>
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Aides au financement ---------- */
export function AidesList({
  items,
}: {
  items: { name: string; desc: string; source: string }[];
}) {
  return (
    <div className="flex flex-col gap-px bg-ligne">
      {items.map((a, i) => (
        <Reveal
          key={a.name + i}
          className="flex flex-col gap-2 bg-anthracite p-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="md:max-w-md">
            <h3 className="font-display text-lg font-semibold text-craie">
              {a.name}
            </h3>
            <p className="mt-1 text-sm text-beton">{a.desc}</p>
          </div>
          {a.source && (
            <a
              href={a.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mono w-fit shrink-0 text-[11px] uppercase tracking-[0.16em] text-rouge link-underline"
            >
              Source ↗
            </a>
          )}
        </Reveal>
      ))}
    </div>
  );
}
