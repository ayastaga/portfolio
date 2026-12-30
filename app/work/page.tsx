import type { Metadata } from "next";
import Archive from "@/components/Archive";
import BlurIn from "@/components/BlurIn";
import PageShell from "@/components/PageShell";
import type { ProjectSummary } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: `All ${projects.length} projects: machine learning research, systems, applications and creative experiments.`,
  alternates: { canonical: "/work" },
};

/** Only what the list shows is sent to the browser. */
const summaries: ProjectSummary[] = projects.map(
  ({ slug, title, description, area, category, date, media, cover }) => ({
    slug,
    title,
    description,
    area,
    category,
    date,
    media,
    cover,
  }),
);

export default function WorkPage() {
  return (
    <PageShell className="px-8 pb-24 md:px-12 pt-4 md:pt-0">
      <BlurIn>
        {/* The navbar already says where this is */}
        <h1 className="sr-only">Work</h1>
        <Archive projects={summaries} />
      </BlurIn>
    </PageShell>
  );
}
