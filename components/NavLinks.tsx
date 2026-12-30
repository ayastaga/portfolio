"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ScrambleText from "@/components/ScrambleText";
import Sparkle from "@/components/Sparkle";
import { navItems } from "@/lib/site";

/** The name in the corner is the way home */
const items = navItems.filter(({ href }) => href !== "/");

/** The navbar's links on wide screens. A sparkle marks the page you are on. */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-baseline gap-6 text-sm lowercase lg:gap-8 lg:text-base">
        {items.map(({ label, href, external }) => {
          const current = pathname === href;
          const within = pathname.startsWith(`${href}/`);
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={current ? "page" : within ? "true" : undefined}
                className="group relative inline-block py-1 text-black transition-colors duration-200 hover:text-custom"
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <Sparkle className="absolute top-1/2 -left-[1.05em] size-[0.7em] -translate-y-1/2 scale-0 text-custom transition-transform duration-300 group-hover:scale-100 group-focus-visible:scale-100 group-aria-[current]:scale-100" />
                <ScrambleText text={label} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
