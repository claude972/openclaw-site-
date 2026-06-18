"use client";

import { useId, useState } from "react";

export type QA = { q: string; a: string };

/**
 * Accordéon FAQ accessible : un seul panneau ouvert à la fois,
 * boutons reliés à leur panneau (aria-controls / aria-expanded).
 */
export function Faq({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="flex flex-col border-t border-ligne">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b-${i}`;
        const panelId = `${base}-p-${i}`;
        return (
          <div key={item.q} className="border-b border-ligne">
            <h3>
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-blanc"
              >
                <span className="font-display text-lg font-medium text-craie md:text-xl">
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ligne-claire text-rouge transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-7 text-base leading-relaxed text-beton">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
