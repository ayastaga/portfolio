import { ViewTransition, type ReactNode } from "react";

/** A page between the navbar and footer. The old one fades out as the next rises
    in; see "Page changes" in globals.css. */
export default function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main" className={className}>
        {children}
      </main>
    </ViewTransition>
  );
}
