# VANWODS Microfinance website — notes for Claude Code

## What this is
Website for VANWODS Microfinance, a member-owned microfinance institution in Vanuatu
(since 1996, 4,500+ members, branches on Efate, Santo, Malekula and Tanna).
Local staff with no coding skills update it through **Pages CMS** after launch.

Two audiences, two paths:
1. **People who want to join / are members** (ni-Vanuatu women and men, often on a phone,
   sometimes with English as a second language) → `/products/loans/`, `/products/savings/`, `/join/`, `/contact/`.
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
- Every `.map()` over CMS data must be guarded: `(data.list ?? []).filter(filled).map(...)` (`src/lib/filled.ts`
  drops items staff emptied).
- Every text field must disappear cleanly when staff empty it: render `{x && <p>{x}</p>}`, never a bare
  `<p>{x}</p>` or a label without its value. Test: blank every string in `src/data/*.json`, build, and grep
  `dist` for empty tags (0 expected; the menu icon's spans are fine).
- Content decisions by the owner:
  - Mission text follows the Constitution — do not rewrite it.
  - **Interest rates and fees exist, but the site never mentions them** – not the amounts and not
    that they exist (no "fees apply", no "ask about rates and fees").
  - **No SEF product.**
  - **Pikinini Kea has a withdrawal period, but never state it on the site.** Describe it only as
    savings for the cost of raising a child (care, schooling, future). Eligibility: MC, SME and MPEPs members.
  - **Loans are shown side by side as equals** — never as steps or growth stages (no "start here, then move up").
  - **No operational details or numbers that may change** (owner, 2026-12-03): no loan limits or
    amounts (VT…), percentages, weekly amounts, number of weeks/sessions, meeting days or months
    (e.g. "every July"), board size. Do not promise centre meetings (they run irregularly), do not
    say where/how repayments are made. Keep copy general; ask the owner when unsure.
  - Member count "4,500+" = everyone who has joined since 1996, not current members (owner, 2026-12-21): never word it as
    "members today" / "current members"; use "since we began". Trustee names / branch contacts are filled in by staff later; empty fields must render gracefully (hide, not "undefined").
- **The logo (`public/vanwods-logo.png`) has a white background → the header/logo area must stay white.**
  Staff can replace it in Pages CMS (`settings.json` → `logo`, "Notice, numbers and contact"); empty = the standard file.
  Use `logoSrc` from `src/lib/logo.ts`. Never put the bare logo on green/photos (white box); it needs a white shape. Home (owner, 2026-12-21): the logo sits on a
  plain white tropical leaf (no veins, short stem) at the bottom right of the top photo on every screen, above the
  ridgeline and never over text or numbers (`home.hero_logo_show`, replaces the taro leaf).
  The older spot under the top (`home.logo_show`, beside the numbers) is off by default. Owner wants a Pacific/Vanuatu feel (tropical flowers) and no "VANWODS" text in the tab icon.
  Tab icon (owner, 2026-12-21) = the three dots cut unchanged from the logo, on white (`public/favicon-32.png`, `favicon.png`,
  `apple-touch-icon.png`). Do not redraw or recolour them.
- Accessibility: WCAG AA contrast, visible keyboard focus, `prefers-reduced-motion` respected,
  works at 360px wide, body text ≥ 16px.
- Keep `public/_headers` (security headers / CSP). No third-party scripts or CDNs; fonts are self-hosted via @fontsource.

## Design direction (owner feedback, 2026-12-03)
- Colours follow the VANWODS logo (green #008030, yellow #F0D000, red, black), not the reference site.
  Take only the overall mood from the reference.
- Photos lead; illustration is minimal. The owner adds photos herself. Use `PhotoSlot` for every
  place a photo belongs (empty = calm tinted panel + one line plant; in `npm run dev` it also names
  the CMS field). Do not draw scenes (suns, islands built from shapes) – owner said they look "glued together".
- Decoration = hand-drawn line plants only (`Sprig`: fern, taro, flower, cassava, vine, pandanus, hibiscus).
  Owner chose a few more plants (2026-12-07): at most one per section, 2–3 per page, in text-only areas,
  never over text or faces, line only in logo colours, smaller or hidden on phones.
- Section joins = layered island ridgelines (`Ridge`). Owner likes sea, ridgelines, garden rows.
- Type: Fraunces (SOFT axis 100) for headings – soft but strong, for a women's organisation;
  Noto Sans for body, buttons and menu.
- Savings come first, then loans (owner, 2026-12-18). The order is staff-chosen: `products.order` (menu under Products and
  home "What we offer"). Never hard-code the order.
- 1996 = start as a pilot project; 2001 = registered as an independent, member-owned NGO.
- `/food-processing/` is for the facility opening in 2027 (producers and buyers). Staff turn on the
  menu link / home section in `food.json` (`show_in_menu`, `show_on_home`). Never show facility fees.

## Design pass A (2026-12-07, chosen over a full-bleed 'poster' trial B kept on branch design-b)
- One type scale (`--h2`, `--h3`, `--band-y` in global.css); do not set h2 sizes per page.
- Header is sticky; on phones the join button stays beside the menu.
- Focus ring uses `--focus` (black; yellow on dark green areas) so it is visible on every background.

## Design pass "less AI-made" (2026-12-05)
- Base is white (`--paper` = #FFF), not cream. Warmth comes from solid logo-colour fields
  (yellow `--gold`, green) and sand bands, not from a cream page.
- Loans are NOT colour-coded (owner, 2026-12-07: staff could not tell which colour a new loan gets).
  Every loan uses the same neutral layout. The four logo colours may still mark short fixed lists
  (join "for you", support "ways", branches).
- Home page (owner, 2026-12-07): no product names on the home page – only the kinds of service
  (loans, savings, other services) with one short line each, linking to `/loans-savings/`.
  Order: top → how microfinance works (short text + short points + photo) → what we offer →
  two paths → story → news. Keep copy short; people do not read long text.
- No step diagram / join steps on the home page (owner, 2026-12-07): it suggests people form a group
  on their own. Joining steps stay on `/join/` only.
- Ridgeline only twice per page: under the page top and above the footer. Sections in between
  change colour with a straight edge.
- No cards with rounded/leaf corners, no icon badges, no small labels above headings, no check marks
  (lists use a short green dash), no big-number banner. Photos are square-cornered; the arch is the
  only shaped frame.
- Numbers only where the content is a real sequence (join steps, production day).
- Staff can add products without code: `products.json` → `loans`, `savings`, and `other` (non-loan, non-savings
  services such as insurance; the section is hidden while empty). Loan columns on the home page adapt to any
  count (one row up to five), so keep layouts count-independent. The `icon` field is no longer rendered.
- Every photo field `X` has a `X_position` select (CMS "Photo position", shared `photoPositions` options) that sets
  object-position via `src/lib/photoPosition.ts`. Pass `position` to `PhotoSlot`/`Img` for any new photo.
- About us is split into short pages (owner, 2026-12-21: the long About page was not read): Who we are `/about/` (overview),
  Mission and values `/about/values/` (mission, then principles and values; owner 2026-12-21; `/about/mission/` redirects there), Our history `/about/history/`, Governance `/about/governance/`
  (`src/pages/about/[part].astro`, parts in `src/components/AboutPart.astro`, list in `src/lib/about.ts`). Page titles: `about.*_page_title`.
  `section_order` (CMS "Parts shown on the Who we are page") now picks the few parts shown on `/about/` (no auto-append; keep it short).
  Every About page ends with "More about us" links (`AboutMore.astro`, follows the About dropdown in `menu.json`). An empty part has no page.
  The `definition` part is now the "Who we are" introduction (owner, 2026-12-21: microfinance institution, NGO, for women); paragraphs split on empty lines, the first is shown large.
- Branches have a `closed` switch: the office is greyed out with `settings.branch_closed_label` (footer, join, contact)
  and its contact details are hidden.
- Inner pages show breadcrumbs (`Breadcrumbs.astro`, in `PageHero`); names and parents come from the menu in `src/lib/nav.ts` (`trailFor`).
- Staff can build extra pages in Pages CMS ("Extra pages", `src/content/pages/*.md`, route `src/pages/[page].astro`):
  top (title, intro, photo) + sections (heading, text, photo left/right, background white/sand/green, button).
  Address = file name; built-in addresses are reserved in `src/lib/extraPages.ts`. Optional menu link.
  Schema fields accept null (CMS saves empty fields as null). `example-page.md` is a hidden draft for reference.
- Two-column text+photo sections stay two columns down to ~620px; only phones stack them.

## Design direction (original)
Reference: `docs/design-reference-sowilli.png` (owner likes this: plants, waves, earthy greens, cream,
friendly hand-made feel).
**Plants are a visual mood only (the owner's personal image), not VANWODS's message.** Never use plant
metaphors in copy (no "every big tree starts as a small seed", no seeds/roots/harvest wording).
Exception approved by the owner: the About heading "Rooted in Vanuatu's communities" stays.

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

## Menu and site structure (owner, 2026-12-18)
- Dropdown menu (`src/lib/nav.ts`, `<details>` + `public/nav.js`, same markup on phones as an accordion):
  - **About us ▾** Who we are `/about/` · Mission and values · Our history · Governance · Our new chapter `/about/new-chapter/` (`chapter.json`) · Our partners `/about/partners/` (`partners.json`)
  - **Products ▾** Loans `/products/loans/` · Savings `/products/savings/` · Other services `/products/other-services/` (only when `products.other` has items).
    One template: `src/pages/products/[kind].astro`. `products.page_title` = the menu name "Products".
  - **Projects ▾** All projects `/projects/` (`projects.json`) · each project (collection `src/content/projects`) · Food processing
    `/projects/food-processing/` (when `food.show_in_menu`).
  - News, Contact, Support us.
  - **The whole menu is one staff-arranged list** (owner, 2026-12-18): `src/data/menu.json` → `items`, CMS "Menu". Each row:
    `label`, `level` (`main` / `under` = in the dropdown of the main item above, so dragging moves pages between dropdowns),
    `page` (built-in page select, or `auto:projects` = every project), `extra_page` (reference to Extra pages), `address`, `hidden`.
    Links to pages that are not ready drop out automatically (Other services without items, food while `food.show_in_menu` is off,
    draft extra pages). Never hard-code menu items or their order in `nav.ts`; a new built-in page needs a `builtIn` entry in
    `nav.ts` and a `page` option in `.pages.yml`. Pages not in the menu get breadcrumbs from the page one level up.
    `products.order` now only orders home "What we offer". Old keys `settings.menu_*`, `menu_order`, `menu_about_order`
    and the extra-page `show_in_menu` / `menu_group` are no longer used (kept in the data, removed from the CMS).
- Old addresses redirect (astro.config `redirects`): `/loans-savings/`, `/products/`, `/food-processing/`.
- **Recovery is not a top-level menu item** (would read as a crisis to members). The rebuilding story is "Our new chapter" under About,
  forward-looking; details of buildings/projects live on project pages (story there, details here – avoid duplication).
  A short band (`ChapterBand.astro`) shows on home and Support (switches in `chapter.json`).
- Partners: collection `src/content/partners` (name, logo, text, link, order, hidden). Projects pick partners with a Pages CMS
  `reference` field (stores the partner file path; `src/lib/partners.ts` matches by file name or name). Partner logos only with permission.
- Staff-built sections (Extra pages, Projects) render through `Sections.astro`.

## Launch status
- Live (not launched) at https://vanwods.vanwodsmfi.workers.dev (Cloudflare Workers, `wrangler.jsonc`).
- `settings.json` → `hide_from_search: true` adds `noindex` to every page until launch. Owner turns it off on launch day.
- Owner pushes with GitHub Desktop ("Push origin"). Before editing, `git pull` to pick up Pages CMS edits.
