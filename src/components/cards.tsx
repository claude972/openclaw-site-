import Image from "next/image";
import Link from "next/link";
import type { Project, Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative flex h-full flex-col border border-ligne bg-anthracite p-7 transition-colors duration-300 hover:border-rouge md:p-8">
      <div className="flex items-baseline justify-between">
        <span className="mono text-sm text-rouge">{service.num}</span>
        <span
          aria-hidden
          className="text-beton-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-rouge"
        >
          ↗
        </span>
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-craie md:text-2xl">
        {service.title}
      </h3>
      <p className="mt-3 text-sm text-beton">{service.excerpt}</p>
      <ul className="mt-6 flex flex-col gap-2 border-t border-ligne pt-5">
        {service.items.map((it) => (
          <li
            key={it}
            className="flex items-start gap-2.5 text-sm text-beton"
          >
            <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 bg-rouge" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <Link
      href="/realisations"
      className="group relative block overflow-hidden border border-ligne bg-anthracite"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.src}
          alt={`${project.title} — ${project.category}, ${project.place}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/10 to-transparent"
        />
        <span className="absolute left-4 top-4 mono text-[11px] uppercase tracking-[0.18em] text-rouge">
          {project.category}
        </span>
      </div>
      <div className="flex items-end justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-craie">
            {project.title}
          </h3>
          <p className="mono mt-1.5 text-[11px] uppercase tracking-[0.16em] text-beton">
            {project.place} · {project.year} · {project.surface}
          </p>
        </div>
        <span
          aria-hidden
          className="text-beton-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-rouge"
        >
          →
        </span>
      </div>
    </Link>
  );
}
