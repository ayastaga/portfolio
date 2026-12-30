import Image from "next/image";
import LinkArrow from "@/components/LinkArrow";
import { links } from "@/lib/site";

const word =
  "hobby text-black underline decoration-1 underline-offset-[0.2em] decoration-foreground/40";

function Note({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 20 24"
      className={`hobby-note absolute w-3.5 ${className}`}
    >
      <ellipse cx="6" cy="19" rx="5" ry="4" fill="currentColor" />
      <path
        d="M10 19V3c2 4 7 3 7 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SpinningRecord() {
  return (
    <span aria-hidden className="hobby-pop size-16">
      <svg viewBox="0 0 100 100" className="hobby-record size-full">
        <circle cx="50" cy="50" r="49" fill="#26262b" />
        <g fill="none" stroke="#55555e" strokeWidth="1.5">
          <circle cx="50" cy="50" r="41" />
          <circle cx="50" cy="50" r="33" />
          <circle cx="50" cy="50" r="25" />
        </g>
        <path
          d="M50 50 90 32A44 44 0 0 1 94 52ZM50 50 10 68A44 44 0 0 1 6 48Z"
          fill="#fff"
          opacity="0.22"
        />
        <circle cx="50" cy="50" r="18" fill="#ef6000" />
        <circle cx="61" cy="50" r="3.5" fill="#fff" />
        <circle cx="50" cy="50" r="3" fill="#fff" />
      </svg>
      <Note className="-top-1 -right-3 text-[#a873f0]" />
      <Note className="top-2 -left-4 text-[#49aef5]" />
      <Note className="-top-3 left-6 text-[#f07fb2]" />
    </span>
  );
}

const prints = ["/photo1.jpg", "/photo3.jpg", "/photo5.jpg"];

function FannedPrints() {
  return (
    <span aria-hidden className="hobby-pop h-20 w-16">
      {prints.map((src) => (
        <span
          key={src}
          className="hobby-print absolute inset-0 border border-foreground/15 bg-white p-1 pb-3.5"
        >
          <Image
            src={src}
            alt=""
            width={64}
            height={64}
            className="size-full object-cover"
          />
        </span>
      ))}
    </span>
  );
}

function Rally() {
  return (
    <span aria-hidden className="hobby-pop h-16 w-32">
      <svg viewBox="0 0 128 64" className="size-full overflow-visible">
        <rect width="128" height="64" rx="10" fill="#57c169" />
        <path d="M0 32H128" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
        <path d="M64-3V67" stroke="#fff" strokeWidth="3" />
        <g className="hobby-paddle-left">
          <rect x="1" y="29" width="12" height="6" rx="2" fill="#ffd05a" />
          <ellipse cx="17" cy="32" rx="6" ry="12" fill="#ef6000" />
        </g>
        <g className="hobby-paddle-right">
          <rect x="115" y="29" width="12" height="6" rx="2" fill="#ffd05a" />
          <ellipse cx="111" cy="32" rx="6" ry="12" fill="#a873f0" />
        </g>
        <circle className="hobby-ball" cx="0" cy="0" r="4.5" fill="#fff" />
      </svg>
    </span>
  );
}

/** The Smash Bros. emblem: a disc split by an off-center cross. */
function SmashEmblem() {
  return (
    <span aria-hidden className="hobby-pop size-16">
      <svg viewBox="0 0 100 100" className="hobby-emblem size-full">
        <circle cx="50" cy="50" r="49" fill="#000" />
        <path d="M37 0V100" stroke="#fff" strokeWidth="11" />
        <path d="M0 65H100" stroke="#fff" strokeWidth="7" />
      </svg>
    </span>
  );
}

/** A sentence whose words show a small scene when pointed at. */
export default function Hobbies() {
  return (
    <p className="mt-3 text-base leading-normal text-pretty lg:mt-[0.5em] lg:text-[1em] lg:leading-snug">
      {/* One unbroken line, so the arrows opening in it never rewrap the text */}
      <span className="xl:block xl:whitespace-nowrap">
        i like making{" "}
        <span className="whitespace-nowrap">
          <a
            href={links.soundcloud}
            target="_blank"
            rel="noopener noreferrer"
            className={word}
          >
            music
            <LinkArrow className="link-arrow" />
            <SpinningRecord />
          </a>
          ,
        </span>{" "}
        taking{" "}
        <span className="whitespace-nowrap">
          <a
            href={links.vsco}
            target="_blank"
            rel="noopener noreferrer"
            className={word}
          >
            photos
            <LinkArrow className="link-arrow" />
            <FannedPrints />
          </a>
          ,
        </span>{" "}
        and playing{" "}
        <span className="whitespace-nowrap">
          <span
            className={`${word} cursor-default decoration-dotted [@media(hover:none)]:no-underline`}
          >
            pingpong
            <Rally />
          </span>
          ,
        </span>
      </span>{" "}
      currently busy building a playground for all the things i love. i also
      love playing{" "}
      <span
        className={`${word} cursor-default decoration-dotted [@media(hover:none)]:no-underline`}
      >
        ssbu
        <SmashEmblem />
      </span>{" "}
      & i&apos;m trying to get into the competitive scene :D
    </p>
  );
}
