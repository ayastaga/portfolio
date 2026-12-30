"use client";

import { useSyncExternalStore } from "react";
import { quotes } from "@/lib/quotes";
import { site } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const everySecond = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};
const never = () => () => {};

let picked: string | undefined;
const pickQuote = () =>
  (picked ??= quotes[Math.floor(Math.random() * quotes.length)]);

/** Toronto time and, where there is room, a random thought. Both take their space before hydration. */
export default function Clock() {
  const time = useSyncExternalStore(
    everySecond,
    () => formatter.format(new Date()),
    () => "",
  );
  const quote = useSyncExternalStore(never, pickQuote, () => "");

  return (
    <div className="min-w-0 text-center text-xs tracking-wider sm:text-sm">
      <p className="whitespace-nowrap uppercase tabular-nums">
        Toronto {time || "--:--:-- --"}
      </p>
      <p className="truncate text-muted-foreground lowercase max-lg:hidden">
        {quote || "\u00a0"}
      </p>
    </div>
  );
}
