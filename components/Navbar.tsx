import Clock from "@/components/Clock";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

export default function Navbar() {
  return (
    // Stays in reach on phones, where pages are long
    <header className="sticky top-0 z-50 flex items-center justify-between gap-6 bg-background px-8 py-5 md:relative md:px-12 md:py-8">
      <a
        href="#main"
        className="absolute top-2 left-8 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0 md:left-12"
      >
        Skip to content
      </a>
      <Clock />
      <NavLinks />
      <MobileMenu />
    </header>
  );
}
