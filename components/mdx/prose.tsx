import type { ComponentProps } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const measure = "max-w-[38em]";

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  const className =
    "text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-custom hover:decoration-custom";
  if (/^https?:/.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...props}>
      {children}
    </Link>
  );
}

export const proseComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2
      {...props}
      className="mt-20 mb-5 scroll-mt-28 md:scroll-mt-24 text-3xl leading-tight tracking-[-0.01em] first:mt-0 md:text-4xl"
    />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3
      {...props}
      className="mt-10 mb-3 scroll-mt-28 md:scroll-mt-24 text-xl leading-snug md:text-2xl"
    />
  ),
  p: (props: ComponentProps<"p">) => (
    <p {...props} className={cn("my-4 text-pretty", measure)} />
  ),
  a: Anchor,
  ul: (props: ComponentProps<"ul">) => (
    <ul
      {...props}
      className={cn("my-4 list-disc space-y-2 pl-5 marker:text-custom", measure)}
    />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol
      {...props}
      className={cn(
        "my-4 list-decimal space-y-2 pl-6 marker:text-muted-foreground",
        measure,
      )}
    />
  ),
  // Only one weight of PP Neue Montreal is loaded, so nothing is bolded
  strong: (props: ComponentProps<"strong">) => (
    <strong {...props} className="font-normal text-foreground" />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      {...props}
      className="my-8 max-w-[28em] text-2xl leading-snug tracking-[-0.01em] [&_p]:my-0"
    />
  ),
  hr: () => <hr className="my-14" />,
  table: (props: ComponentProps<"table">) => (
    // Focusable, so that a wide table can be scrolled from the keyboard
    <div
      tabIndex={0}
      role="group"
      aria-label="Table"
      className="my-8 overflow-x-auto"
    >
      <table
        {...props}
        className="w-full border-collapse text-left text-base has-[th:nth-child(4)]:min-w-[34rem]"
      />
    </div>
  ),
  th: (props: ComponentProps<"th">) => (
    <th
      {...props}
      className="border-b border-foreground py-2.5 pr-6 align-bottom font-normal text-muted-foreground"
    />
  ),
  td: (props: ComponentProps<"td">) => (
    <td {...props} className="border-b py-2.5 pr-6 align-top" />
  ),
  // Inline code; blocks are styled by <pre>
  code: (props: ComponentProps<"code">) => (
    <code {...props} className={cn("font-mono text-[0.86em]", props.className)} />
  ),
  pre: (props: ComponentProps<"pre">) => (
    <pre
      {...props}
      className="prose-code my-6 overflow-x-auto border p-5 text-[0.9375rem] leading-relaxed"
    />
  ),
};
