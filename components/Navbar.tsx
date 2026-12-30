import Link from "next/link";
import Clock from "@/components/Clock";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

export default function Navbar() {
  return (
    // Stays in reach on phones, where pages are long
    <header className="navbar sticky top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 bg-background px-8 py-5 md:relative md:px-9 md:pt-5 md:pb-11">
      <a
        href="#main"
        className="absolute top-2 left-8 z-10 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0 md:left-9"
      >
        Skip to content
      </a>
      <Link
        href="/"
        aria-label="Agastya Sharma, home"
        className="tap-area justify-self-start font-instrumentserif text-3xl leading-none tracking-[-0.01em] text-black transition-colors duration-200 hover:text-custom"
      >
        as.
      </Link>
      <NavLinks />
      {/* In the middle on phones, where the menu takes the corner */}
      <div className="md:justify-self-end">
        <Clock />
      </div>
      <div className="justify-self-end md:hidden">
        <MobileMenu />
      </div>
    </header>
  );
}
