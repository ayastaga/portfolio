import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { FEATURED_COUNT, projects } from "@/lib/projects";

function ViewAll() {
  return (
    <Link
      href="/work"
      className="tap-area text-sm underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-custom hover:decoration-custom"
    >
      view all {projects.length} projects
    </Link>
  );
}

/** The first projects of `lib/projects.ts`, and the way to the rest. */
export default function SelectedWork() {
  return (
    <section aria-labelledby="selected-work">
      <div className="mb-3 flex items-baseline justify-between gap-6">
        <h2 id="selected-work" className="label">
          selected work
        </h2>
        <ViewAll />
      </div>
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        {projects.slice(0, FEATURED_COUNT).map((project) => (
          <li key={project.slug}>
            <ProjectCard
              project={project}
              sizes="(min-width: 64rem) 36vw, (min-width: 48rem) 45vw, 90vw"
            />
          </li>
        ))}
      </ul>
      <p className="mt-10">
        <ViewAll />
      </p>
    </section>
  );
}
