import Link from "next/link";

/**
 * Marque Om² reconstruite en vectoriel (anneau rouge + « m² »),
 * fond transparent, parfaitement nette à toute taille.
 */
export function Logo({
  className = "",
  withTagline = false,
}: {
  className?: string;
  withTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Om² — Rénovation & Agencement · Accueil"
      className={`group inline-flex flex-col leading-none ${className}`}
    >
      <span className="inline-flex items-center" style={{ gap: "0.14em" }}>
        {/* Anneau « O » */}
        <span
          aria-hidden
          className="inline-block rounded-full transition-transform duration-500 group-hover:rotate-90"
          style={{
            width: "0.92em",
            height: "0.92em",
            border: "0.2em solid var(--color-rouge)",
          }}
        />
        {/* « m » + exposant « 2 » */}
        <span
          className="font-display font-bold text-craie"
          style={{ fontSize: "1em", letterSpacing: "-0.02em" }}
        >
          m
          <sup
            className="text-rouge font-bold"
            style={{ fontSize: "0.5em", top: "-0.62em" }}
          >
            2
          </sup>
        </span>
      </span>
      {withTagline && (
        <span
          className="mono text-beton uppercase"
          style={{
            fontSize: "0.2em",
            letterSpacing: "0.34em",
            marginTop: "0.5em",
            marginLeft: "0.1em",
          }}
        >
          Rénovation&nbsp;·&nbsp;Agencement
        </span>
      )}
    </Link>
  );
}
