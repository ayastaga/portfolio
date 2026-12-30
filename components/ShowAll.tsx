"use client";

import { useState, type ReactNode } from "react";

/** Kept between visits to the page, so that returning finds the same list. */
let opened = false;

/**
 * Phones start with a short list and a button for the rest. Children hide what
 * is extra with `max-md:group-data-[all=false]/list:hidden`.
 */
export default function ShowAll({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  const [all, setAll] = useState(() => opened);

  return (
    <div data-all={all} className="group/list">
      {children}
      {!all && (
        <button
          type="button"
          onClick={() => {
            opened = true;
            setAll(true);
          }}
          className="mt-10 flex w-full items-center justify-between border-y py-4 text-lg text-black md:hidden"
        >
          all {count} projects
          <span aria-hidden>+</span>
        </button>
      )}
    </div>
  );
}
