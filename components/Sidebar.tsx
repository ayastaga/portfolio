import Link from "next/link";
import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import { Interests, Smash } from "@/components/Hobbies";
import { sidebar, type SidebarItem } from "@/lib/sidebar";

function Sparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="currentColor"
      className="absolute top-[0.42em] left-0 size-[0.65em] text-custom"
    >
      <path d="M12 0C12.9 7.6 16.4 11.1 24 12 16.4 12.9 12.9 16.4 12 24 11.1 16.4 7.6 12.9 0 12 7.6 11.1 11.1 7.6 12 0Z" />
    </svg>
  );
}

function Section({
  heading,
  items,
}: {
  heading: string;
  items: { key: string; content: ReactNode }[];
}) {
  return (
    <section>
      <h2 className="font-medium text-black">{heading}:</h2>
      <ul className="mt-[0.35em] space-y-[0.35em]">
        {items.map(({ key, content }) => (
          <li key={key} className="relative pl-[1.4em]">
            <Sparkle />
            {content}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Role({ title, company, shortName, work, project }: SidebarItem) {
  const [before, after] = project && work ? work.split(project.name) : [work];
  return (
    <>
      {title} @{" "}
      <span className="whitespace-nowrap">
        <CompanyTag id={company}>{shortName}</CompanyTag>
        {work && ","}
      </span>{" "}
      {before}
      {project && (
        <Link
          href={`/work/${project.slug}`}
          className="text-black underline decoration-foreground/40 decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-custom hover:decoration-custom"
        >
          {project.name}
        </Link>
      )}
      {after}
    </>
  );
}

/** The column beside the projects. On wide screens it is as tall as the window. */
export default function Sidebar() {
  return (
    <div className="intro flex flex-1 flex-col justify-between gap-[0.9em] text-base leading-[1.45] lg:leading-[1.35] text-pretty md:text-lg lg:text-[1em]">
      <p className="text-black">
        machine learning engineer & software developer studying computer science
        @ <CompanyTag id="waterloo">waterloo</CompanyTag>, interested in
        inference, optimization, and RL. seeking 2027 internships
      </p>
      {sidebar.map(({ heading, items }) => (
        <Section
          key={heading}
          heading={heading}
          items={items.map((item) => ({
            key: item.title,
            content: <Role {...item} />,
          }))}
        />
      ))}
      <Section
        heading="about"
        items={[
          { key: "interests", content: <Interests /> },
          { key: "smash", content: <Smash /> },
        ]}
      />
    </div>
  );
}
