import Link from "next/link";
import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import Hobbies from "@/components/Hobbies";
import LinkArrow from "@/components/LinkArrow";
import { roles, type Role } from "@/lib/sidebar";
import { links } from "@/lib/site";

const underlined =
  "text-black underline decoration-foreground/40 decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-custom hover:decoration-custom";

/** Underlined by hand, in one loose stroke as wide as the words. */
function Penned({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[calc(100%-0.32em)] -left-[1%] h-[0.42em] w-[102%] overflow-visible fill-none stroke-custom stroke-[0.09em]"
      >
        <path
          d="M1 7.5C14 3.6 27 3 39 5.4S61 9.6 76 7.2 101 2.6 117 4.8 141 8.8 156 6.6 183 2.8 199 4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

function Section({
  heading,
  className,
  children,
}: {
  heading: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <section className={className}>
      <h2 className="text-[0.875em] text-muted-foreground">{heading}</h2>
      {children}
    </section>
  );
}

/** The company in a column of its own, beside the role and what I did. */
function Entry({ title, company, shortName, detail, link }: Role) {
  const [before, after] = link ? detail.split(link.text) : [detail];
  return (
    <li className="grid grid-cols-[6em_1fr] lg:grid-cols-[6.4em_14.6em] lg:justify-between items-baseline gap-x-[1.1em] lg:gap-x-0">
      <div className="text-center text-[0.9em] [&>a]:block">
        <CompanyTag id={company}>{shortName}</CompanyTag>
      </div>
      <div>
        <h3 className="text-black">{title}</h3>
        <p className="text-[0.95em] text-muted-foreground lg:text-[1em]">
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

/**
 * Who I am, beside the projects. On wide screens it spans the name above end to
 * end: the first line is sized to reach across, and what I did keeps to the
 * right edge. Other sizes are relative to the text's own.
 */
export default function Sidebar() {
  return (
    <div className="intro flex flex-1 flex-col max-lg:mx-auto max-lg:w-fit justify-between text-base leading-[1.43] tracking-[0.008em] lg:tracking-[0.02em] text-pretty lg:text-[length:max(0.9rem,min(2.08svh,4.2cqi))]">
      <div className="text-black lg:text-[length:4.6cqi]">
        <div>
          <p className="lg:whitespace-nowrap">
            machine learning engineer & software developer
          </p>
          <p>
            studying computer science{" "}
            <span className="whitespace-nowrap">
              @ <CompanyTag id="waterloo">waterloo</CompanyTag>
            </span>
          </p>
          <p className="mt-[0.48em] text-muted-foreground">
            interested in inference, optimization, and rl
          </p>
        </div>
        <p className="mt-[0.67em]">
          incoming <Penned>ai & quantum scientist</Penned>{" "}
          <span className="whitespace-nowrap">
            @ <CompanyTag id="cibc" />
          </span>
        </p>
      </div>
      <Section heading="previously" className="mt-[1.77em]">
        <ul className="mt-[0.8em] space-y-[0.97em]">
          {roles.map((role) => (
            <Entry key={role.title} {...role} />
          ))}
        </ul>
      </Section>
      <Section heading="outside of work" className="mt-[1.4em]">
        <p className="mt-[0.24em] text-black">
          <Hobbies />
        </p>
      </Section>
      <p className="mt-[1.52em] flex items-center gap-[0.7em]">
        <span aria-hidden className="size-[0.45em] rounded-full bg-custom" />
        <a href={links.email} className={underlined}>
          seeking 2027 internships
          <LinkArrow className="ml-[0.35em] inline-block size-[0.6em]" />
        </a>
      </p>
    </div>
  );
}
