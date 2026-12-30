import Link from "next/link";
import Clock from "@/components/Clock";
import MobileMenu from "@/components/MobileMenu";
import ScrambleText from "@/components/ScrambleText";
import { navItems } from "@/lib/site";

export default function Navbar() {
  return (
    // Stays in reach on phones, where pages are long
    <header className="sticky top-0 z-50 flex items-center justify-between gap-6 bg-background px-8 py-5 md:static md:px-12 md:py-8">
      <a
        href="#main"
        className="absolute top-2 left-8 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0 md:left-12"
      >
        Skip to content
      </a>
      <Clock />
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-6 text-sm tracking-wider uppercase">
          {navItems.map(({ label, href, external }) => (
            <li key={label}>
              <Link
                href={href}
                className="inline-block py-2 transition-colors duration-200 hover:text-custom"
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <ScrambleText text={label} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <MobileMenu />
    </header>
  );
}
