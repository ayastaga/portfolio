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
    <section className={cn("border-t pt-3", className)}>
      <h2 className="label">{heading}</h2>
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

/** The column beside the projects: roles, then a little about me.
    While pinned it is as tall as the window, and its sections spread to fill it. */
export default function Sidebar() {
  return (
    <div className="flex h-full flex-col justify-between gap-5">
      {sidebar.map(({ heading, items }) => (
        <Section key={heading} heading={heading}>
          <ul className="mt-3 space-y-4">
            {items.map(({ title, work, company, shortName, period }) => (
              <li key={title}>
                <div className="text-base leading-snug min-[90rem]:text-[1.0625rem] min-[110rem]:text-xl">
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
                  {work && <p className="text-pretty">{work}</p>}
                </div>
                {period && <p className="label mt-1">{period}</p>}
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <AboutMe className="max-lg:hidden" />
    </div>
  );
}
