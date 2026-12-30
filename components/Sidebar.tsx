import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import Hobbies from "@/components/Hobbies";
import { currently, previously, type Role } from "@/lib/sidebar";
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
    <section className={className}>
      <h2 className="mb-3 text-sm text-muted-foreground">{heading}</h2>
      {children}
    </section>
  );
}

/** Every role reads the same way: where and when, then what, then the work. */
function Roles({ roles }: { roles: Role[] }) {
  return (
    <ul className="space-y-5">
      {roles.map(({ company, shortName, period, title, work }) => (
        <li key={title}>
          <p className="flex items-baseline justify-between gap-4">
            <CompanyTag id={company}>{shortName}</CompanyTag>
            <span className="label shrink-0 text-[0.8125rem]">{period}</span>
          </p>
          <h3 className="mt-1 text-black">{title}</h3>
          {work && <p className="text-pretty">{work}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Who I am. Beside the projects on wide screens; before them on narrow ones,
    where tablets set it in two columns. */
export default function Sidebar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-x-12 gap-y-9 text-[0.9375rem] leading-normal md:max-lg:grid-cols-2 md:max-lg:grid-rows-[auto_auto_1fr]",
        className,
      )}
    >
      <p className="sentence max-w-[34em] text-base text-pretty text-black md:max-lg:col-span-2 md:max-lg:text-lg">
        i&apos;m a computer science student at{" "}
        <CompanyTag id="waterloo">waterloo</CompanyTag> from toronto, interested
        in machine learning systems, inference, optimization, and building
        things. seeking 2027 internships.
      </p>
      <Section heading="currently">
        <Roles roles={currently} />
      </Section>
      <Section
        heading="previously"
        className="md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-2"
      >
        <Roles roles={previously} />
      </Section>
      <Section heading="outside of work">
        <Hobbies />
      </Section>
    </div>
  );
}
