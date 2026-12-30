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
    <PageShell className="px-8 pb-24 md:px-12 pt-6 md:pt-8">
      <BlurIn>
        <h1 className="text-5xl leading-none tracking-[-0.02em] text-black md:text-7xl">Work</h1>
        <Archive projects={summaries} />
      </BlurIn>
    </PageShell>
  );
}
