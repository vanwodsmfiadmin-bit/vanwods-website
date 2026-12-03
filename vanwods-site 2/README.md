# VANWODS Microfinance website

A fast, free-to-host website for VANWODS Microfinance Inc., built with [Astro](https://astro.build).
Staff update it through [Pages CMS](https://app.pagescms.org) – no code needed.

## How it works

1. Staff edit text, news, branches and photos in Pages CMS.
2. Pages CMS saves each change to this GitHub repository.
3. Cloudflare Pages sees the change, rebuilds the site and publishes it (about 2 minutes).

## Where things live

| What | File |
| --- | --- |
| Notice banner, home page numbers, phone, email, form links | `src/data/settings.json` |
| Home page text and photos | `src/data/home.json` |
| About us, history, mission, values | `src/data/about.json` |
| Board of Trustees | `src/data/trustees.json` |
| Loans and savings | `src/data/products.json` |
| Questions and answers (Join page) | `src/data/faq.json` |
| Branches | `src/data/branches.json` |
| Support & partner page | `src/data/support.json` |
| News | `src/content/news/*.md` |
| Member stories (shown only with consent ticked) | `src/content/stories/*.md` |
| Uploaded photos | `public/uploads/` |
| Admin screens (labels, help text) | `.pages.yml` |

Page layouts are in `src/pages/`, shared parts in `src/components/`, colours and fonts in `src/styles/global.css`.

## Run it on a computer (for developers)

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Node 22 or newer. `npm run build` first makes small web copies of uploaded photos (`scripts/resize-images.mjs`), then builds the site.

## Hosting settings (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`

Security headers are set in `public/_headers`. There are no secrets in this repository and none are needed.
