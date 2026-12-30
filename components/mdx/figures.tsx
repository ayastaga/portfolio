import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Any figure with a caption. Say where the data comes from in the caption. */
export function Figure({
  caption,
  children,
}: {
  caption: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="my-10">
      {children}
      <figcaption className="mt-4 max-w-[44em] text-base leading-snug text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

/** A screenshot in a hairline frame. */
export function Shot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 64rem) 60vw, 90vw"
      className="h-auto w-full border border-foreground/15"
    />
  );
}

/** Steps in order: across on desktop, down on mobile. */
export function Flow({
  steps,
}: {
  steps: { title: string; detail: string }[];
}) {
  return (
    <ol className="grid gap-y-6 md:auto-cols-fr md:grid-flow-col md:gap-x-6">
      {steps.map(({ title, detail }, i) => (
        <li
          key={title}
          className="relative border-l border-foreground pl-5 md:border-t md:border-l-0 md:pt-5 md:pl-0"
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1.5 -left-[5.5px] size-2.5 rounded-full md:-top-[5.5px] md:left-0",
              i === steps.length - 1 ? "bg-custom" : "bg-foreground",
            )}
          />
          <p className="text-lg leading-snug">{title}</p>
          <p className="mt-1 text-base leading-snug text-muted-foreground">
            {detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

interface Bar {
  label: string;
  value: number;
  /** Shown instead of the raw number */
  display?: string;
  accent?: boolean;
}

/** Horizontal bars from zero, each labelled with its value. */
export function Bars({
  groups,
  max,
}: {
  groups: { title: string; bars: Bar[] }[];
  max: number;
}) {
  return (
    <div className="space-y-7">
      {groups.map(({ title, bars }) => (
        <div key={title}>
          <p className="mb-2 text-base">{title}</p>
          <dl className="space-y-1.5">
            {bars.map(({ label, value, display, accent }) => (
              <div
                key={label}
                className="grid grid-cols-[6.5rem_1fr] items-center gap-3 text-base md:grid-cols-[9rem_1fr]"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="flex items-center gap-3 pr-20">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-4 shrink-0 rounded-r-[4px]",
                      accent ? "bg-custom" : "bg-dot",
                    )}
                    style={{ width: `${(value / max) * 100}%` }}
                  />
                  <span className="whitespace-nowrap">
                    {display ?? value}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
