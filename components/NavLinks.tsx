"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LinkArrow from "@/components/LinkArrow";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/site";

/**
 * The navbar's links on wide screens, in one pill. All are equally wide, so the
 * white marker slides to the page you are on by whole steps of its own width.
 */
export default function NavLinks() {
  const pathname = usePathname();
  const current = navItems.findIndex(
    ({ href }) =>
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)),
  );

  return (
    <nav
      aria-label="Main"
      className="rounded-full border border-[#deddd7] bg-[#eeede9] p-1 max-md:hidden"
    >
      <ul className="relative grid auto-cols-[5.25rem] grid-flow-col text-sm lowercase lg:auto-cols-[5.75rem] lg:text-[0.9375rem]">
        <li
          aria-hidden
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-white transition-[translate,opacity] duration-400 ease-out",
            current < 0 && "opacity-0",
          )}
          style={{
            width: `${100 / navItems.length}%`,
            translate: `${Math.max(0, current) * 100}%`,
          }}
        />
        {navItems.map(({ label, href, external }, i) => (
          <li key={label} className="relative">
            <Link
              href={href}
              aria-current={
                i !== current ? undefined : pathname === href ? "page" : "true"
              }
              className="flex h-9 items-center justify-center gap-1 rounded-full text-foreground transition-colors duration-200 hover:text-custom aria-[current]:text-black"
              {...(external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {label}
              {external && <LinkArrow className="size-[0.6em]" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
