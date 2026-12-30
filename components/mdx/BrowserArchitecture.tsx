/** How HybridFox is put together, from docs/details.md in its repo. */

const engines = [
  {
    name: "chromium-host",
    detail: "C++ on CEF. Blink pages as X11 child windows.",
    cookies: "Polled for cookie changes once a second",
  },
  {
    name: "webkit-host",
    detail: "C on WebKitGTK. One web view in a GtkPlug per tab.",
    cookies: "Reports cookie changes as they happen",
  },
];

export function BrowserArchitecture() {
  return (
    <div className="text-base leading-snug">
      <div className="border border-foreground p-5">
        <p className="text-lg">Firefox, unmodified official build</p>
        <p className="mt-1 max-w-[42em] text-muted-foreground">
          Gecko, the tab strip, address bar, history and the master cookie jar.
          Autoconfig loads the HybridFox shell script into each window.
        </p>
      </div>
      <div className="grid md:grid-cols-2 md:gap-6">
        {engines.map(({ name, detail, cookies }) => (
          <div key={name}>
            <div className="ml-5 border-l border-custom py-4 pl-4 text-muted-foreground">
              <p>
                <span className="text-foreground">Down:</span> create, navigate,
                move, focus; cookies pushed at once
              </p>
              <p className="mt-1">
                <span className="text-foreground">Up:</span> title, URL, loading,
                shortcuts, requests to check
              </p>
            </div>
            <div className="border border-foreground/30 p-5">
              <p className="text-lg">{name}</p>
              <p className="mt-1 text-muted-foreground">{detail}</p>
              <p className="mt-1 text-muted-foreground">{cookies}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
