"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  loadSoundCloud,
  widgetUrl,
  type Sound,
  type Widget,
} from "@/lib/soundcloud";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The arm's angle over the first groove and over the last one, in degrees. */
const ARM = { start: 25, end: 45 };
/** How long a browser gets to start the sound before the visitor is asked to. */
const PATIENCE = 5000;

const time = (milliseconds: number) => {
  const seconds = Math.floor(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

function Turntable({
  artwork,
  playing,
  progress,
}: {
  artwork?: string | null;
  playing: boolean;
  /** From 0 to 1, or null while the arm rests */
  progress: number | null;
}) {
  const angle =
    progress === null ? 0 : ARM.start + (ARM.end - ARM.start) * progress;
  return (
    <svg viewBox="0 0 160 120" aria-hidden className="block w-full">
      <g
        className="vinyl"
        style={{ animationPlayState: playing ? "running" : "paused" }}
      >
        <circle cx="66" cy="60" r="50" fill="#26262b" />
        <g fill="none" stroke="#55555e" strokeWidth="0.6">
          <circle cx="66" cy="60" r="44" />
          <circle cx="66" cy="60" r="37" />
          <circle cx="66" cy="60" r="30" />
        </g>
        <path
          d="M66 60 107 41A45 45 0 0 1 111 62ZM66 60 25 79A45 45 0 0 1 21 58Z"
          fill="#fff"
          opacity="0.16"
        />
        <circle cx="66" cy="60" r="18" fill="#ef6000" />
        {artwork && (
          <image
            href={artwork.replace("-large.", "-t300x300.")}
            x="48"
            y="42"
            width="36"
            height="36"
            style={{ clipPath: "circle(50%)" }}
          />
        )}
        <circle cx="66" cy="60" r="1.8" fill="#fff" />
      </g>
      <g
        className="tonearm"
        style={{ rotate: `${angle}deg` } as CSSProperties}
      >
        <path d="M134 14V80" stroke="#9b9ba1" strokeWidth="2.2" />
        <rect x="131" y="78" width="6" height="11" rx="1" fill="#26262b" />
        <rect x="130" y="9" width="8" height="8" rx="1" fill="#26262b" />
      </g>
      <circle cx="134" cy="22" r="6" fill="#26262b" />
      <circle cx="134" cy="22" r="2" fill="#9b9ba1" />
    </svg>
  );
}

const control =
  "min-h-11 cursor-pointer text-sm tracking-wider uppercase transition-colors duration-200 hover:text-custom disabled:pointer-events-none disabled:opacity-40";

/**
 * Plays my SoundCloud on a record player. SoundCloud's own player does the work
 * out of sight, and lists whatever is on the profile. It comes into view if the
 * browser only lets a click inside it start the sound.
 */
export default function VinylPlayer() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const widgetRef = useRef<Widget | null>(null);
  const patience = useRef(0);
  /** SoundCloud resumes a song where it was left; choosing one starts it over */
  const rewind = useRef(false);

  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [sounds, setSounds] = useState<Sound[]>([]);
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let live = true;
    let widget: Widget | null = null;
    let retry = 0;

    const list = (attempt = 0) =>
      widget?.getSounds((found) => {
        if (!live) return;
        const complete = found.filter((sound): sound is Sound => !!sound.title);
        if (complete.length < found.length && attempt < 20) {
          retry = window.setTimeout(() => list(attempt + 1), 300);
          return;
        }
        setSounds(complete);
        setStatus(complete.length ? "ready" : "failed");
      });

    loadSoundCloud()
      .then(() => {
        const iframe = iframeRef.current;
        if (!live || !iframe || !window.SC) return;
        iframe.src = widgetUrl(links.soundcloud);
        widget = window.SC.Widget(iframe);
        widgetRef.current = widget;
        widget.bind("ready", () => list());
        widget.bind("play", () => {
          if (!live) return;
          window.clearTimeout(patience.current);
          setPlaying(true);
          setStarted(true);
          if (rewind.current) widget?.seekTo(0);
          rewind.current = false;
          widget?.getCurrentSoundIndex((current) => live && setIndex(current));
        });
        widget.bind("pause", () => live && setPlaying(false));
        widget.bind("finish", () => live && setPlaying(false));
        widget.bind(
          "playProgress",
          ({ currentPosition }) => live && setPosition(currentPosition),
        );
      })
      .catch(() => live && setStatus("failed"));

    return () => {
      live = false;
      window.clearTimeout(retry);
      window.clearTimeout(patience.current);
      // Its frame has left the page by now, so messages to it, even to unbind,
      // would throw
      widget = null;
      widgetRef.current = null;
    };
  }, []);

  const start = () => {
    widgetRef.current?.play();
    window.clearTimeout(patience.current);
    if (!started)
      patience.current = window.setTimeout(() => setBlocked(true), PATIENCE);
  };
  const toggle = () => (playing ? widgetRef.current?.pause() : start());
  const choose = (next: number) => {
    if (next === index && started) return toggle();
    setIndex(next);
    setPosition(0);
    rewind.current = true;
    widgetRef.current?.skip(next);
    start();
  };

  const ready = status === "ready";
  const sound = sounds[index];
  const duration = sound?.duration ?? 0;
  const step = (by: number) =>
    choose((index + by + sounds.length) % sounds.length);

  return (
    <div className="grid gap-x-12 gap-y-4 md:max-lg:grid-cols-2">
      <div className="relative">
        <button
          type="button"
          disabled={!ready}
          onClick={toggle}
          aria-label={
            sound ? `${playing ? "Pause" : "Play"} ${sound.title}` : "Play"
          }
          className="block w-full cursor-pointer border bg-foreground/[0.03] disabled:cursor-default"
        >
          <Turntable
            artwork={sound?.artwork_url}
            playing={playing}
            progress={
              started && duration ? Math.min(1, position / duration) : null
            }
          />
        </button>

        <div className="mt-3 flex items-baseline justify-between gap-4">
          <p className="truncate text-black">
            {sound ? (
              <a
                href={sound.permalink_url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-custom"
              >
                {sound.title}
              </a>
            ) : status === "failed" ? (
              "soundcloud isn't answering"
            ) : (
              "finding the records…"
            )}
          </p>
          {ready && (
            <p className="label shrink-0">
              {time(position)} / {time(duration)}
            </p>
          )}
        </div>

        <input
          type="range"
          aria-label="Position in the song"
          aria-valuetext={`${time(position)} of ${time(duration)}`}
          min={0}
          max={duration || 1}
          step={1000}
          value={Math.min(position, duration)}
          disabled={!started}
          onChange={(event) => {
            const next = Number(event.target.value);
            setPosition(next);
            widgetRef.current?.seekTo(next);
          }}
          className="groove mt-1 block w-full"
          style={
            {
              "--played": `${duration ? (position / duration) * 100 : 0}%`,
            } as CSSProperties
          }
        />

        <div className="flex gap-6">
          <button
            type="button"
            disabled={!ready}
            onClick={() => step(-1)}
            className={control}
          >
            Prev
          </button>
          {/* As wide as its longer word, so "next" stays put */}
          <button
            type="button"
            disabled={!ready}
            onClick={toggle}
            className={cn(control, "w-[4.2em] text-left text-black")}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={() => step(1)}
            className={control}
          >
            Next
          </button>
        </div>

        {blocked && !started && (
          <p className="mt-1 text-sm">
            your browser wants you to press play in here:
          </p>
        )}
        <iframe
          ref={iframeRef}
          title="SoundCloud player"
          allow="autoplay; encrypted-media"
          {...(blocked && !started
            ? { className: "mt-2 h-40 w-full" }
            : {
                "aria-hidden": true,
                tabIndex: -1,
                // Full size, as its waveform fails to draw in less
                className:
                  "pointer-events-none absolute top-0 left-0 -z-10 h-40 w-full opacity-0",
              })}
        />
      </div>

      {ready && (
        <ol className="divide-y border-y md:max-lg:self-start">
          {sounds.map(({ id, title, duration }, i) => (
            <li key={id}>
              <button
                type="button"
                aria-current={i === index ? "true" : undefined}
                onClick={() => choose(i)}
                className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-4 text-left text-[0.9375rem] leading-snug transition-colors duration-200 hover:text-custom aria-[current]:text-black"
              >
                <span className="flex min-w-0 items-center gap-2">
                  {i === index && (
                    <span
                      aria-hidden
                      className="size-1.5 shrink-0 rounded-full bg-custom"
                    />
                  )}
                  <span className="truncate">{title}</span>
                </span>
                <span className="label shrink-0">{time(duration)}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
