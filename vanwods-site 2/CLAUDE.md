# VANWODS Microfinance website — notes for Claude Code

## What this is
Website for VANWODS Microfinance, a member-owned microfinance institution in Vanuatu
(since 1996, 4,500+ members, branches on Efate, Santo, Malekula and Tanna).
Local staff with no coding skills update it through **Pages CMS** after launch.

Two audiences, two paths:
1. **People who want to join / are members** (ni-Vanuatu women and men, often on a phone,
   sometimes with English as a second language) → `/loans-savings/`, `/join/`, `/contact/`.
2. **Donors, partner organisations, media** → `/support/` (landing page: urgency & need,
   vision / concept / method, what makes VANWODS different, ways to help).

## Stack
- Astro (static), `npm run dev` → http://localhost:4321
- `npm run build` = image resize (sharp) + astro build → `dist/`
- Hosting: Cloudflare Pages (build `npm run build`, output `dist`, NODE_VERSION=22)
- CMS: Pages CMS, configured in `.pages.yml`

## Hard rules (do not break)
- **All text that staff may change lives in `src/data/*.json` and `src/content/**`.**
  Never hard-code that copy into `.astro` files. If you add a new editable field,
  add it to BOTH the JSON file and `.pages.yml` (with a plain-English `label` and `description`).
- Do not rename or remove existing JSON keys (staff content depends on them).
- Every `.map()` over CMS data must be guarded: `(data.list ?? []).map(...)`.
- Content decisions by the owner:
  - Mission text follows the Constitution — do not rewrite it.
  - **No interest rates or fees anywhere** on the site.
  - **No SEF product.**
  - **No withdrawal period for Pikinini Kea.** Eligibility: MC, SME and MPEPs members.
  - Member count "4,500+". Trustee names / branch contacts are filled in by staff later; empty fields must render gracefully (hide, not "undefined").
- **The logo (`public/vanwods-logo.png`) has a white background → the header/logo area must stay white.**
- Accessibility: WCAG AA contrast, visible keyboard focus, `prefers-reduced-motion` respected,
  works at 360px wide, body text ≥ 16px.
- Keep `public/_headers` (security headers / CSP). No third-party scripts or CDNs; fonts are self-hosted via @fontsource.

## Design direction
Reference: `docs/design-reference-sowilli.png` (owner likes this: plants, waves, earthy greens, cream,
friendly hand-made feel). Metaphor: **plants growing = members' savings and businesses growing.**
Loans/savings already map to growth stages (seed, seedling, sapling, leaf, sun…) — see `src/data/products.json` icons.

Current palette (`src/styles/global.css`):
forest #2B4A33, forest-deep #1F3826, moss #A2A45C, sand #F1DFA4, mist #EEF1DE, paper #FCFBF5, gold #E5A823, ink #1C2B20.
Fonts: Outfit (headings), Noto Sans (body).

History — learn from it:
- v1 (this base): illustrated forest hero with island sunrise, waves between sections, coloured cards. **Owner liked this.**
- v2 (commit 700935f): white hero, single wave, thin rows, "growth path". **Owner said it got worse** —
  too plain and corporate, lost the warmth and illustration.
- Owner also said earlier versions looked "AI-made". Avoid: identical rounded cards everywhere, generic centred
  hero + 3 stat blocks, ALL-CAPS eyebrows, emoji-like icons, stock gradients.
  Do keep: warmth, illustration, plants, real local context (Vanuatu islands, market, garden, family).

What to strengthen:
- Give the hand-drawn / illustrated feel more character (organic shapes, leaves, layered waves) without clutter.
- Make the two audience paths obvious from the home page.
- `/support/` should feel persuasive and credible for donors (clear numbers, story, method, a strong ask).
- Mobile first: most members will use a phone.

## Review loop
After each visual change: run the dev server, then use the Playwright MCP to open
`/`, `/loans-savings/`, `/join/`, `/support/` at 1366px and 390px, take screenshots,
critique them against this file, and fix before reporting back.
`npm run build` must pass before you finish.
