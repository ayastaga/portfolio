import type { ReactNode } from "react";
import TableOfContents from "@/components/TableOfContents";
import type { Heading } from "@/lib/headings";

/** Long-form text with a sticky table of contents, for case studies. */
export default function ArticleBody({
  headings,
  children,
}: {
  headings: Heading[];
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-12 lg:grid-cols-12">
      {headings.length > 2 && (
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-20">
            <TableOfContents headings={headings} />
          </div>
        </aside>
      )}
      <div className="min-w-0 text-lg leading-relaxed lg:col-span-8 lg:col-start-5">
        {children}
      </div>
    </div>
  );
}
