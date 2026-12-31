"use client";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const FILTERS = [
  ["all", "All", () => true],
  ["featured", "Featured", (p) => p.featured],
  ["automations", "Automations", (p) => !p.other],
  ["other", "Other work", (p) => p.other],
];

export function ProjectList({ projects }) {
  return (
    <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <li key={p.slug}>
          <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
            <Link href={`/projects/${p.slug}`} className="group flex h-full gap-3 rounded-lg border border-line bg-surface p-3 hover:border-accent">
              {p.image ? (
                <Image src={p.image} alt="" width={480} height={270} sizes="96px" className="h-16 w-20 shrink-0 rounded object-cover sm:w-24" />
              ) : (
                <span aria-hidden className="grid h-16 w-20 shrink-0 place-items-center overflow-hidden rounded bg-desk px-1 text-center text-xs font-semibold text-on-desk sm:w-24">{p.tag}</span>
              )}
              <span className="min-w-0">
                <h2 className="font-display font-semibold leading-snug group-hover:text-accent group-hover:underline">{p.title}</h2>
                <span className="mt-1 line-clamp-2 text-sm text-muted">{p.oneLiner}</span>
              </span>
            </Link>
          </ViewTransition>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectBrowser({ projects }) {
  const wanted = useSearchParams().get("filter");
  const [active, , matches] = FILTERS.find(([id]) => id === wanted) || FILTERS[0];
  const shown = projects.filter(matches);

  return (
    <>
      <nav aria-label="Filter projects" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {FILTERS.map(([id, label, test]) => (
            <li key={id}>
              <Link
                href={id === "all" ? "/projects" : `/projects?filter=${id}`}
                replace
                scroll={false}
                aria-current={id === active ? "true" : undefined}
                className="btn border border-line bg-surface text-sm aria-[current=true]:border-accent aria-[current=true]:bg-accent aria-[current=true]:text-on-accent"
              >
                {label} ({projects.filter(test).length})
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sr-only" role="status">{shown.length} projects shown</p>
      <ProjectList projects={shown} />
    </>
  );
}
