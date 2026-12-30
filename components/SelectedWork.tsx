import Link from "next/link";
import ProjectCard, { type CardSize } from "@/components/ProjectCard";
import { FEATURED_COUNT, projects } from "@/lib/projects";

/** Projects get smaller down the page: one at full width, a narrow and a wide
    one, then thirds. Thirds are too narrow on small screens, which get two
    halves and another full width instead. Spans are out of 12 columns. */
const layout: { size: CardSize; span: string; sharesHeight?: boolean }[] = [
  { size: "flagship", span: "md:col-span-12" },
  { size: "feature", span: "md:col-span-5", sharesHeight: true },
  { size: "feature", span: "md:col-span-7", sharesHeight: true },
  { size: "small", span: "md:col-span-6 xl:col-span-4" },
  { size: "small", span: "md:col-span-6 xl:col-span-4" },
  { size: "small", span: "md:col-span-12 xl:col-span-4" },
];

/** The narrow and the wide card share one height. */
const ROW_HEIGHT =
  "md:aspect-auto md:h-[33vw] lg:h-[clamp(15rem,23vw,28rem)]";

const mediaSizes: Record<CardSize, string> = {
  flagship: "(min-width: 64rem) 68vw, 90vw",
  feature: "(min-width: 64rem) 46vw, (min-width: 48rem) 66vw, 90vw",
  small: "(min-width: 80rem) 22vw, (min-width: 64rem) 68vw, 90vw",
};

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
      <div className="mb-3 flex items-baseline justify-between gap-6 border-t pt-3">
        <h2 id="selected-work" className="label">
          selected work
        </h2>
        <ViewAll />
      </div>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12">
        {projects.slice(0, FEATURED_COUNT).map((project, i) => {
          const { size, span, sharesHeight } = layout[i % layout.length];
          return (
            <li key={project.slug} className={span}>
              <ProjectCard
                project={project}
                size={size}
                sizes={mediaSizes[size]}
                mediaClassName={sharesHeight ? ROW_HEIGHT : undefined}
              />
            </li>
          );
        })}
      </ul>
      <p className="mt-12">
        <ViewAll />
      </p>
    </section>
  );
}
