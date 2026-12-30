"use client";

import { useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { jumpTo } from "@/lib/scroll";

/** Pages that list projects. Coming back to one finds it as it was left. */
const LISTS = ["/", "/work"];
const scrollKey = (path: string) => `scroll:${path}`;

let currentPath: string | null = null;
let popped = false;

/**
 * Opens pages at the top, and lists of projects where the visitor left them.
 * Rendered once, in the layout.
 */
export function RouteMemory() {
  const pathname = usePathname();

  useEffect(() => {
    const handlePop = () => (popped = location.pathname !== currentPath);
    // Saved on the click, since the scroll has already changed once the route has
    const handleClick = (event: MouseEvent) => {
      const { pathname } = location;
      if (!LISTS.includes(pathname)) return;
      const link = (event.target as Element).closest?.("a");
      if (link && new URL(link.href, location.href).pathname !== pathname)
        sessionStorage.setItem(scrollKey(pathname), String(window.scrollY));
    };
    window.addEventListener("popstate", handlePop);
    document.addEventListener("click", handleClick, true);
    return () => {
      window.removeEventListener("popstate", handlePop);
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  // Before the new page is drawn, so that it fades in where it will stay
  useLayoutEffect(() => {
    if (pathname === currentPath) return;
    // A link to a section goes there, but "back" returns even to "/#work"
    if (currentPath !== null)
      document.documentElement.dataset.navigated = popped ? "history" : "link";
    if (currentPath !== null && (popped || !location.hash)) {
      const returning = popped || currentPath.startsWith("/work/");
      jumpTo(
        returning && LISTS.includes(pathname)
          ? Number(sessionStorage.getItem(scrollKey(pathname)))
          : 0,
      );
    }
    popped = false;
    currentPath = pathname;
  }, [pathname]);

  return null;
}

export default function BackLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="group/back -ml-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 text-muted-foreground transition-colors duration-200 hover:text-custom"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-5 transition-transform duration-200 group-hover/back:-translate-x-1"
      />
      {children}
    </Link>
  );
}
