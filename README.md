# Eliza Herman — Portfolio

Next.js (App Router) + Tailwind CSS v4 + Framer Motion, exported as a static site for GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run typecheck
```

## Edit the content

Everything on the page comes from two files:

- `src/content/works.ts` — every artwork: title, year, medium, dimensions, category, notes. Lines marked `// GUESS` and values `TBC` need Eliza's real details.
- `src/content/site.ts` — name, headline and the bio at the top of the page. Anything marked `PLACEHOLDER` needs replacing.

Images live in `public/media/works/` (WebP, 2400px plus a 1200px `-sm` version). Videos live in `public/media/video/` (H.264 720p, about 12 MB each, plus a poster frame).

To add a work: export the image to `public/media/works/<name>.webp` and `<name>-sm.webp`, then add an entry to `works` in `works.ts`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to `main`.
2. In the repo: **Settings → Pages → Source: GitHub Actions**. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push.
3. Custom domain: add it under **Settings → Pages → Custom domain**, and add a `public/CNAME` file containing the domain (e.g. `elizaharman.com`). Point the domain's DNS at GitHub Pages.
4. If you deploy **without** a custom domain (at `username.github.io/repo-name`), set `NEXT_PUBLIC_BASE_PATH: "/repo-name"` in the workflow.
