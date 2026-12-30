# agastyasharma.dev

Personal portfolio. Next.js App Router, Tailwind CSS and MDX, fully static.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Where things live

| Path | What it holds |
| --- | --- |
| `lib/projects.ts` | Every project, most important first. The first six are on the homepage |
| `lib/categories.ts` | The filters on the work page |
| `content/work/*.mdx` | The page behind each project |
| `lib/sidebar.ts` | Roles in the homepage column |
| `lib/companies.ts` | Companies that `<CompanyTag>` can mention |
| `lib/quotes.ts` | Navbar thoughts, one picked at random per page load |
| `lib/site.ts` | Contact links, navigation, site metadata |
| `components/figures/` | Evidence figures drawn from project data |
| `components/mdx/` | Components available inside MDX |

## Add a project

1. Add an entry to `projects` in `lib/projects.ts`. Its place in the list is its
   place in the archive, and the first six (`FEATURED_COUNT`) are on the homepage.
2. Write `content/work/<slug>.mdx`, which becomes `/work/<slug>`. The build fails
   without it. With three or more `##` headings, the page gets a table of contents.

`highlights` are optional. Each one needs its conditions (`context`) and a link to
the evidence (`source`).

`media` is the video or image on the card and the page. `cover` replaces it on the
card only. Every frame is 16:10: `position` says what to keep when it crops, and
`backdrop` shows the whole picture on a color instead. Give each video a poster. A video loads only when its card is on screen, but large files
still cost visitors data, so compress new ones:

```bash
ffmpeg -i in.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart public/name.mp4
ffmpeg -ss 5 -i public/name.mp4 -frames:v 1 -q:v 4 public/posters/name.jpg
```

## Mention a company

Add it to `lib/companies.ts` with a small symbol in `public/images/logos` and a pale
tint. Then use `<CompanyTag id="waterloo" />` in any component or MDX file. To show
other text, put it inside: `<CompanyTag id="waterloo">UWaterloo</CompanyTag>`.

The homepage column is in `lib/sidebar.ts`, and uses the same ids.

## Inside MDX

Markdown tables and fenced code with syntax highlighting both work. So do these, without an import:

- `<Figure caption="…">` wraps anything that needs a caption
- `<ProjectFigure slug="…" />` for a figure from `components/figures/index.tsx`
- `<Shot src alt width height />` for a framed screenshot
- `<CompanyTag id="…" />` for a company with its logo
- `<Flow steps={[{ title, detail }]} />` for a pipeline
- `<Bars max groups={[{ title, bars: [{ label, value, display, accent }] }]} />`

## Type

PP Neue Montreal sets everything. Instrument Serif is only for the "agastya"
wordmark, and Tiro Devanagari Hindi for "अगस्त्य शर्मा" in the navbar. Code uses the system monospace font so that it stays aligned.
