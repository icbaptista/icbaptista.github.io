# Personal site

Built with [Astro](https://astro.build). Deployed to GitHub Pages on every push to `main`.

## Editing content

All content is in `src/data/`:

- `profile.ts` — name, bio, research interests, links
- `publications.ts` — papers (`selected: true` shows one on the home page)
- `cv.ts` — experience, education, awards, skills, languages

To offer a CV download, put a phone-free PDF at `public/cv.pdf` and set `cvPdf: '/cv.pdf'` in `profile.ts`.

The site is served under `/icb-portfolio` (see `base` in `astro.config.mjs`). With a custom domain, set `base` to `'/'`.

## Running locally

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Branches

- `main` — the simple site that is live.
- `full-site` — blog and interactive demos, merged into `main` when ready.
