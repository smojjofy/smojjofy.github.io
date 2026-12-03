# smojjofy.github.io

Personal portfolio — creative production, creative technology, computing and applied AI.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
Design after [Astrofy](https://github.com/manuelernestog/astrofy) (persistent rail,
cards, timeline) and [Starfolio](https://github.com/webrating/starfolio) (oklch design
tokens, single typed data file, light/dark theming).

## Running it

```sh
npm install
npm run dev      # http://localhost:4321
```

```sh
npm run build    # static output in dist/
npm run preview  # serve the built output
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/site.ts` | Identity, navigation, contact links, availability |
| `src/data/content.ts` | Projects, history, practice areas, recognition |
| `src/styles/global.css` | Design tokens and decorative primitives |
| `src/components/` | Shell, sections and cards |
| `src/layouts/BaseLayout.astro` | Page shell, head, skip link, reveal script |
| `src/pages/` | One file per route |
| `public/` | Favicon, robots |

## Content rules

The content model is typed so that missing evidence stays visible.

- `null` means "not established yet" and renders as a designed pending state.
  It never renders an invented fact.
- A project with `status: "in-preparation"` is indexed but has no case study
  page, no description and no outcome claim.
- Recognition entries carry `verified: false` until checked against the official
  results. `SHOW_UNVERIFIED_RECOGNITION` in `src/data/content.ts` gates whether
  any of them are allowed to render.
- Practice areas are listed as domains of work, not proficiency claims.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, builds the site and
publishes `dist/` to GitHub Pages. Pages must be set to **Source: GitHub Actions**.
