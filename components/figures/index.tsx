import Image from "next/image";
import type { ReactNode } from "react";
import DotLattice, { type Mark } from "@/components/figures/DotLattice";
import { cn } from "@/lib/utils";

/*
 * Evidence figures, used in MDX as <ProjectFigure slug="…" />. Every one is
 * drawn from data or text in the project's repo.
 */

function Key({ mark, children }: { mark: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden="true" className={cn("size-2.5 rounded-full", mark)} />
      {children}
    </li>
  );
}

const keyList =
  "flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] leading-snug text-muted-foreground";

/**
 * Position of each differing output among the 1,450 in-region pairs, in run
 * order, recomputed from results/rows in tinyaya-l2thinker-optimization.
 */
const DIVERGENT_OUTPUTS = [175, 181, 375, 381, 453, 929, 933, 1171];

function IdenticalOutputs() {
  return (
    <div className="flex h-full flex-col justify-between gap-4 p-[6%]">
      <DotLattice
        count={1450}
        columns={50}
        marks={DIVERGENT_OUTPUTS.map((index) => ({ index, kind: "accent" }))}
        markRadius={0.62}
        label="1,450 dots, one per paired output, in the order they ran. Eight are orange, marking the outputs that differ after trimming."
        className="min-h-0 w-full flex-1"
      />
      <ul className={keyList}>
        <Key mark="bg-dot">1,442 outputs identical after the trim</Key>
        <Key mark="bg-custom">8 differ</Key>
      </ul>
    </div>
  );
}

const PAIRS = { unchanged: 160, lost: 35, gained: 21, other: 3 };

function JudgeFlips() {
  const kinds: Mark["kind"][] = [
    ...Array(PAIRS.lost).fill("accent"),
    ...Array(PAIRS.gained).fill("ink"),
    ...Array(PAIRS.other).fill("ring"),
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-4 p-[6%]">
      <DotLattice
        count={219}
        columns={20}
        marks={kinds.map((kind, i) => ({ index: PAIRS.unchanged + i, kind }))}
        label="219 dots, one per response pair the AI judge said had changed. By hand: 160 unchanged, 35 lost a refusal, 21 gained one, 3 changed in another way."
        className="min-h-0 w-full flex-1"
      />
      <ul className={keyList}>
        <Key mark="bg-dot">160 unchanged by hand</Key>
        <Key mark="bg-custom">35 refusals lost</Key>
        <Key mark="bg-foreground">21 gained</Key>
        <Key mark="border-[1.5px] border-foreground">3 other</Key>
      </ul>
    </div>
  );
}

const ENGINES = [
  { name: "Gecko", src: "/work/hybridfox/gecko.png" },
  { name: "Blink", src: "/work/hybridfox/blink.png" },
  { name: "WebKit", src: "/work/hybridfox/webkit.png" },
];
const screenshot = {
  alt: "",
  width: 1280,
  height: 800,
  className: "absolute top-0 left-0 h-auto max-w-none",
};

/**
 * One Firefox window whose page area is split between the engines. The toolbar
 * is the top 84 px of a screenshot; each page is the left 420 px of its own.
 */
function EngineSplit() {
  return (
    <div
      role="img"
      aria-label="One browser tab shown in Gecko, Blink and WebKit side by side. All three pages say: signed in as alice."
      className="flex h-full flex-col"
    >
      <div className="relative aspect-[1280/84] overflow-hidden">
        <Image
          {...screenshot}
          alt=""
          src={ENGINES[0].src}
          sizes="(min-width: 48rem) 45vw, 90vw"
          className={cn(screenshot.className, "w-full")}
        />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-0.5">
        {ENGINES.map(({ name, src }) => (
          // The background continues the test page's own colour
          <div key={name} className="relative overflow-hidden bg-[#e6f3ea]">
            <Image
              {...screenshot}
              alt=""
              src={src}
              sizes="(min-width: 48rem) 140vw, 280vw"
              className={cn(
                screenshot.className,
                "w-[305%] -translate-y-[10.75%]",
              )}
            />
            <p className="absolute bottom-[5%] left-[7%] text-[clamp(1.25rem,6.5cqi,3rem)] leading-none tracking-[-0.02em]">
              {name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The case from tests/composer.test.ts in the Lifeline repo, word for word. */
function ClaimCheck() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-[6%]">
      <p className="text-[clamp(1.125rem,6.2cqi,3rem)] leading-[1.2] tracking-[-0.015em]">
        The grant is $240 a year.{" "}
        <del className="text-muted-foreground decoration-custom decoration-[0.12em]">
          Over 18 years that is $4,320!
        </del>{" "}
        <ins className="no-underline">
          For the exact figure, see the official page linked below.
        </ins>{" "}
        Open an RESP soon.
      </p>
      <ul className={keyList}>
        <Key mark="bg-foreground">$240 came from the calculator</Key>
        <Key mark="bg-custom">$4,320 was the model&apos;s own arithmetic</Key>
      </ul>
    </div>
  );
}

const figures: Record<string, () => ReactNode> = {
  "tinyaya-l2thinker": IdenticalOutputs,
  hybridfox: EngineSplit,
  "tinyaya-quantization-safety": JudgeFlips,
  lifeline: ClaimCheck,
};

export default function ProjectFigure({ slug }: { slug: string }) {
  const Figure = figures[slug];
  if (!Figure) throw new Error(`No figure for "${slug}"`);
  return (
    <div className="@container aspect-[3/2] max-w-3xl overflow-hidden border border-foreground/15 bg-background">
      <Figure />
    </div>
  );
}
