# Rick Ren — the map

Live site: <https://rickren23.github.io/rick-ren-hub/>

A single-page hub in a mathematical key. The home page opens with the hero and
then puts all **twelve** map destinations in one visible index — plus a
prominent **About preview** in the hero, for thirteen visible links in total. No
link only leads to another index, and there is no hidden navigation layer. The same page carries
the `log z` Riemann surface and the text-free Atlas of four moving forms; the
essay, gallery, about, contact and archive routes remain available as direct
links from the map. Built as a fully static site so it can live on GitHub Pages
or any plain file host.

## Stack

- Next.js 16.5 (App Router) with `output: "export"`
- React 19.3 and TypeScript (strict)
- Plain CSS with custom properties; no UI framework
- Markdown essays via `gray-matter`, `react-markdown`, `remark-gfm`, `rehype-highlight`, and `rehype-slug`
- Fonts: Newsreader and Instrument Sans, self-hosted with Fontsource
- Three.js 0.187, dynamically imported for the Riemann surface and the Atlas scenes

## Local development

Requirements: Node.js 24+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build and preview

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `out/` and runs
`scripts/postbuild.mjs`, which creates the RSC payload aliases needed by
client-side navigation in a static export. `npm run preview` (or `npm start`)
serves `out/` at <http://127.0.0.1:4173> with no extra dependencies.

Useful checks:

```bash
npm run typecheck
```

The Playwright smoke test expects Chrome and a local copy of `playwright-core`:

```bash
npm install --prefix .tmp/pw --cache .npm-cache --no-audit --no-fund --no-save playwright-core@1.65.2
npm run smoke
```

It checks that the home page exposes at most fifteen links (currently thirteen:
twelve in the map plus the hero About preview), that every map link points
straight at its destination, that the header and footer add no navigation links
and the hero adds only the About preview, theme switch, search, the 3D Riemann surface
(render, orbit, pause/play, reset, reduced-motion start state), the four home-page
Atlas WebGL scenes and their no-copy rules, gallery lightbox, topology figures,
reduced motion, and horizontal overflow at 1440 / 768 / 390 / 320 px.
Screenshots and `report.json` are written to `screenshots/`.

## Project map

```text
src/app/          routes, layout, global CSS, metadata, sitemap, robots
src/components/   header, footer, hero, search, theme, photos, book-keeping
src/components/riemann/  log z Riemann surface
src/components/atlas/    four scene builders and shared WebGL stage
src/content/      site config, essays, photo credits, Riemann copy
src/lib/          posts, search, moon phase, asset paths, shared types
scripts/          static server, smoke test, RSC aliases, asset generators
public/           images, OG card, favicon, .nojekyll
```

## Editing content

- **Site identity and URLs:** `src/content/site.ts`
- **The home map:** all twelve direct links (notebook, three note excerpts, four
  essays, gallery, GitHub, about, contact), their order, and their group copy
  live in `src/components/HubIndex.tsx`. Keep the rendered link count at
  fifteen or fewer. A new direct link needs a row there, not a menu entry.
- **Hero:** a static title, tagline, current study, a non-interactive pointer
  down to the map, and one prominent About preview card linking to `/about/`.
  The card is the only hero link; keep the total at fifteen or fewer. Edit it in
  `src/components/Hero.tsx`.
- **Header and footer:** only search, theme and the home wordmark. Keep navigation
  out of them so the map stays the single source of truth.
- **Essays:** add a Markdown file to `src/content/writing/`. Frontmatter needs
  `title`, `description`, `date`, and `tags`; an optional Chinese epigraph can
  be included in the body.
- **Notebook previews:** edit the curated excerpts in `src/content/notes.ts`.
  These power the `/notes/` readers, related entries, and search.
  Excerpts are stored locally; editing the separate Quartz notebook does not
  automatically update them. The current selection is Egoroff's theorem
  (MAT357), normed spaces and compactness (MAT158), and the diffeomorphism
  decomposition of GL(n) (MAT158). Keep source and section URLs accurate.
- **Gallery:** edit `src/content/gallery.ts`; current files live in
  `public/images/gallery/`. Run `python scripts/generate_gallery.py` to regenerate
  mathematical renderings, or `python scripts/fetch_gallery_photos.py` to fetch
  the two credited photographs. Both scripts need Pillow; geometry also needs
  NumPy. The old `/photos/` route remains an alias of `/gallery/` for bookmarks.
