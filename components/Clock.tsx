"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
});

const everySecond = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};

/** The time in Toronto, by its airport code. Takes its space before hydration. */
export default function Clock() {
  const time = useSyncExternalStore(
    everySecond,
    () => formatter.format(new Date()),
    () => "--:--",
  );

  return (
    <p className="font-mono text-xs whitespace-nowrap text-muted-foreground md:text-[0.8125rem]">
      <abbr title="Toronto" className="no-underline">
        YYZ
      </abbr>{" "}
      {time}
    </p>
  );
}
