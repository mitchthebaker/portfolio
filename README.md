# mitchelbaker.com

Personal site for Mitchel Baker, full-stack software engineer. A static React + TypeScript app built with [Vite](https://vite.dev) and hosted on [Cloudflare Pages](https://pages.cloudflare.com). There is no server, no Docker, and nothing to keep running.

**Design:** an old-school 8-bit look. Pixel fonts ([Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) for headings and buttons, [VT323](https://fonts.google.com/specimen/VT323) for reading text), a small fixed palette, notched pixel frames and hand-drawn sprites (`src/lib/sprites.ts`). The top of the page is a title screen over a generated night-time city skyline, with a "Player 1" card. Experience comes first: each role is a card with highlights, stack and a screenshot. Photos are a small section near the end; each one sharpens from coarse pixels to the real image as it scrolls in. Animation is stepped, like old hardware, and everything stops for visitors who prefer reduced motion.

## Local development

Requires Node 22.12 or newer (`.node-version` pins 22).

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
npm run lint
```

## Editing content

All copy and links live in **`src/content.ts`**: statement, about, work history, projects, photos and contact links. Entries marked `TODO` are placeholders to replace before merging to `main`. In the statement and about text, `*words*` are picked out in gold.

```
src/
  content.ts          ← edit this
  sections/           Hero, Band, About, Experience, Projects, Photos, Contact
  components/         Nav, Sprite, Skyline, SectionHeader, Clock, RichText
  lib/sprites.ts      pixel art for the icons, one string per row
  lib/scroll.ts       in-page link handling
  assets/             photos, work + project screenshots (all pre-compressed)
  assets/pixel/       the pixel portrait and low-res photo copies
  styles.css
public/
  _headers            Cloudflare Pages response headers (caching, security)
  404.html            served by Pages for unknown paths
  fonts/              the two pixel fonts, for 404.html
  og.jpg              link-preview image
```

Media in `src/assets` was resized and stripped of EXIF/GPS metadata (camera settings are copied into `content.ts` by hand). If you add photos, do the same, e.g.:

```sh
convert input.jpg -auto-orient -strip -resize 1600x -quality 78 src/assets/photos/name.webp
```

Each photo also has two tiny copies it sharpens through, and the portrait is a 40 × 40 pixel version of a headshot (both drawn scaled up with `image-rendering: pixelated`):

```sh
convert src/assets/photos/name.webp -resize 30x20^ -gravity center -extent 30x20 +dither -colors 16 -strip PNG8:src/assets/pixel/name-1.png
convert src/assets/photos/name.webp -resize 75x50^ -gravity center -extent 75x50 +dither -colors 32 -strip PNG8:src/assets/pixel/name-2.png
convert headshot.jpg -resize 40x40^ -gravity center -extent 40x40 +dither -colors 20 -strip PNG8:src/assets/pixel/avatar.png
```

## Deploying to Cloudflare Pages

One-time setup in the Cloudflare dashboard:

1. **Workers & Pages → Create → Pages → Connect to Git**, and pick `mitchthebaker/portfolio`.
2. Build settings:
   - Framework preset: **React (Vite)** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: *(leave blank)*
3. Production branch: `main`.

After that, every push to `main` deploys to production, and every other branch gets its own preview URL (`<branch>.<project>.pages.dev`).

### Custom domain

To serve the site on the bare `mitchelbaker.com`, the domain's DNS has to be managed by Cloudflare:

1. **Add a site** in Cloudflare for `mitchelbaker.com` (the free plan is fine), then switch the nameservers at your registrar to the two Cloudflare gives you.
2. Delete any imported `A` records that still point at the old DigitalOcean droplet.
3. In the Pages project → **Custom domains**, add `mitchelbaker.com` and `www.mitchelbaker.com`. Cloudflare creates the DNS records and HTTPS certificates itself.
4. Optional: **Rules → Redirect Rules → "Redirect from WWW to root"** so `www` forwards to the bare domain.

Once the site is live on Cloudflare, the droplet can be destroyed.

### Subdomains for other projects (photos.mitchelbaker.com, …)

Each subdomain is its own Pages project. There's no nginx or certbot involved.

1. Create a new Pages project for the other site. It can be its own repo, or a folder in this one with **Root directory** set to that folder.
2. In that project → **Custom domains**, add e.g. `photos.mitchelbaker.com`. Cloudflare adds the `CNAME` and certificate.

When the photos site is up, set `photosUrl` in `src/content.ts` and a "See more photos" link appears under the Photos section.

> Cloudflare now points brand-new projects at Workers (static assets) rather than Pages. Pages is still supported and is all a static site like this needs, and the `dist/` output works on either if you ever move.