- **Riemann surface:** `src/components/riemann/RiemannSurface.tsx` renders the
  helicoid `w = log z` over 2.5 turns with Three.js as a full-width visual, with
  no explanatory prose. Drag or use the arrow keys to orbit, and use the
  on-canvas buttons to pause or reset. The canvas alt text lives in
  `src/content/riemann.ts`. It has no generated image asset; if WebGL is
  unavailable it falls back to a short text panel.
- **Atlas:** the home page's `#atlas` section is a text-free visual sequence of
  the Hopf fibration, a Calabi–Yau quintic slice, the Klein bottle, and Enneper's
  minimal surface, placed directly after the Riemann surface. `AtlasGallery.tsx`
  lists the four scenes and their notations; each geometry is in
  `src/components/atlas/builders/`, and `AtlasCanvas.tsx` owns the shared
  renderer, lazy initialization, orbit controls, pause-on-offscreen behavior,
  reduced-motion handling, and cleanup. The formulas are rendered as visual
  marks, not prose. The old `/atlas/` URL redirects to `/#atlas`.
- **Contact:** no email address or mail form is displayed. The contact page
  links to the public notebook and GitHub, configured in `src/content/site.ts`.
- **About:** the academic profile lives in `src/content/academics.ts`: current
  research, papers in preparation, the awaiting DRP, education and IBDP
  coursework, languages and tools, and broader mathematical and CS interests.
  Edit the data there; the page renders research groups, education cards, and
  interest columns from it.

### Regenerating the ζ(s) gallery image

The checked-in image and JSON are enough to build. To regenerate them:

```bash
python -m pip install --target .pydeps "mpmath>=1.3.0"
PYTHONPATH=.pydeps python scripts/generate_zeta.py
```

The default render is 720×720 with six workers. If the environment blocks
worker processes, use `--workers 1`; the script also falls back to sequential
rendering automatically.

## Deployment

### Vercel

Import the repository, keep the detected Next.js settings, and use
`npm run build`. The project exports to `out/`; Vercel serves the static output.
Set `NEXT_PUBLIC_BASE_PATH` only for a subpath deployment — leave it empty for a
custom domain or a root deployment.

### Any static host

Run `npm run build`, then upload the **contents of `out/`**. Keep the
`trailingSlash` layout (directory URLs end in `/`) and configure `404.html` as
the not-found page. No Node server is required; `scripts/serve.mjs` is only a
local convenience.

### GitHub Pages

This copy is published separately at <https://rickren23.github.io/rick-ren-hub/>,
served from its own `gh-pages` branch. The original site at
<https://rickren23.github.io/rick-ren-site/> is intentionally untouched. To
rebuild this copy's branch:

```bash
# macOS / Linux
NEXT_PUBLIC_BASE_PATH=/rick-ren-hub npm run build

# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/rick-ren-hub"; npm run build
```

Then publish the **contents of `out/`** to `gh-pages`. The build includes
`public/.nojekyll`, so the `_next` directory is served. The checked-in
`siteConfig.url` already points at this project site. For a custom domain or a
root site, leave `NEXT_PUBLIC_BASE_PATH` unset and update `siteConfig.url`.

## Before making it yours

- The site URL is already set for GitHub Pages. Update the hub/GitHub links
  in `siteConfig` if those locations change.
- Add real social links to `siteConfig.socials` (currently empty).
- Keep the Commons photo credits and license links accurate; replace the photos
  with your own work whenever you prefer.
- Replace or add your own writing; the four included essays are original sample
  copy and can be deleted.
- Update `CREDITS.md` if you change any third-party asset.

## Notes

- Interactive components include the theme panel, search, starfield,
  clock/moon, gallery, notebook readers, reading progress, the Riemann surface,
  and the Atlas WebGL sequence. The home page itself is a single scroll:
  hero → the map → Riemann surface → Atlas → coda.
- The night/day/blue-hour themes persist in `localStorage` under `rr-theme`.
- Motion respects `prefers-reduced-motion`; the starfield becomes a still field
  and reveals stay visible.
