import type { ReactNode } from "react";
import BackLink from "@/components/BackLink";
import BlurIn from "@/components/BlurIn";

/** "← Work / HybridFox": stays at the top while the page scrolls, except on
    phones, where the navbar does. */
export default function PageBar({
  back,
  backHref,
  title,
  children,
}: {
  /** Label of the back link */
  back: string;
  backHref: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <BlurIn className="z-40 -mx-8 md:sticky md:top-0 flex flex-wrap items-center justify-between gap-x-8 bg-background px-8 py-1 text-lg md:-mx-12 md:px-12">
      <div className="flex min-w-0 items-center gap-2">
        <BackLink href={backHref}>{back}</BackLink>
        <span aria-hidden="true" className="text-foreground/25">
          /
        </span>
        <div className="truncate">{title}</div>
      </div>
      {children}
    </BlurIn>
  );
}
