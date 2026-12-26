# tiennp

Static bilingual (`EN` / `VI`) frontend craft portfolio and interactive animation playground built for [tiennp.pages.dev](https://tiennp.pages.dev).

## What is inside

- Zero-dependency static HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `app.js`)
- Light and dark themes with persisted preference
- English and Vietnamese language toggle with persisted preference
- Interactive frontend lab: spring physics simulator, magnetic vector field, spatial tilt surface, and kinetic typographic ribbon
- Scroll-driven craft progression and architecture flow highlighting
- Cloudflare Pages security and cache headers (`_headers`)

## Local preview

Serve the root directory with any static HTTP server:

```bash
python -m http.server 8787
```

Then open `http://localhost:8787`.

## Deploy to Cloudflare Pages

### Option 1: GitHub integration (recommended)

1. Push this repository to GitHub.
2. Open Cloudflare Dashboard, navigate to **Workers & Pages**, and create a **Pages** project connected to this repository.
3. Use these build settings:
   - Framework preset: `None`
   - Build command: *(leave empty)*
   - Build output directory: `/`
4. Click **Save and Deploy**. Every push to `main` automatically deploys to `tiennp.pages.dev`.

### Option 2: Direct upload with Wrangler

```bash
npx wrangler pages deploy . --project-name=tiennp
```

## Privacy

This repository contains only public technical capabilities and links. No personal contact details, credentials, or private project data are stored here.
