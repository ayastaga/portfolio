import type { ReactNode } from "react";

export default function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main id="main" className={className}>
      {children}
    </main>
  );
}
