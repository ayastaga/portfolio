"use client";

import { useEffect, type ComponentProps, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { jumpTo } from "@/lib/scroll";

const HOME = "/";
/** Where the homepage was scrolled when the visitor left it. */
const SCROLL_KEY = "home-scroll";

/** How the current page was reached, if it was by a link on this site. */
let arrival: { from: string; historyLength: number } | null = null;
let currentPath: string | null = null;
let popped = false;

/**
 * Opens projects at the top, and the homepage where the visitor left it.
 * Rendered once, in the layout.
 */
export function RouteMemory() {
  const pathname = usePathname();

  useEffect(() => {
    const handlePop = () => (popped = location.pathname !== currentPath);
    // Saved on the click, since the scroll has already changed once the route has
    const handleClick = (event: globalThis.MouseEvent) => {
      if (location.pathname !== HOME) return;
      const link = (event.target as Element).closest?.("a");
      if (link && new URL(link.href, location.href).pathname !== HOME)
        sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    };
    window.addEventListener("popstate", handlePop);
    document.addEventListener("click", handleClick, true);
    return () => {
      window.removeEventListener("popstate", handlePop);
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  useEffect(() => {
    if (pathname === currentPath) return;
    // A link to a section goes there, but "back" returns even to "/#work"
    if (currentPath !== null && (popped || !location.hash))
      jumpTo(
        pathname === HOME ? Number(sessionStorage.getItem(SCROLL_KEY)) : 0,
      );
    // After the browser's own back or forward, the previous entry is unknown
    arrival =
      currentPath && !popped
        ? { from: currentPath, historyLength: history.length }
        : null;
    popped = false;
    currentPath = pathname;
  }, [pathname]);

  return null;
}

/**
 * Returns to the homepage where the visitor left it. For those who have not
 * been there, a plain link to the projects.
 */
export function ReturnLink(
  props: Omit<ComponentProps<typeof Link>, "href" | "onClick">,
) {
  const router = useRouter();

  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    if (sessionStorage.getItem(SCROLL_KEY) === null) return;
    event.preventDefault();
    if (arrival?.from === HOME && arrival.historyLength === history.length)
      router.back();
    else router.push(HOME);
  };

  return <Link {...props} href="/#work" onClick={handleClick} />;
}

export default function BackLink({ children }: { children: string }) {
  return (
    <ReturnLink className="group/back -ml-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 text-muted-foreground transition-colors duration-200 hover:text-custom">
      <ArrowLeft
        aria-hidden="true"
        className="size-5 transition-transform duration-200 group-hover/back:-translate-x-1"
      />
      {children}
    </ReturnLink>
  );
}
