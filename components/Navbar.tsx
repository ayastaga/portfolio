import Link from "next/link";
import Clock from "@/components/Clock";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

export default function Navbar() {
  return (
    // Stays in reach on phones, where pages are long. On wide screens it shares
    // the homepage's columns, so the clock starts where the projects do
    <header className="sticky top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 bg-background px-8 py-5 md:relative md:items-baseline md:px-12 md:pt-6 md:pb-5 lg:grid-cols-[minmax(0,38.5fr)_minmax(0,61.5fr)] lg:gap-x-10">
      <a
        href="#main"
        className="absolute top-2 left-8 z-10 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0 md:left-12"
      >
        Skip to content
      </a>
      <Link
        href="/"
        aria-label="Agastya Sharma, home"
        className="flex min-h-10 items-center gap-1.5 justify-self-start text-black transition-colors duration-200 hover:text-custom md:items-baseline md:gap-3"
      >
        {/* The logo of the browser tab, as text so that it is always sharp */}
        <span
          aria-hidden
          className="font-instrumentserif text-3xl leading-none tracking-[-0.03em]"
        >
          AS
        </span>
        {/* On two lines on phones, and no room beside the clock on the smallest */}
        <span className="text-xs leading-tight max-[22.5rem]:hidden md:text-base md:whitespace-nowrap">
          agastya <br className="md:hidden" />
          sharma
        </span>
      </Link>
      <div className="contents lg:flex lg:items-baseline lg:justify-between lg:gap-x-10">
        <Clock />
        <div className="justify-self-end">
          <NavLinks />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
