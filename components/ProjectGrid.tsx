import Link from "next/link";
import BlurIn from "@/components/BlurIn";
import ProjectMedia from "@/components/ProjectMedia";
import ShowAll from "@/components/ShowAll";
import { projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** How many projects phones show at first. */
const PHONE_COUNT = 4;

type Size = "flagship" | "feature" | "small";

/** Projects get smaller down the page: one at full width, a wide and a narrow
    one, two halves, then thirds. Spans are out of 12 columns. */
const layout = (index: number): { size: Size; span: string } => {
  if (index === 0) return { size: "flagship", span: "md:col-span-12" };
  if (index === 1) return { size: "feature", span: "md:col-span-7" };
  if (index === 2) return { size: "feature", span: "md:col-span-5" };
  if (index < 5) return { size: "feature", span: "md:col-span-6" };
  return { size: "small", span: "md:col-span-6 xl:col-span-4" };
};

const mediaSizes: Record<Size, string> = {
  flagship: "(min-width: 64rem) 68vw, 90vw",
  feature: "(min-width: 64rem) 40vw, (min-width: 48rem) 52vw, 90vw",
  small: "(min-width: 80rem) 22vw, (min-width: 48rem) 45vw, 90vw",
};

function ProjectCard({
  project,
  number,
  size,
}: {
  project: Project;
  number: number;
  size: Size;
}) {
  const { slug, title, description, area, date, media, cover } = project;
  const shown = cover ?? media;

  return (
    <Link href={`/work/${slug}`} className="card-lift flex h-full flex-col">
      {shown && (
        <ProjectMedia
          media={shown}
          sizes={mediaSizes[size]}
          className={cn(
            "aspect-[16/10]",
            // The wide and the narrow card share one height
            (number === 2 || number === 3) &&
              "md:aspect-auto md:h-[33vw] lg:h-[clamp(15rem,23vw,28rem)]",
          )}
        />
      )}
      <p className="label mt-3 flex justify-between gap-4">
        <span>
          <span className="text-foreground">
            {String(number).padStart(2, "0")}
          </span>{" "}
          / {area}
        </span>
        <span className="shrink-0">{date?.toLowerCase()}</span>
      </p>
      <h3
        className={cn("mt-1.5 text-black", {
          "text-4xl leading-none tracking-[-0.02em] md:text-5xl":
            size === "flagship",
          "text-2xl leading-tight tracking-[-0.015em] md:text-3xl":
            size === "feature",
          "text-xl leading-tight tracking-[-0.01em]": size === "small",
        })}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-1.5 max-w-[34em] text-pretty",
          size === "flagship"
            ? "text-lg leading-snug"
            : "text-[0.9375rem] leading-snug text-muted-foreground",
        )}
      >
        {description}
      </p>
    </Link>
  );
}

/** Every project, in the order of `lib/projects.ts`. */
export default function ProjectGrid() {
  return (
    <section aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <ShowAll count={projects.length}>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          {projects.map((project, i) => {
            const { size, span } = layout(i);
            return (
              <li
                key={project.slug}
                className={cn(
                  span,
                  i === 5 && "md:col-start-1",
                  i >= PHONE_COUNT &&
                    "max-md:group-data-[all=false]/list:hidden",
                )}
              >
                <article className="scroll-rise h-full">
                  <BlurIn step={1 + Math.min(i, 6) / 2} className="h-full">
                    <ProjectCard project={project} number={i + 1} size={size} />
                  </BlurIn>
                </article>
              </li>
            );
          })}
        </ul>
      </ShowAll>
    </section>
  );
}
