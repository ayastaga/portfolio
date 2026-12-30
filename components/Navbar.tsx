import Link from "next/link";
import { Tiro_Devanagari_Hindi } from "next/font/google";
import Clock from "@/components/Clock";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

/** Only for the name in the corner; no other font here has Devanagari. */
const devanagari = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari"],
});

export default function Navbar() {
  return (
    // Stays in reach on phones, where pages are long
    <header className="sticky top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 bg-background px-8 py-5 md:relative md:items-baseline md:gap-x-4 md:px-12 md:py-8">
      <a
        href="#main"
        className="absolute top-2 left-8 z-10 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0 md:left-12"
      >
        Skip to content
      </a>
      <Link
        href="/"
        aria-label="अगस्त्य शर्मा, home"
        className={`${devanagari.className} flex min-h-10 items-center justify-self-start text-lg leading-[1.15] md:whitespace-nowrap text-black transition-colors duration-200 hover:text-custom md:text-2xl`}
      >
        {/* On two lines on phones, beside the clock */}
        <span lang="hi">
          अगस्त्य <br className="md:hidden" />
          शर्मा
        </span>
      </Link>
      <Clock />
      <div className="justify-self-end">
        <NavLinks />
        <MobileMenu />
      </div>
    </header>
  );
}
