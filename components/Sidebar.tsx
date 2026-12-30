import Link from "next/link";
import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import Hobbies from "@/components/Hobbies";
import LinkArrow from "@/components/LinkArrow";
import { roles, type Role } from "@/lib/sidebar";
import { links } from "@/lib/site";

const underlined =
  "text-black underline decoration-foreground/40 decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-custom hover:decoration-custom";

function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-[0.55em] text-[0.875em] text-muted-foreground">
        {heading}
      </h2>
      {children}
    </section>
  );
}

/** The company in a column of its own, beside the role and what I did. */
function Entry({ title, company, shortName, detail, link }: Role) {
  const [before, after] = link ? detail.split(link.text) : [detail];
  return (
    <li className="grid grid-cols-[6.4em_1fr] lg:grid-cols-[7.5em_1fr] items-baseline gap-x-[1em] lg:gap-x-[1.4em]">
      <div className="text-[0.9em] [&>a]:block">
        <CompanyTag id={company}>{shortName}</CompanyTag>
      </div>
      <div>
        <h3 className="text-black">{title}</h3>
        <p className="text-[0.95em] text-muted-foreground">
          {before}
          {link && (
            <Link
              href={link.href}
              className={underlined}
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
      </div>
    </li>
  );
}

/** Who I am, beside the projects. Sizes are relative to the text's own. */
export default function Sidebar() {
  return (
    <div className="intro flex flex-1 flex-col justify-between gap-7 text-base leading-[1.45] lg:leading-[1.4] tracking-[0.008em] text-pretty lg:gap-[0.9em] lg:text-[length:clamp(0.9375rem,min(2.3svh,1.45vw),1.875rem)]">
      <div className="space-y-[0.6em] text-black">
        <p>
          machine learning engineer & software developer studying computer
          science{" "}
          <span className="whitespace-nowrap">
            @ <CompanyTag id="waterloo">waterloo</CompanyTag>
          </span>
        </p>
        <p className="text-muted-foreground">
          interested in inference, optimization, and rl
        </p>
        <div>
          <p>
            incoming ai & quantum scientist{" "}
            <span className="whitespace-nowrap">
              @ <CompanyTag id="cibc" />
            </span>
          </p>
          <p className="text-[0.875em] text-muted-foreground">
            starting january 2027
          </p>
        </div>
      </div>
      <Section heading="previously">
        <ul className="space-y-[0.75em]">
          {roles.map((role) => (
            <Entry key={role.title} {...role} />
          ))}
        </ul>
      </Section>
      <Section heading="outside of work">
        <p className="text-black">
          <Hobbies />
        </p>
      </Section>
      <p className="flex items-center gap-[0.7em]">
        <span aria-hidden className="size-[0.45em] rounded-full bg-custom" />
        <a href={links.email} className={underlined}>
          seeking 2027 internships
          <LinkArrow className="ml-[0.35em] inline-block size-[0.6em]" />
        </a>
      </p>
    </div>
  );
}
