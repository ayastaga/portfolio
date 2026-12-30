import Link from "next/link";
import ProjectMedia from "@/components/ProjectMedia";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export type CardSize = "flagship" | "feature" | "small";

/** What a list of projects needs to know about each. */
export type ProjectSummary = Pick<
  Project,
  | "slug"
  | "title"
  | "description"
  | "area"
  | "category"
  | "date"
  | "media"
  | "cover"
>;

/** A project's picture, name and one sentence. All of it is the link. */
export default function ProjectCard({
  project,
  sizes,
  size = "small",
  mediaClassName,
  heading: Heading = "h3",
  details = false,
}: {
  project: ProjectSummary;
  /** The picture's width, as in an image's `sizes` */
  sizes: string;
  size?: CardSize;
  mediaClassName?: string;
  heading?: "h2" | "h3";
  /** Adds the field and the date */
  details?: boolean;
}) {
  const { slug, title, description, area, date, media, cover } = project;
  const shown = cover ?? media;

  return (
    <Link href={`/work/${slug}`} className="card-lift block">
      {shown && (
        <ProjectMedia media={shown} sizes={sizes} className={mediaClassName} />
      )}
      <Heading
        className={cn("mt-3 text-black", {
          "text-2xl leading-tight tracking-[-0.015em] md:text-[2rem]":
            size === "flagship",
          "text-xl leading-snug tracking-[-0.01em] md:text-[1.375rem]":
            size === "feature",
          "text-xl leading-snug tracking-[-0.01em]": size === "small",
        })}
      >
        {title}
      </Heading>
      <p className="mt-1 max-w-[36em] text-base leading-normal text-pretty text-muted-foreground">
        {description}
      </p>
      {details && (
        <p className="label mt-2">
          {[area, date?.toLowerCase()].filter(Boolean).join(" · ")}
        </p>
      )}
    </Link>
  );
}
