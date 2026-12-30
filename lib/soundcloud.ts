/** The parts used here of https://developers.soundcloud.com/docs/api/html5-widget */

export interface Sound {
  id: number;
  title: string;
  /** Milliseconds */
  duration: number;
  artwork_url: string | null;
  permalink_url: string;
}

export interface Widget {
  bind(event: string, listener: (data: { currentPosition: number }) => void): void;
  unbind(event: string): void;
  play(): void;
  pause(): void;
  skip(index: number): void;
  seekTo(milliseconds: number): void;
  /** Long lists arrive a few at a time; the rest have only an id at first */
  getSounds(callback: (sounds: (Partial<Sound> & { id: number })[]) => void): void;
  getCurrentSoundIndex(callback: (index: number) => void): void;
}

declare global {
  interface Window {
    SC?: { Widget: (iframe: HTMLIFrameElement) => Widget };
  }
}

let api: Promise<void> | null = null;

/** Loads SoundCloud's script once. */
export function loadSoundCloud(): Promise<void> {
  return (api ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://w.soundcloud.com/player/api.js";
    script.onload = () => resolve();
    script.onerror = () => {
      api = null;
      script.remove();
      reject(new Error("SoundCloud did not load"));
    };
    document.head.append(script);
  }));
}

export const widgetUrl = (profile: string) =>
  `https://w.soundcloud.com/player/?${new URLSearchParams({
    url: profile,
    color: "#ef6000",
    auto_play: "false",
    show_teaser: "false",
  })}`;
