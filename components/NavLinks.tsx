"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ScrambleText from "@/components/ScrambleText";
import { navItems } from "@/lib/site";

/** The navbar's links on wide screens. The page you are on is underlined. */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-6 text-sm tracking-wider uppercase">
        {navItems.map(({ label, href, external }) => {
          const current = pathname === href;
          const within = href !== "/" && pathname.startsWith(`${href}/`);
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={current ? "page" : within ? "true" : undefined}
                className="inline-block border-b border-transparent py-1 transition-colors duration-200 hover:text-custom aria-[current]:border-current"
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <ScrambleText text={label} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
