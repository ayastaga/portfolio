import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Sharpens into view when its page opens. `step` sets its turn in the sequence. */
export default function BlurIn({
  step = 0,
  className,
  style,
  ...props
}: ComponentPropsWithoutRef<"div"> & { step?: number }) {
  return (
    <div
      className={cn("blur-in", className)}
      style={{ "--step": step, ...style } as CSSProperties}
      {...props}
    />
  );
}
