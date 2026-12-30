"use client";

import { useRef } from "react";
import Link from "next/link";
import LinkArrow from "@/components/LinkArrow";
import { links, navItems } from "@/lib/site";

const elsewhere = [
  { label: "Email", href: links.email },
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X", href: links.x },
];

export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Open menu"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-3 flex size-12 flex-col items-center justify-center gap-[7px]"
      >
        <span className="h-0.5 w-6 rounded-full bg-current" />
        <span className="h-0.5 w-6 rounded-full bg-current" />
      </button>

      {/* A native modal dialog traps focus and closes on Escape by itself */}
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        data-lenis-prevent
        className="menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background text-black"
      >
        <div className="flex min-h-full flex-col px-8 pt-8 pb-8">
          <div className="flex items-center justify-between">
            <p className="label">menu</p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="relative -mr-3 size-12"
            >
              <span className="absolute top-1/2 left-3 h-0.5 w-6 rotate-45 rounded-full bg-current" />
              <span className="absolute top-1/2 left-3 h-0.5 w-6 -rotate-45 rounded-full bg-current" />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 pt-6">
            <ul className="border-b">
              {navItems.map(({ label, href, external }) => (
                <li key={label} className="border-t">
                  <Link
                    href={href}
                    onClick={close}
                    className="flex items-center justify-between py-4 text-4xl leading-tight tracking-[-0.02em] lowercase"
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {label}
                    {external && <LinkArrow className="size-4" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-x-6 pt-8 text-muted-foreground">
            {elsewhere.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="block py-3">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  );
}
