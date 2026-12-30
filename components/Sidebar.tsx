import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import Hobbies from "@/components/Hobbies";
import { sidebar } from "@/lib/sidebar";
import { cn } from "@/lib/utils";

function Section({
  heading,
  className,
  children,
}: {
  heading: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("border-t pt-3 lg:pt-[0.6em]", className)}>
      <h2 className="label lg:text-[0.875em]">{heading}</h2>
      {children}
    </section>
  );
}

/** Beside the projects on wide screens, after them on narrow ones. */
export function AboutMe({ className }: { className?: string }) {
  return (
    <Section heading="a little about me" className={className}>
      <Hobbies />
    </Section>
  );
}

/** The column beside the projects: roles, then a little about me. */
export default function Sidebar() {
  return (
    <div className="flex flex-col gap-10 lg:gap-[1.3em]">
      {sidebar.map(({ heading, items }) => (
        <Section key={heading} heading={heading}>
          <ul className="mt-3 space-y-4 lg:mt-[0.5em] lg:space-y-[0.6em]">
            {items.map(({ title, work, company, shortName, period }) => (
              <li
                key={title}
                className="text-base leading-snug lg:grid lg:grid-cols-[1fr_auto] lg:items-baseline lg:gap-x-4 lg:text-[1em]"
              >
                <h3 className="text-black">
                  {title}{" "}
                  {company && (
                    <span className="role-company whitespace-nowrap">
                      @ <CompanyTag id={company}>{shortName}</CompanyTag>
                      {work && ","}
                    </span>
                  )}
                </h3>
                {/* On its own line, so a tag opening its arrow never rewraps it */}
                {work && (
                  <p className="text-pretty lg:col-span-2 lg:row-start-2">
                    {work}
                  </p>
                )}
                {period && (
                  <p className="label mt-1 lg:mt-0 lg:text-[0.875em]">
                    {period}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <AboutMe className="max-lg:hidden" />
    </div>
  );
}
