"use client";

import {
  startTransition,
  useState,
  ViewTransition,
  type ReactNode,
} from "react";
import Link from "next/link";
import ProjectCard, { type ProjectSummary } from "@/components/ProjectCard";
import { categories, type Category } from "@/lib/categories";

type Filter = Category | "all";
type View = "grid" | "list";

/** Kept between visits to the page, so that returning finds the same list. */
const remembered: { filter: Filter; view: View } = {
  filter: "all",
  view: "grid",
};

const filters = Object.entries({ all: "all", ...categories }) as [
  Filter,
  string,
][];
const views: View[] = ["grid", "list"];

function Choice({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className="min-h-9 cursor-pointer md:min-h-11 text-left tracking-wider uppercase underline decoration-transparent underline-offset-[0.4em] transition-colors duration-200 hover:text-custom aria-pressed:text-black aria-pressed:decoration-current"
    >
      {children}
    </button>
  );
}

function ProjectRow({
  project: { slug, title, description, area, date },
}: {
  project: ProjectSummary;
}) {
  return (
    <Link
      href={`/work/${slug}`}
      className="group/row grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 py-4 text-[0.9375rem] leading-snug md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_5rem] lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,2fr)_5rem]"
    >
      <h2 className="text-base text-black transition-colors duration-200 group-hover/row:text-custom">
        {title}
      </h2>
      <p className="text-pretty text-muted-foreground max-md:order-1 max-md:col-span-2">
        {description}
      </p>
      <p className="label max-lg:hidden">{area}</p>
      <p className="label text-right">{date?.toLowerCase()}</p>
    </Link>
  );
}

/** Every project, as pictures or as a table, filtered by category. */
export default function Archive({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState(() => remembered.filter);
  const [view, setView] = useState(() => remembered.view);
  const shown = projects.filter(
    ({ category }) => filter === "all" || category === filter,
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-10 border-b pb-2 text-sm">
        <div
          role="group"
          aria-label="Category"
          className="flex flex-wrap gap-x-5"
        >
          {filters.map(([id, name]) => (
            <Choice
              key={id}
              selected={id === filter}
              onSelect={() =>
                startTransition(() => setFilter((remembered.filter = id)))
              }
            >
              {name}
            </Choice>
          ))}
        </div>
        <div role="group" aria-label="View" className="flex gap-x-5">
          {views.map((id) => (
            <Choice
              key={id}
              selected={id === view}
              onSelect={() =>
                startTransition(() => setView((remembered.view = id)))
              }
            >
              {id}
            </Choice>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {shown.length} projects
      </p>

      {/* Another tab changes the list the way another page would */}
      <ViewTransition
        key={`${view} ${filter}`}
        enter="page"
        exit="page"
        default="none"
      >
        {view === "grid" ? (
          <ul className="grid gap-x-6 gap-y-10 pt-6 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((project) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  heading="h2"
                  details
                  sizes="(min-width: 80rem) 31vw, (min-width: 48rem) 45vw, 90vw"
                />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="divide-y">
            {shown.map((project) => (
              <li key={project.slug}>
                <ProjectRow project={project} />
              </li>
            ))}
          </ul>
        )}
      </ViewTransition>
    </>
  );
}
