import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import BlurIn from "@/components/BlurIn";
import PageBar from "@/components/PageBar";
import { ReturnLink } from "@/components/BackLink";
import PageShell from "@/components/PageShell";
import ProjectMedia from "@/components/ProjectMedia";
import { getHeadings } from "@/lib/headings";
import { projects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const { title, description } = project;
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", title, description },
  };
}

const quietLink =
  "underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-custom hover:decoration-custom";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const { title, description, objective, area, date, ...project } =
    projects[index];
  const { media, links, highlights } = project;
  const next = projects[(index + 1) % projects.length];
  const { default: Content } = await import(`@/content/work/${slug}.mdx`);

  return (
    <PageShell className="px-8 pb-24 md:px-12">
      <PageBar back="Work" title={title} />
      <article className="pt-6 md:pt-10">
        <header className="grid items-end gap-x-12 gap-y-10 lg:grid-cols-2">
          <BlurIn step={1}>
            <p className="label">
              {[area, date?.toLowerCase()].filter(Boolean).join(" / ")}
            </p>
            <h1 className="mt-4 text-black text-5xl leading-none tracking-[-0.02em] text-balance md:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-[26em] text-xl leading-snug text-pretty md:text-2xl">
              {objective ?? description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-4 text-lg">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tap-area ${quietLink}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </BlurIn>
          {media && (
            <BlurIn step={3}>
              <ProjectMedia
                media={media}
                sizes="(min-width: 64rem) 45vw, 90vw"
                className="aspect-[16/10]"
              />
            </BlurIn>
          )}
        </header>

        {highlights ? (
          <BlurIn step={4}>
            <ul className="mt-12 mb-20 grid border-t md:mb-28 md:grid-cols-3 md:gap-x-12">
              {highlights.map(({ value, label, context, source }) => (
                <li key={value} className="border-b py-6 md:border-b-0">
                  <p className="text-3xl tracking-[-0.01em] md:text-4xl">
                    {value}
                  </p>
                  <p className="mt-2 text-lg leading-snug">{label}</p>
                  <p className="mt-2 text-base leading-snug text-muted-foreground">
                    {context}.{" "}
                    <a
                      href={source}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source for ${value}`}
                      className={`tap-area ${quietLink}`}
                    >
                      Source
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </BlurIn>
        ) : (
          <hr className="my-12 md:my-20" />
        )}

        <BlurIn step={5}>
          <ArticleBody headings={getHeadings(`work/${slug}.mdx`)}>
            <Content />
          </ArticleBody>
        </BlurIn>
      </article>

      <nav
        aria-label="More projects"
        className="mt-24 flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 border-t pt-6 md:mt-36"
      >
        <ReturnLink className={`tap-area text-lg ${quietLink}`}>
          All projects
        </ReturnLink>
        <Link
          href={`/work/${next.slug}`}
          className="text-3xl tracking-[-0.01em] transition-colors duration-200 hover:text-custom md:text-5xl"
        >
          <span className="text-muted-foreground">Next:</span> {next.title}
        </Link>
      </nav>
    </PageShell>
  );
}
