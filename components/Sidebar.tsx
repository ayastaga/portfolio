import Link from "next/link";
import type { ReactNode } from "react";
import CompanyTag from "@/components/CompanyTag";
import { Hobbies, Smash } from "@/components/Hobbies";
import LinkArrow from "@/components/LinkArrow";
import Sparkle from "@/components/Sparkle";
import { roles, type Role } from "@/lib/sidebar";
import { links } from "@/lib/site";

const underlined =
  "underline decoration-foreground/40 decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-custom hover:decoration-custom";

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-[1.5em]">
      <Sparkle className="absolute top-[0.38em] left-0 size-[0.7em] text-custom" />
      {children}
    </li>
  );
}

function Entry({ title, company, shortName, detail, link }: Role) {
  const [before, after] = link ? detail.split(link.text) : [detail];
  return (
    <Bullet>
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
    </Bullet>
  );
}

/** Who I am, beside the projects. Sizes are relative to the text's own. */
export default function Sidebar() {
  return (
    <div className="intro flex flex-1 flex-col justify-between gap-5 text-base leading-[1.5] tracking-[0.008em] text-pretty lg:gap-[1.1em] lg:text-[length:clamp(0.9375rem,min(2.05svh,1.45vw),1.625rem)] lg:leading-[1.4]">
      <div>
        <p className="text-[1.125em] text-black">
          machine learning engineer & software developer studying computer
          science{" "}
          <span className="whitespace-nowrap">
            @ <CompanyTag id="waterloo">waterloo</CompanyTag>
          </span>
        </p>
        <p className="mt-[0.5em] text-muted-foreground">
          interested in inference, optimization, and reinforcement learning
        </p>
      </div>
      <ul className="flex flex-1 flex-col justify-between gap-3.5 text-muted-foreground lg:gap-[0.55em]">
        {roles.map((role) => (
          <Entry key={role.title} {...role} />
        ))}
        <Bullet>
          <Hobbies />
        </Bullet>
        <Bullet>
          <Smash />
        </Bullet>
        <Bullet>
          <a href={links.email} className={`text-black ${underlined}`}>
            seeking 2027 internships
            <LinkArrow className="ml-[0.35em] inline-block size-[0.6em]" />
          </a>
        </Bullet>
      </ul>
    </div>
  );
}
