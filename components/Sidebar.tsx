import Link from "next/link";
import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import Hobbies from "@/components/Hobbies";
import LinkArrow from "@/components/LinkArrow";
import { roles, type Role } from "@/lib/sidebar";
import { links } from "@/lib/site";

const underlined =
  "underline decoration-foreground/40 decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-custom hover:decoration-custom";

function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 text-[0.85em] lg:mb-[0.45em] leading-tight font-medium">
        {heading}
      </h2>
      {children}
    </section>
  );
}

function Entry({ title, company, shortName, detail, link }: Role) {
  const [before, after] = link ? detail.split(link.text) : [detail];
  return (
    <li>
      <h3 className="text-black">
        {title}{" "}
        <span className="whitespace-nowrap">
          @ <CompanyTag id={company}>{shortName}</CompanyTag>
        </span>
      </h3>
      <p className="mt-0.5 text-[0.95em] lg:mt-0 text-muted-foreground">
        {before}
        {link && (
          <Link
            href={link.href}
            className={`text-black ${underlined}`}
            {...(!link.href.startsWith("/") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            {link.text}
          </Link>
        )}
        {after}
      </p>
    </li>
  );
}

/** Who I am, beside the projects. Sizes are relative to the text's own. */
export default function Sidebar() {
  return (
    <div className="intro space-y-8 lg:space-y-[clamp(1rem,2.6svh,2.25rem)] text-base leading-[1.55] tracking-[0.008em] text-pretty lg:text-[length:clamp(0.9375rem,1.9svh,1.25rem)] lg:leading-[1.45]">
      <div className="space-y-2.5 lg:space-y-[0.45em]">
        <p className="text-[1.125em] leading-[1.5] lg:leading-[1.4] text-black">
          machine learning engineer & software developer studying computer
          science{" "}
          <span className="whitespace-nowrap">
            @ <CompanyTag id="waterloo">waterloo</CompanyTag>
          </span>
        </p>
        <p className="text-muted-foreground">
          interested in inference, optimization, and reinforcement learning.
        </p>
        <p className="text-[0.95em] text-muted-foreground">
          <a href={links.email} className={underlined}>
            seeking 2027 internships
            <LinkArrow className="ml-[0.35em] inline-block size-[0.6em]" />
          </a>
        </p>
      </div>
      {roles.map(({ heading, items }) => (
        <Section key={heading} heading={heading}>
          <ul className="space-y-4 lg:space-y-[0.7em]">
            {items.map((role) => (
              <Entry key={role.title} {...role} />
            ))}
          </ul>
        </Section>
      ))}
      <Section heading="outside of work">
        <p className="text-muted-foreground">
          <Hobbies />
        </p>
      </Section>
    </div>
  );
}
