# Handoff: PixxelNest Studio Marketing Site

## Overview

A single-page editorial marketing site for **PixxelNest** — a small, opinionated design studio that builds brands, websites, and campaigns. The page is positioned as the studio's primary lead-gen surface: it introduces the studio's voice, shows the menu of services, surfaces credibility (stats, manifesto, testimonials, press), walks through process and pricing, answers common objections via FAQ, and ends with an email-driven CTA.

Visual direction is **warm cream + coral editorial** — large display type with serif-italic accents, lots of whitespace, soft paper grain, hairline dividers, and subtle parallax / scroll-reveal motion. Density is generous; it is not a dense conversion-funnel page.

## About the Design Files

The files in this bundle are **design references created in HTML/React (via Babel in-browser)** — they are prototypes that show the intended look, copy, layout, motion, and behavior. **They are not production code to copy directly.**

The task is to **recreate these designs in the target codebase's existing environment** (likely Next.js / React + a CSS solution such as CSS Modules, Tailwind, vanilla-extract, or styled-components — whichever the project already uses) using the project's established component patterns, design tokens, and animation library. If no environment exists yet, **Next.js (App Router) + Tailwind CSS + Framer Motion** is a sensible default for this kind of marketing site.

The HTML/JSX in this bundle uses inline styles and CSS custom properties so the prototype stays self-contained; in production the developer should map those values into the project's token system instead of copying the inline-style approach.

## Fidelity

**High-fidelity (hifi).** Colors, type scale, spacing, motion timings, hover/active states, and copy are final. Implement the layout pixel-faithfully. The only intentionally-stubbed pieces are:

- `<image-slot>` placeholders in the Hero, Case Studies, etc. — these are drop-zones for real photography that the team will provide.
- The "Trusted by" wordmarks are typeset client names, not real logos. Swap for real SVG client logos when available.
- The "Now: shipping a coffee brand" widget content is illustrative — wire to a real CMS field or a small admin-edited JSON.

## Screens / Views

This is a single long-scroll page. The sections, top to bottom:

### 1. Fixed Nav (`Nav`)

- **Purpose:** Persistent top navigation.
- **Layout:** `position: fixed; top:0; left:0; right:0; z-index:50`. Inside a `Container` (max-width 1320px, horizontal padding `clamp(20px, 4vw, 56px)`), flex with `space-between` aligning logo, nav links, CTA.
- **States:**
  - At scroll y = 0: padding `24px 0`, transparent background, no border.
  - When `window.scrollY > 30`: padding `14px 0`, background `rgba(244,238,227,0.78)`, `backdrop-filter: blur(14px) saturate(140%)`, bottom border `1px solid rgba(28,24,20,0.06)`.
  - Transition: `all 0.4s cubic-bezier(0.22, 1, 0.36, 1)`.
- **Logo:** 28x28 SVG, four rounded 10x10 squares in a 2x2 grid: top-left & bottom-right = `--ink`, top-right & bottom-left = `--accent`. Followed by wordmark "PixxelNest" — Geist 600, 18px, letter-spacing -0.02em.
- **Nav links:** `['Services', 'Work', 'Process', 'Pricing', 'FAQ']`, 14px, weight 500, color `--ink-soft`. Hover color → `--accent` (0.2s). Hidden below 860px.
- **CTA button:** Pill `15px 24px`, background `--accent`, color `#FFF7F0`, 14px weight 500, with an arrow icon. Uses magnetic hover (see "Interactions").

### 2. Hero (`Hero`)

- **Purpose:** Headline + product positioning + first CTAs + first visual moment.
- **Layout:** `padding-top: 160px; padding-bottom: 80px; position: relative; overflow: hidden;` Inside a Container.
- **Components, top to bottom:**
  1. **Status pill** — `inline-flex` 8px 14px 8px 10px, background `--card`, 1px border `--hairline`, fully rounded. Contains a green pulsing dot (`#3ABE7A`, with a `rgba(58,190,122,0.35)` halo animating `scale 0.6→1.8, opacity 0.8→0` over 2s linear infinite) + the copy `"Taking 2 projects for July · Booking August now"`.
  2. **Headline H1:** Geist 500, `font-size: clamp(56px, 9vw, 144px)`, line-height 0.92, letter-spacing -0.045em, max-width 14ch. Two lines:
     - Line 1: `A studio for`
     - Line 2: A **rotating word** in Instrument Serif italic, color `--accent`, swapping every 2.4s through `['the details.', 'the outliers.', 'the quiet wins.', 'the long game.']`. The container reserves width using the longest word as a hidden ghost; words cross-fade (`opacity 0.55s` + `translateY 0.25em → 0`).
  3. **Two-column footer row** (`grid-template-columns: 1fr auto`, gap 48, align end, margin-bottom 72):
     - Left: paragraph `clamp(18px, 1.6vw, 22px)`, line-height 1.45, color `--ink-soft`, max-width 46ch — `"We're a small, opinionated studio building brands, websites, and campaigns that move the needle, without the agency theatrics."`
     - Right: two buttons — primary `Book a call` + ghost `See our work`.
     - Below 820px collapses to single column.
  4. **Hero visual band** — three-column grid `grid-template-columns: 1.4fr 1fr 1fr`, gap 16, height `clamp(220px, 30vw, 360px)`. Each tile has parallax (translateY proportional to `window.scrollY`, multipliers `-0.08, -0.04, -0.06`).
     - **Tile A (coral):** `border-radius: 24px`, background `linear-gradient(135deg, #E55A3C 0%, #F2A07E 100%)`. Decorative radial highlight `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 50%)`. Two concentric off-canvas circles top-right (220x220 and 320x320, 1px white borders at 25% / 15% opacity). Top-left small caps eyebrow `"CURRENTLY"`. Bottom-left serif italic copy `clamp(28px, 3.4vw, 48px)`, color `#FFF7F0`, line-height 1.05 — `"Crafting a brand for a Lisbon café."`
     - **Tile B (ink):** `background: --ink`, color `--bg`, padding 28. Top: small caps `"EST. 2021"` opacity 0.6. Bottom: `120+` (the `+` colored `--accent-soft`) in Geist 500, `clamp(40px, 5vw, 72px)`, line-height 0.95; subtitle `"Brands shipped since the start."` 14px opacity 0.7.
     - **Tile C (cream + image slot):** `background: --card-highlight`. An `<image-slot>` fills it with placeholder text `"Drop a studio shot"`. Bottom gradient `linear-gradient(to top, rgba(28,24,20,0.7), transparent)` with white caption row: left `"The studio"`, right `"Brooklyn, NY"` (opacity 0.7).
     - Below 720px collapses to a single column with each tile 220px tall.
  5. **Trusted-by row** (`TrustedBy`) — top border `--hairline`, flex-wrap with gap `clamp(20px, 3vw, 40px)`, padding-top 24. Small-caps label `"TRUSTED BY"` 11px letter-spacing 0.18em color `--muted`. Then six wordmarks at 18px, alternating display-sans 600 and serif-italic 400, color `--ink-soft` at 65% opacity, hover → 100% (0.3s). Names: `FORELAND, Northbound, Maison Vie, Halcyon, Ortega&Co, Quiet Studio`.

### 3. Marquee strip (`Marquee`) — optional, behind `tweaks.showMarquee`

- **Purpose:** Decorative wordmark scroller listing services.
- **Layout:** Top + bottom border `--hairline`, background `--bg-soft`, padding `40px 0`, `overflow: hidden`, `white-space: nowrap`.
- **Inner track:** `inline-flex` of 12 items (the six services duplicated), gap 56, Geist 500 `clamp(28px, 3.5vw, 48px)`, letter-spacing -0.02em. Between each item: a 12x12 dot, alternating `--accent` (100%) and `--ink` (85%).
- **Animation:** `@keyframes marquee { from: translateX(0); to: translateX(-50%); }`, 40s linear infinite.
- Services in order: `Landing pages, Brand identity, Social content, Performance ads, SEO strategy, Site care` (repeated once).

### 4. Services grid (`Services`)

- **Purpose:** Show the six things the studio sells.
- **Layout:** Two-column header (`grid-template-columns: 1fr 1fr`, gap 48, align end, margin-bottom 72) then a 3-column card grid (`repeat(3, 1fr)`, gap 16). Below 980px header collapses to one column and grid to 2 columns; below 640px grid is single column.
- **Header left:** Eyebrow `"Services"` + H2:
  ```
  Everything you need.
  Nothing you don't.
  ```
  H2 Geist 500, `clamp(40px, 5.5vw, 80px)`, line-height 0.98, letter-spacing -0.04em, max-width 14ch. The second line uses Instrument Serif italic 400 in `--accent`.
- **Header right:** `"Six focused offerings, each shaped by years of doing the work. Pick one, or stack a few. We move fast and don't waste your retainer."` — 17px, color `--ink-soft`, max-width 38ch, justify-self end.
- **Service cards** (`ServiceCard`):
  - Background `--card`, OR `--card-highlight` if it is the configured featured card.
  - Border-radius 24, padding `clamp(28px, 3vw, 40px)`, 1px border `--hairline-soft`, `min-height: 280px`, flex column.
  - Top-right tiny `01..06` index in Geist 500, 13px, opacity 0.3.
  - Icon block (28x28 stroke icon, color `--ink`, margin-bottom 36).
  - Title — Geist 600, `clamp(24px, 2.1vw, 30px)`, letter-spacing -0.025em, line-height 1.1, margin-bottom 8.
  - Subtitle — `--accent`, 14px weight 500, margin-bottom 18.
  - Body — `--ink-soft`, 15px line-height 1.55, opacity 0.85, `flex: 1`, margin-bottom 28.
  - Footer link `"Know more →"`, 14px weight 500, color `--ink` (or `--accent` on the featured card). Arrow gap animates from 8 → 14 on hover.
  - Card hover: `translateY(-4px)` + shadow `0 24px 48px -24px rgba(28,24,20,0.15)`, 0.4s ease.
- **Services data** (title / subtitle / body):
  1. **Landing Pages** — "Built to convert, not just impress." — "Design, copy, and build as one tight sprint. Something beautiful that actually converts."
  2. **Brand-in-a-Week** — "A full identity in seven days." — "Logo, brand book, and ready-to-post social templates. Before your next Monday."
  3. **Monthly Social Pack** — "Your feed, handled." — "20 posts, 8 reels, and captions that sound like you on your best day. Every month."
  4. **Ads Management** — "Spend that earns its keep." — "Setup, creatives, and monthly optimization that treats your budget like it is our own."
  5. **SEO Starter** — "Rank for what actually matters." — "Keyword strategy, on-page optimization, and the technical fixes that move your site up."
  6. **Website Care Plan** — "Build it once, never babysit it." — "Hosting, updates, backups, and edits. Everything running and refreshed as you grow."

### 5. Manifesto (`Manifesto`) — "Four things we'd tattoo on the studio wall"

- **Purpose:** Tone-setting belief statements; reads as a manifesto.
- **Layout:** Centered eyebrow + H2 header (margin-bottom 96), then a vertical stack of four `ManifestoLine` rows.
- **Header:** Eyebrow `"What we believe"`. H2 — Geist 500 `clamp(40px, 5.5vw, 80px)`, max-width 20ch:
  ```
  Four things we'd  tattoo on  the studio wall.
  ```
  with `"tattoo on"` in Instrument Serif italic 400, color `--accent`.
- **ManifestoLine** (one per belief):
  - Top border `--hairline`, padding `clamp(36px, 5vw, 72px) 0`.
  - Grid: `grid-template-columns: 80px 1fr 1.2fr`, gap `clamp(20px, 4vw, 64px)`, align baseline.
  - Negative horizontal margins equal to `--container-px` and re-padded so the hover background bleeds to the section edges.
  - Column 1: index `01..04` in Geist 500, 14px, color `--accent`, letter-spacing 0.05em.
  - Column 2: belief title — Geist 500, `clamp(36px, 5vw, 72px)`, letter-spacing -0.035em, line-height 1.0. Hover translates +8px on X over 0.5s.
  - Column 3: belief description — `clamp(16px, 1.4vw, 19px)`, color `--ink-soft`, opacity 0.85, max-width 32ch.
  - Hover: row background fades to `--card` (0.4s).
- **Beliefs:**
  1. **Craft over volume.** — "We take two projects a month. Each one gets all of us."
  2. **Strategy lives in the work.** — "Not in a 40-slide deck nobody reads twice."
  3. **Direct, always.** — "You talk to the people doing the work. No account theater."
  4. **Beautiful does the work.** — "Taste is a competitive advantage. We mean it."

### 6. Numbers / Receipts (`Numbers`)

- **Purpose:** Quantitative proof.
- **Layout:** Full-bleed dark band — background `--ink`, color `--bg`, `padding-top/bottom: var(--section-py)`. Inside a Container: header row (justify-between, align end, wrap), then a 4-column stats grid sharing one top border `1px rgba(244,238,227,0.15)` and right-borders between cells.
- **Header left:** Eyebrow `"Receipts"` (dark variant — bullet stays `--accent`, label `rgba(244,238,227,0.65)`). H2 max-width 18ch:
  ```
  Numbers we're  quietly  proud of.
  ```
  with `"quietly"` in Instrument Serif italic 400, color `--accent-soft`.
- **Header right:** `"Updated quarterly. We'd rather show the work than talk about it."` — 15px opacity 0.6, max-width 30ch.
- **Stat cells:** padding `40px 24px 40px 0`, the cells after the first have padding-left 32. Number — Geist 500 `clamp(48px, 6vw, 88px)`, letter-spacing -0.04em, line-height 0.95, margin-bottom 16. Label — 14px opacity 0.65.
- **Stats:**
  1. `120+` — Brands launched
  2. `7 days` — Average brand sprint
  3. `4.2×` — Avg. conversion lift
  4. `98%` — Client retention
- Below 900px grid collapses to 2 columns and inter-cell borders re-route.

### 7. Process (`Process`) — "Listen / Shape / Make / Ship"

> ⚠️ The eyebrow + H2 heading ("How we work" / "A process, not a performance.") were **intentionally removed** in the latest iteration. The section now opens directly with the four-step grid. Do not re-add a heading unless the team decides to.

- **Purpose:** Walk through the four phases of an engagement.
- **Layout:** Inside a Container, a 4-column grid with one top border `--hairline`, dividers between cells. Below 900px collapses to 2 columns (cells 3-4 get a top border + margin-top 32). Below 540px collapses to 1 column with top borders between rows.
- **Step cell:**
  - Padding `40px 24px 0 0`. Cells after the first get padding-left 32. Right border `--hairline` except the last.
  - Step number (e.g. `01`) — Geist 500, 14px, color `--accent`, letter-spacing 0.02em, margin-bottom 20.
  - Title — Geist 500, `clamp(28px, 2.6vw, 40px)`, letter-spacing -0.03em, line-height 1, margin-bottom 16.
  - Body — 15px, color `--ink-soft`, line-height 1.55, opacity 0.85.
- **Steps:**
  1. **Listen** — "A real call. We learn what you sell, who you sell to, and what hurts."
  2. **Shape** — "A direction memo with mood, structure, and the few opinions we feel strongly about."
  3. **Make** — "Design and build in tight, focused sprints. You see real work, not slide-deck theater."
  4. **Ship** — "Launch, measure, iterate. We stay involved until the numbers actually move."

### 8. Testimonials (`Testimonials`) — "From people who'd know."

- **Purpose:** Social proof.
- **Layout:** Section background `--bg-soft`, top + bottom border `--hairline-soft`, full-bleed horizontal-scroll card row.
- **Header (in Container):** Justify-between, align end. Left: eyebrow `"Kind words"` + H2 `clamp(40px, 5.5vw, 76px)`, max-width 14ch:
  ```
  From people
  who'd know.
  ```
  Right: 14px caption color `--muted`, max-width 32ch — `"Pulled from kickoff emails, slack DMs, and the occasional 11pm voice note."`.
- **Quote scroller:** Flex row, gap 20, `overflow-x: auto`, `scroll-snap-type: x mandatory`, padding `8px clamp(20px, 4vw, 56px) 32px`, scrollbar hidden.
- **Quote card:**
  - `flex: 0 0 clamp(320px, 42vw, 560px)`, scroll-snap-align start, background `--card`, 1px border `--hairline-soft`, border-radius 24, padding `clamp(28px, 3vw, 44px)`, min-height 360.
  - Large `"` glyph — Instrument Serif italic, 88px, line-height 0.5, color `--accent`.
  - Quote — Geist 500, `clamp(20px, 1.7vw, 26px)`, line-height 1.3, letter-spacing -0.02em, color `--ink`.
  - Footer (top border `--hairline`, margin-top 32, padding-top 24, justify-between, align end):
    - Left: author name (15px weight 600) + role (13px `--muted` margin-top 2).
    - Right: small-caps tag — 11px letter-spacing 0.1em color `--accent` weight 500 right-aligned max-width 120.
- **Quotes:**
  1. "They shipped our entire brand in seven days. Seven. Nothing felt rushed, nothing felt off." — **Maya Okafor**, Founder, Foreland Coffee — *Brand sprint, 7 days*
  2. "The first agency I have worked with that actually cared about our conversion rate, not their portfolio shot." — **Daniel Reeves**, CEO, Northbound Outdoor — *Landing + Ads, 6 weeks*
  3. "Our feed went from chore to flex. The voice they wrote sounds more like us than we do." — **Camille Bertrand**, Creative Director, Maison Vie — *Social retainer, 12 months*
  4. "I have hired four studios in my career. PixxelNest is the only one I have re-hired three times." — **James Hwang**, COO, Halcyon Health — *Multi-project partner*

### 9. Case Studies (`CaseStudies`) — "The work, not the talk."

- **Purpose:** Three highlighted case studies.
- **Header:** Eyebrow `"Selected work"` + H2 max-width 16ch — `The work,  not the talk.` (with `"not the talk"` italic serif `--accent`). Right side: ghost button `"See full archive →"`.
- **Layout:** Grid `1.6fr 1fr`, gap 16. Left = one big case card. Right = vertical stack of two cards (`grid-template-rows: 1fr 1fr`, gap 16). Below 900px collapses to single column.
- **CaseCard** (wrapper is a `<div>` — **not** an `<a>` — so clicks reach the underlying image slot; hover lifts `translateY(-4px)` 0.5s):
  - Background = the case's `bg` (per data below), used as the fallback color behind the image.
  - Border-radius 24, overflow hidden, aspect-ratio `16/11` if big else `4/5`, min-height 540 / 262.
  - `<image-slot>` fills the card, receives the case's `src` (see "Cases" below) as its default image, and remains fully drag/drop/click-replaceable.
  - **Optional dim overlay** — when a case declares `dim: <0..1>`, a solid `rgba(0,0,0,<dim>)` layer sits above the image and below the gradient scrim. Used to knock back busy/dark photography so the caption block stays readable.
  - **Bottom-up gradient scrim** — `linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 30%, rgba(0,0,0,0.15) 60%, transparent 100%)`. Applied to every case card regardless of image content.
  - Top-left **tag chip** — pill 6/12, background `rgba(255,255,255,0.15)` + 10px blur, 11px letter-spacing 0.1em, color `#FFF7F0`, 1px border `rgba(255,255,255,0.2)`.
  - Bottom block — client name (Geist 500, big=`clamp(28px, 3vw, 42px)`, small=`clamp(22px, 2vw, 28px)`, letter-spacing -0.025em), description (14px, opacity 0.85, max-width 42ch), and a **`View case →` `<a>`** — this is the ONLY navigable link on the card (13px, `z-index: 3`, arrow gap 8→14 on hover, `preventDefault` when `href === '#'`).
  - Top-right **metrics overlay:** stack of glass chips revealed on hover — `opacity 0→1` and `translateX 20px→0`, staggered 60ms per chip. Chip: padding `10px 16px`, background `rgba(255,255,255,0.12)` + 14px blur, 1px border `rgba(255,255,255,0.18)`, border-radius 12, right-aligned text. Number = Geist 600 (big 24 / small 20), letter-spacing -0.02em. Label = 10px letter-spacing 0.08em uppercase opacity 0.7.
- **Cases:**
  1. **Foreland Coffee** — *Brand · Web*, big. Bg `linear-gradient(135deg, #D4623F 0%, #8B3A22 100%)` (fallback). `src: 'assets/case-foreland-coffee.jpg'`. "A specialty roaster's rebrand and DTC site that 3.4×'d email signups." Metrics: `3.4× Email signups`, `+62% AOV lift`, `14d Sprint`.
  2. **Northbound Outdoor** — *Landing · Ads*. Bg `#1F2A24` (fallback). `src: 'assets/case-northbound-outdoor.jpg'`. **`dim: 0.6`** — 60% black overlay on top of the image for text contrast. "A campaign page + ads that cut CAC by 41% across three quarters." Metrics: `-41% CAC`, `2.8× CTR`.
  3. **Maison Vie** — *Social*. Bg `#EFE6D6` (fallback). `src: 'assets/case-maison-vie.jpg'`. "12 months of editorial-grade Instagram for a Paris-based atelier." Metrics: `4.1× Followers`, `12mo Retainer`.

### 10. Press strip (`PressStrip`)

- **Purpose:** Lightweight credibility band.
- **Layout:** Top + bottom border `--hairline`, background `--bg`, padding `32px 0`. Inside a Container, 4-col grid (gap 24). Below 720px → 2 columns, no left borders.
- **Item:** Left border `--hairline` (except first), padding-left 24 (except first). Tag — 11px letter-spacing 0.18em uppercase color `--accent` weight 600. Label — Geist 500, 16px, color `--ink`, letter-spacing -0.01em.
- **Items:** `Awwwards — Site of the Day, 3x` · `Brand New — Featured rebrand, 2024` · `It's Nice That — Studio of the Week` · `CSS Design — Best Studio Site, 2025`.

### 11. Pricing (`Pricing`) — "Straight rates, no surprises."

- **Purpose:** Three commercial tiers.
- **Layout:** Section background `--bg-soft`, top + bottom border `--hairline-soft`. Centered header. Then 3-col grid (gap 16, align stretch). Below 900px → single column, max-width 480, auto-centered.
- **Header:** Eyebrow `"Pricing"`. H2 max-width 18ch — `Straight rates, no surprises.` with `"surprises"` italic serif `--accent`.
- **Tier card:**
  - Background `--card` OR `--ink` if highlighted (color `--bg`).
  - 1px border `--hairline-soft` if not highlighted; highlighted card gets `transform: scale(1.02)` and `box-shadow: 0 24px 64px -32px rgba(28,24,20,0.45)`.
  - Border-radius 24, padding `clamp(32px, 3vw, 44px)`, flex column.
  - **Badge** (highlighted card only): positioned `top: -14px`, centered, pill `7px 14px` background `--accent` color `#FFF7F0`, 11px letter-spacing 0.12em uppercase. Text: `"Most picked"`.
  - **Name** — Geist 600, 22px, letter-spacing -0.02em, margin-bottom 8.
  - **Description** — 14px, color `--muted` (or `rgba(244,238,227,0.65)` on dark), line-height 1.5, margin-bottom 28.
  - **Price row** — flex baseline gap 10, margin-bottom 36. `$` 18px opacity 0.6 (omitted when price = `"Let's talk"`). Price — Geist 500, `clamp(48px, 5.5vw, 72px)` (or `clamp(36px, 4vw, 56px)` for "Let's talk"), letter-spacing -0.04em, line-height 1. Unit — 14px opacity 0.6.
  - Hairline 1px (`--hairline` or `rgba(244,238,227,0.15)` on dark), margin-bottom 24.
  - **Feature list** — 14px, padding 10px 0 per row, dot bullet 6x6 (`--accent` or `--accent-soft` on dark), gap 12.
  - **CTA button** — pill `14px 22px`, background `--ink` (or `--accent` on dark card), color `--bg` (or `#FFF7F0`), 14px weight 500. Label: `"Start a project →"` (or `"Get in touch →"` for the Custom tier). Hover: `translateY(-2px)` 0.3s.
- **Tiers:**
  1. **Sprint** — `$2,400` one-time. "A focused engagement to ship one thing, fast." Features: `One landing page or brand sprint`, `7 days, start to ship`, `One round of revisions`, `Direct Slack channel`. Not highlighted.
  2. **Studio** — `$6,800 /month`. "A retainer for brands that need ongoing craft." Features: `Anything in the services menu`, `Up to 80 hrs/month, async-first`, `Weekly check-ins, no standups`, `Founder + senior designer`. **Highlighted, badge "Most picked".**
  3. **Custom** — `Let's talk`. "For longer programs and partnerships." Features: `Multi-quarter engagement`, `Dedicated cross-functional team`, `Quarterly strategy planning`, `Custom scope, custom rate`. Not highlighted.
- **Footer note** (center, 14px `--muted`, margin-top 48): `"All projects start with a free 30-min call. No deck, no pitch, just a conversation."`

### 12. FAQ (`FAQ`) — "Asked & answered."

- **Purpose:** Common objections.
- **Layout:** 2-col grid `1fr 1.4fr`, gap 80. Left column is `position: sticky; top: 120` containing the eyebrow / H2 / subhead. Right column is the accordion. Below 880px stacks single-column.
- **Header H2:** max-width loose, `clamp(40px, 5vw, 72px)`. `Asked & answered.` with `"answered"` italic serif `--accent`.
- **Subhead:** 15px `--ink-soft` line-height 1.6, max-width 32ch — `"Still wondering? Drop us a line and a human will write you back, usually same day."`
- **FAQ row:**
  - Bottom border `--hairline`.
  - Trigger button: full-width, padding `32px 0`, flex space-between gap 24.
  - Question: Geist 500, `clamp(20px, 1.9vw, 26px)`, letter-spacing -0.02em.
  - Toggle: 40x40 circle. Closed = 1px `--hairline` border, transparent. Open = filled `--accent`, white icon, rotated 45deg (turns the `+` into an `×`). Transition `all 0.4s cubic-bezier(0.22, 1, 0.36, 1)`.
  - Answer: max-height transition (`0 → 200` over 0.5s ease). Inner `<p>` 16px `--ink-soft` line-height 1.6 max-width 62ch, padding-bottom 32 padding-right 64.
  - Only one row open at a time (single index state). The first row opens by default.
- **Q&A:**
  1. **How long does a typical project take?** — "Sprints ship in 7 to 14 days. Brand-in-a-Week is exactly that. Larger builds run 4 to 8 weeks. We will tell you upfront and we hit the dates."
  2. **Who actually does the work?** — "A founder + senior designer on every project. No juniors hidden behind account managers, no outsourcing without telling you."
  3. **Do you work with early-stage startups?** — "Yes, about half our roster is pre-Series A. We have a soft spot for founders who care about the details."
  4. **What about ongoing edits after launch?** — "Our Website Care plan covers that. Or roll it into a Studio retainer and we will keep iterating with you."
  5. **Can I see proposals before I commit?** — "Always. The first call is free, the scope memo is free, and you only pay once you have read everything and said yes."

### 13. Final CTA + Footer (`FinalCTA`)

- **Purpose:** Email CTA + site footer combined in a single dark band.
- **Layout:** Section background `--ink`, color `--bg`, `padding-top: var(--section-py)`, `padding-bottom: 80px`.
- **CTA block** (centered, in a Container):
  - Eyebrow `"Let's begin"` (dark variant).
  - H2 — Geist 500, `clamp(64px, 12vw, 200px)`, line-height 0.88, letter-spacing -0.05em, margin `32px 0 48px`. Two lines:
    ```
    Let's work
    together.
    ```
    with `"together."` in Instrument Serif italic 400, color `--accent-soft`, letter-spacing -0.03em.
  - Email button — `mailto:hello@pixxelnest.studio` styled as a large pill (`18px 40px`, 1px border `rgba(244,238,227,0.25)`), `clamp(20px, 2.2vw, 30px)` Geist 500. Hover: background + border → `--accent`, color → `#FFF7F0`, 0.4s.
  - Below: caption `"Or book a 30-min intro call directly."` 14px opacity 0.5.
- **Footer** (within the same section, in a Container, `margin-top: 160px`, padding-top 40, top border `rgba(244,238,227,0.15)`):
  - 4-col grid `1.4fr 1fr 1fr 1fr`, gap 48. Below 820 → 2 columns, below 480 → 1.
  - Col 1: Logo + wordmark + tagline `"A small studio building brands and websites with care. Brooklyn, NY · Working worldwide."` 14px opacity 0.55 max-width 32ch.
  - Col 2: heading `"STUDIO"` (12px letter-spacing 0.18em opacity 0.5) + links `Services / Work / Process / Pricing` (14px opacity 0.8, 6px vertical padding).
  - Col 3: heading `"FOLLOW"` + `Instagram ↗ / Are.na ↗ / Dribbble ↗ / LinkedIn ↗` (the ↗ at 40% opacity).
  - Col 4: heading `"CONTACT"` + `hello@pixxelnest.studio` + `241 Wythe Ave, BK` + `Mon-Fri, 9 to 6 ET`.
  - Footer baseline (margin-top 64, padding-top 32, top border `rgba(244,238,227,0.1)`, justify-between flex-wrap, 13px opacity 0.45): left `"© 2026 PixxelNest Studio. All rights reserved."`, right `"Made slowly, on purpose, in Brooklyn."`

### 14. "Now" widget (`NowWidget`)

- **Purpose:** Floating in-the-loop indicator.
- **Layout:** `position: fixed; bottom: 24px; left: 24px; z-index: 60`. Hidden below 720px.
- **Mount transition:** delays 2s, then `opacity 0→1` + `translateY(20px → 0)` over 0.6s.
- **Pill button** — 10px 16px 10px 12px, background `--ink`, color `--bg`, fully rounded, 13px weight 500, drop shadow `0 12px 32px -12px rgba(28,24,20,0.4)`. Contains a green pulsing dot (same animation as the hero status pill) + the text `"Now: shipping a coffee brand"` + a small `⌃` chevron that rotates 180deg when open.
- **Popover** (opens above the button on click) — `bottom: 100% + 8px; left: 0; width: 280px; padding: 20`. Background `--ink`, border-radius 16, drop shadow. Header `"THIS WEEK AT THE STUDIO"` (11px letter-spacing 0.18em opacity 0.55). Three bullet items (`○` in `--accent-soft`, then text at 85% opacity, padding 6px 0). Footer divider + caption `"Updated Mon, 9:42am ET"` (12px opacity 0.5).

### 15. Custom cursor (`CustomCursor`)

- **Purpose:** Editorial cursor treatment on desktop/fine-pointer.
- **Disabled on:** touch / coarse pointer devices (`@media (pointer: coarse)`).
- **Two elements:**
  - **Dot** — 6x6 `--accent` circle, follows mouse exactly. Native cursor is hidden on body and on interactive elements.
  - **Ring** — 32x32, 1.5px `--ink` border, mix-blend-mode `difference`, opacity 0.55. Eases toward the dot (`ringX += (mouseX - ringX) * 0.18` per frame).
- **Hover state** (on `a`, `button`, `[data-cursor]`): ring grows to 52x52, recenters with `marginLeft/marginTop: -10`, border switches to `--accent`, background `rgba(229,90,60,0.06)`. If the hovered node has a `data-cursor="…"` attribute, a small ink-on-bg label pill appears next to the cursor with that text.

## Interactions & Behavior

### Scroll reveal
Elements with class `reveal` start at `opacity: 0; transform: translateY(28px)` and ease to `opacity: 1; transform: translateY(0)` over 0.9s using `cubic-bezier(0.22, 1, 0.36, 1)`. An `IntersectionObserver` (rootMargin `0px 0px -10% 0px`, threshold 0) adds the `in` class as elements enter the viewport. On mount, any element already in or above the viewport (top < 95% of viewport height) reveals immediately to avoid a flash. Stagger via `reveal-delay-1` through `reveal-delay-5` (0.08s, 0.16s, 0.24s, 0.32s, 0.40s).

Respect `prefers-reduced-motion: reduce` — disable transitions and `scroll-behavior: smooth`.

### Magnetic button
Buttons rendered via the `MagneticButton` component translate toward the cursor while hovered. On `mousemove` within the button rect, compute `dx, dy` from the button's center and apply `transform: translate(dx*0.25, dy*0.35)`. On `mouseleave`, reset to (0,0). Transition `transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)`.

### Rotating word
`RotatingWord` cross-fades between an array of words every 2.4s. Each variant is absolutely positioned over the same baseline; only one has opacity 1 + translateY 0 at a time; others sit at opacity 0 + translateY 0.25em. The container holds width by rendering the longest word as a `visibility: hidden` ghost.

### Hero parallax
On window scroll, the three hero tiles translateY by `scrollY * { -0.08, -0.04, -0.06 }` respectively. Passive listener.

### Nav state on scroll
At `scrollY > 30` the nav switches from transparent to a blurred cream `rgba(244,238,227,0.78)` with a hairline bottom border. Transition `all 0.4s ease`.

### Service / Case card hover
Both lift `translateY(-4px)` (0.4s/0.5s ease). Service cards add a `0 24px 48px -24px rgba(28,24,20,0.15)` shadow. Case cards animate the metrics-chip stack in (staggered 60ms each, opacity + translateX 20→0). The "Know more" / "View case" arrow gap expands from 8px to 14px (0.3s).

### Pricing card highlight
Highlighted tier sits at `scale(1.02)` and is dark-ink themed. Its badge sits half-outside the top edge (`top: -14px`).

### FAQ accordion
Single-open accordion. Open row index lives in component state. Clicking the open row collapses it (sets index to -1). The toggle icon flips from `+` to `×` via rotate 45deg + bg/color swap.

### Marquee
40s linear infinite `translateX(0 → -50%)`. The items list contains the six service names twice so the seam is invisible.

### "Now" widget
Mounts after a 2-second delay. Click toggles the popover. Hidden below 720px.

### Custom cursor
See section 15 above. Body cursor is hidden (`cursor: none`) on fine-pointer devices.

### Email link
`<a href="mailto:hello@pixxelnest.studio">` — no JS, native mailto.

## State Management

The page is intentionally near-stateless. The components hold the following local state:

| Component | State | Purpose |
|---|---|---|
| `Nav` | `scrolled: boolean` | drives blur/border treatment |
| `Hero` | `scrollY: number` | parallax offsets |
| `MagneticButton` | `pos: {x, y}` | hover translation |
| `RotatingWord` | `idx: number` | which word is currently shown |
| `ServiceCard`, `CaseCard` | `hover: boolean` | reveal effects |
| `FAQ` | `openIdx: number` | which accordion row is open |
| `NowWidget` | `open: boolean`, `mounted: boolean` | popover visibility + mount delay |
| `CustomCursor` | `hoverLabel: string` (+ refs) | floating label text |
| `App` | `tweaks: {palette, headlineFont, density, highlightedService, showMarquee}` | design-system toggles (see Tweaks below) |

No data fetching. No routing (single page, anchor links only: `#services`, `#work`, `#process`, `#pricing`, `#faq`, `#contact`).

### Tweaks (design-system toggles)
The prototype exposes a live "Tweaks" panel that swaps:
- **Palette** — one of `cream-coral` (default), `sage-terracotta`, `oat-plum`, `ink-amber`. Each palette is a complete mapping of `--bg / --bg-soft / --card / --card-highlight / --ink / --ink-soft / --muted / --accent / --accent-soft / --hairline / --hairline-soft` (values in the prototype's `app.jsx`).
- **Headline font** — `Geist` (default) / `Manrope` / `Fraunces`. Body always stays Inter.
- **Density** — `compact / comfy (default) / spacious`. Drives `--section-py` and `--container-px`.
- **Featured service** — which of the six service cards gets the `--card-highlight` background.
- **Show marquee** — boolean.

In production, ship the **default** values (`cream-coral`, `geist`, `comfy`, featured = `0` "Landing Pages", marquee on). The Tweaks panel itself is a dev affordance and does **not** need to be reproduced in production.

## Design Tokens

### Colors (default `cream-coral` palette)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F4EEE3` | Page background |
| `--bg-soft` | `#EFE6D6` | Alt section background (marquee, testimonials, pricing) |
| `--card` | `#FAF5EA` | Card surface |
| `--card-highlight` | `#F2DFC4` | Featured card / hero cream tile |
| `--ink` | `#1C1814` | Primary text / dark sections / nav at rest text |
| `--ink-soft` | `#3A332C` | Secondary text |
| `--muted` | `#8A8074` | Tertiary text / captions |
| `--accent` | `#E55A3C` | Primary accent (coral) |
| `--accent-soft` | `#F18F76` | Soft coral (italic accents on dark) |
| `--hairline` | `rgba(28, 24, 20, 0.10)` | Default hairline divider |
| `--hairline-soft` | `rgba(28, 24, 20, 0.06)` | Subtle divider |

Off-system one-off colors used inline:
- `#FFF7F0` — text on coral / on accent backgrounds
- `#3ABE7A` — green status dot (hero status pill, Now widget)
- `#D4623F → #8B3A22` — Foreland Coffee case card gradient
- `#1F2A24` — Northbound Outdoor case card bg
- `rgba(58,190,122,0.35)` — green dot pulse halo
- `rgba(0,0,0,0.5 / 0.05)` — case card overlay gradient

Alternate palettes are listed in `app.jsx` (`PALETTES` object) if the team wants to keep the multi-theme option.

### Typography

| Family | Weights | Use |
|---|---|---|
| **Geist** (display) | 300, 400, 500, 600, 700, 800, 900 | All H1/H2/H3, big numbers, headings, button labels |
| **Inter** (body) | 300, 400, 500, 600, 700 | Body copy, captions, eyebrows, nav links |
| **Instrument Serif** (serif) | 400 / 400 italic | Italic editorial accents inside display headings, the `"` glyph in testimonials |
| **Manrope**, **Fraunces** | — | Available as Tweak alternates only |

Loaded via Google Fonts in `index.html`:
```
https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700;800;900&family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&display=swap
```

Body defaults: 16px / line-height 1.6, `font-feature-settings: "ss01", "cv11"`, `-webkit-font-smoothing: antialiased`.

Selection: background `--accent`, color `--bg`.

### Type scale (display / heading)

| Element | Size | Line | Letter-spacing | Weight | Family |
|---|---|---|---|---|---|
| Hero H1 | `clamp(56px, 9vw, 144px)` | 0.92 | -0.045em | 500 | Geist |
| Hero rotating word | inherits H1 | — | — | 400 italic | Instrument Serif |
| Section H2 (most) | `clamp(40px, 5.5vw, 80px)` | 0.98 | -0.04em | 500 | Geist |
| Numbers H2 | `clamp(40px, 5vw, 72px)` | 0.98 | -0.04em | 500 | Geist |
| Testimonials H2 | `clamp(40px, 5.5vw, 76px)` | 0.98 | -0.04em | 500 | Geist |
| FAQ H2 | `clamp(40px, 5vw, 72px)` | 0.98 | -0.04em | 500 | Geist |
| Final CTA H2 | `clamp(64px, 12vw, 200px)` | 0.88 | -0.05em | 500 | Geist |
| Manifesto belief title | `clamp(36px, 5vw, 72px)` | 1.0 | -0.035em | 500 | Geist |
| Process step title | `clamp(28px, 2.6vw, 40px)` | 1.0 | -0.03em | 500 | Geist |
| Service card title | `clamp(24px, 2.1vw, 30px)` | 1.1 | -0.025em | 600 | Geist |
| FAQ question | `clamp(20px, 1.9vw, 26px)` | — | -0.02em | 500 | Geist |
| Quote body | `clamp(20px, 1.7vw, 26px)` | 1.3 | -0.02em | 500 | Geist |
| Big stat number | `clamp(48px, 6vw, 88px)` | 0.95 | -0.04em | 500 | Geist |
| Hero ink stat (120+) | `clamp(40px, 5vw, 72px)` | 0.95 | -0.04em | 500 | Geist |
| Pricing price | `clamp(48px, 5.5vw, 72px)` | 1.0 | -0.04em | 500 | Geist |
| Pricing tier name | 22px | — | -0.02em | 600 | Geist |
| Section eyebrow | 12px | — | 0.18em uppercase | 500 | Inter |

Body / utility:
- Paragraph default 16px / 1.6, color `--ink-soft`.
- Hero subheading `clamp(18px, 1.6vw, 22px)` / 1.45.
- Service body 15px / 1.55 opacity 0.85.
- Captions / tertiary 13-14px, color `--muted`.

### Spacing

- `--section-py`: `clamp(80px, 10vw, 140px)` — vertical padding on every major section (comfy default).
  - Compact: `clamp(60px, 7vw, 100px)`
  - Spacious: `clamp(100px, 13vw, 180px)`
- `--container-px`: `clamp(20px, 4vw, 56px)` — Container horizontal padding (comfy).
  - Compact: `clamp(20px, 3vw, 40px)`
  - Spacious: `clamp(20px, 5vw, 72px)`
- `--container-max`: 1320px.
- Card paddings: `clamp(28px, 3vw, 40px)` for service cards, `clamp(32px, 3vw, 44px)` for pricing.
- Grid gaps: 16px between cards (service, case, pricing); 48-64px between heading + body in section headers; 80px between FAQ columns.

### Radii

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 10px | Small badges, internal chips |
| `--radius-md` | 16px | "Now" widget popover, pricing-card pill button accents |
| `--radius-lg` | 24px | All cards (service, pricing, case, hero tiles) |
| `--radius-xl` | 32px | Reserved — not currently in use |
| pill | `999px` / `border-radius: 999px` | All buttons, status pill, badges, tag chips |

### Shadows

- Service card hover: `0 24px 48px -24px rgba(28,24,20,0.15)`.
- Highlighted pricing card: `0 24px 64px -32px rgba(28,24,20,0.45)`.
- Now widget pill: `0 12px 32px -12px rgba(28,24,20,0.4)`.
- Now widget popover: `0 24px 48px -16px rgba(28,24,20,0.4)`.

### Easing
Single shared easing: `cubic-bezier(0.22, 1, 0.36, 1)` (exposed as `--ease`). Almost every transition uses it.

### Texture / paper grain
A fixed full-viewport SVG `feTurbulence` noise sits at `z-index: 1` over the body via `body::before`, opacity 0.5, `mix-blend-mode: multiply`. Content sits at `z-index: 2`. Implementation snippet:
```css
body::before {
  content: '';
  position: fixed; inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.11 0 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: 0.5;
  mix-blend-mode: multiply;
  z-index: 1;
}
```

## Assets

The prototype uses **no bitmap assets** beyond what the team will supply. Specifically:

- **`<image-slot>` drop zones** (see `image_slot.js` in the prototype) — placeholders where the user can drag-drop an image. Replace each with a real `<img>` (or Next.js `<Image>`) pointing at production asset URLs. Slots and intended content:
  - `#hero-photo` — a studio shot (interior, team, atmospheric).
  - `#case-1` — Foreland Coffee hero image — default `assets/case-foreland-coffee.jpg` (1024×582, coffee bag on warm backdrop).
  - `#case-2` — Northbound Outdoor hero image — default `assets/case-northbound-outdoor.jpg` (1024×582, hiker on mountain ridge at sunset). Ships with a **60% flat black overlay** (`dim: 0.6`) to keep the title/description legible against the busy image.
  - `#case-3` — Maison Vie hero image — default `assets/case-maison-vie.jpg` (1024×1024, editorial fashion in a Paris apartment).
- **Trusted-by wordmarks** — currently typeset names (`FORELAND, Northbound, Maison Vie, Halcyon, Ortega&Co, Quiet Studio`). Swap for real SVG logos when delivered.
- **Logo** — inline 28x28 SVG in `sections.jsx` (`Logo` component). No external asset.
- **Icons** — six hand-drawn 28x28 line icons in `icons.jsx` (`IconGlobe, IconPalette, IconImage, IconChart, IconSearch, IconShield`) plus `IconArrow` and `IconPlus`. All are inline SVG with `stroke="currentColor"`, 1.6 stroke. Reuse as-is or substitute with the codebase's icon library if one is established.
- **Fonts** — loaded from Google Fonts (see Typography). Self-host in production if the project has a font-hosting policy.

## Files

The bundled files (in this folder) are the source of truth for the design:

**Home page (React + Babel)**
- **`index.html`** — root document for the long-scroll marketing page; brand fonts, CSS variables, paper-grain texture, scroll-reveal CSS, script loader for the JSX bundles.
- **`sections.jsx`** — shared primitives (`Container`, `Eyebrow`, `MagneticButton`, `useReveal`, `Logo`) and the main sections: `Nav`, `Hero`, `Marquee`, `Services`, `Numbers`, `Process`, `CaseStudies`, `Pricing`, `FAQ`, `FinalCTA`.
- **`extras.jsx`** — `RotatingWord`, `TrustedBy`, `Manifesto`, `Testimonials`, `NowWidget`, `PressStrip`, `CustomCursor`.
- **`icons.jsx`** — the inline SVG icon set.
- **`app.jsx`** — top-level `App` component, palette/font/density token presets, and the Tweaks panel wiring (do not ship the Tweaks panel; do ship the default token values).

**Sub-pages (vanilla HTML/CSS, no React)**
- **`service.html`** — per-service detail page. Reads its content from `window.PIXXELNEST_SERVICES` at runtime, keyed by the `?service=<slug>` query param.
- **`work.html`** — full work archive.
- **`book.html`** — booking / contact page.

**Data**
- **`services-data.js`** — the `window.PIXXELNEST_SERVICES` object consumed by `service.html`. Source of truth for service titles, copy, deliverables, prices, and FAQs.

**Author-tools (do NOT ship to production)**
- **`image_slot.js`** — drag-drop image placeholder web component. Replace each `<image-slot>` with a real `<img>` / `<Image>` element.
- **`tweaks_panel.jsx`** — Tweaks UI.

To open the prototype: load any of the `.html` files in a modern browser. Babel compiles the JSX in-browser on `index.html`; the sub-pages are static.

## Additional Pages (multi-page extension)

The original prototype was a single long-scroll page (`index.html`). Three sibling pages have since been added — they share the same palette, type, paper grain, and nav, but are written in **vanilla HTML/CSS** (no React/Babel) and link to each other with plain `<a href="…">`. In production, port them to the same framework/route structure as `index.html` (`/services/[slug]`, `/work`, `/book`). They were authored as static documents to keep them easy to hand-edit; this is **not** a constraint for production.

### `service.html` — Per-service detail page

- **Purpose:** Deep-dive page for one service (Landing Pages, Brand-in-a-Week, etc.). Selected by the `?service=<slug>` query param; defaults to `landing-pages`. Content is read at runtime from `window.PIXXELNEST_SERVICES` (see `services-data.js`).
- **Sections (top to bottom):** Fixed nav (with "← Back to home" affordance), hero (eyebrow = service title, big tagline H1 with italic-serif accent, lede paragraph, large image slot), "Best for" block, "What you get" two-column checklist, process (4 numbered steps), deliverables list, **price card** (large number + unit + note + CTA `Book a call →`), FAQ accordion (single-open), final CTA strip linking to `book.html`.
- **Price card** is the surface the user has been tuning. It reads `PIXXELNEST_SERVICES[slug].price` → `{ amount, unit, note }` and renders:
  - currency symbol `₹` (Geist 500, 24px, opacity 0.6) — **note this is a Rupee glyph, not `$`; the index pricing tiers use `$`, but the per-service pages use `₹`. Keep this distinction in production.**
  - amount — Geist 500, `clamp(56px, 7vw, 96px)`, letter-spacing -0.04em.
  - unit (e.g. `one-time`, `/month`) — 16px opacity 0.55.
  - note — 14px `--ink-soft`, max-width 38ch.

### `work.html` — Full work archive

- **Purpose:** Expanded portfolio index (the index page only shows three featured cases). Lists ~9-12 case cards in a 3-column grid with filter chips (e.g. `All / Brand / Web / Social / Ads`). Same card visual treatment as `CaseStudies` on the index, but uniform aspect ratio. Reachable via the index's `"See full archive →"` ghost button.

### `book.html` — Booking / contact page

- **Purpose:** The dedicated booking surface that every "Book a call →" CTA on the site points at. Includes the studio's calendar embed placeholder, a short qualifying form (name, company, what you need help with, budget range, timeline), and an email fallback (`hello@pixxelnest.studio`). Tone matches the site: minimal, opinionated, no marketing fluff.

### Cross-page nav contract

All four pages share an identical fixed nav with `position: fixed; top: 0`. Logo + wordmark always link to `index.html`. The CTA in the nav-right always links to `book.html`. Sub-pages additionally render a `"← Back to home"` text link at the top-left of their content area (not in the nav itself).

## Data Layer — `services-data.js`

A single browser-global `window.PIXXELNEST_SERVICES` object — keyed by slug (`landing-pages`, `brand-in-a-week`, `monthly-social-pack`, `ads-management`, `seo-starter`, `website-care-plan`). Each entry has the shape:

```js
{
  title: string,
  tagline: string,
  lede: string,
  image: string,           // path to hero image
  bestFor: string,
  whatYouGet: string[],
  process: { n: string, t: string, d: string }[],
  deliverables: string[],
  price: { amount: string, unit: string, note: string },
  faq: { q: string, a: string }[],
}
```

The amount is a **pre-formatted display string** (e.g. `'49,999'`, `'1,49,000'`), not a number. In production, prefer storing the amount as a number + locale + currency code and formatting at render time via `Intl.NumberFormat`.

### Current price list

| Slug | Service | Amount | Unit |
|---|---|---|---|
| `landing-pages` | Landing Pages | ₹70,000 | one-time |
| `brand-in-a-week` | Brand-in-a-Week | ₹49,999 | one-time |
| `monthly-social-pack` | Monthly Social Pack | ₹45,999 | /month |
| `ads-management` | Ads Management | ₹34,999 | /month |
| `seo-starter` | SEO Starter | ₹49,999 | one-time |
| `website-care-plan` | Website Care Plan | ₹9,999 | /month |

> ⚠️ The index page's three pricing tiers (`Sprint`, `Studio`, `Custom`) use **USD** values defined inline in `sections.jsx`. The per-service detail pages use **INR** values from `services-data.js`. This is the current state of the design and the team has not yet reconciled it — flag this to the product owner before shipping. The expected production behavior is almost certainly to pick one currency and source of truth.

## Implementation Notes for the Developer

- **Don't ship Babel in-browser** — the prototype uses `@babel/standalone` for convenience. Migrate the JSX to the target framework's build pipeline.
- **Don't ship `image_slot.js` or `tweaks_panel.jsx`** — these are author-tools. Replace `<image-slot>` with real images; drop the Tweaks UI entirely (and just bake in the default palette/font/density values).
- **The `CustomCursor` is opinionated** — gate behind a feature flag if uncertain. It is purely additive and degrades gracefully (it hides itself on touch devices).
- **Accessibility:**
  - Respect `prefers-reduced-motion: reduce` — the prototype already disables transitions; carry that forward and also gate the parallax + marquee + rotating word + cursor follower behind the same media query in production.
  - The hidden native cursor is a known a11y trade-off. If accessibility is a priority for the brand, drop `CustomCursor`.
  - Ensure all interactive elements have visible focus states — the prototype relies on browser defaults; add explicit `:focus-visible` rings in production.
  - The FAQ accordion should use `<button aria-expanded>` + `aria-controls` linking to the answer panel; the prototype does this implicitly via React rerender.
- **Responsive breakpoints** used in the prototype: 980, 900, 880, 860, 820, 720, 640, 540, 480 (px). Most are component-local; consolidate to your project's standard set when porting.

## Changelog — Design Updates

Design refinements applied on top of the original bundle. Reflect these when implementing:

### Case Studies section (`CaseStudies` in `sections.jsx`)

- **Card wrapper changed from `<a>` to `<div>`.** Previously the entire case card was wrapped in a single anchor, which swallowed clicks on the image-slot (so users couldn't upload / replace images in the prototype). Now:
  - Wrapper is a `<div>` with the same hover/lift behavior.
  - The **`View case →`** text at the bottom is the sole `<a>` on the card, with `z-index: 3` so it stays above the image-slot, and it `preventDefault`s when `href === '#'` (placeholder).
  - In production, keep this pattern: `View case →` is the navigable element, not the whole card, so screen-reader announcement is a single named link rather than a large anonymous region.
- **Stronger dark scrim.** The bottom-up gradient now ramps from `rgba(0,0,0,0.82)` at the bottom → `0.55` at 30% → `0.15` at 60% → transparent at the top. Ensures title + description + `View case →` stay legible across any photograph.
- **New `dim` case-data field.** Cases can declare `dim: 0.6` (or any `0..1`) to add an additional flat black scrim layered above the image and below the gradient. Northbound Outdoor uses `dim: 0.6` because its mountain photograph is bright and busy.
- **New `src` case-data field.** Each case now points its `<image-slot>` at a real photo under `assets/`. Slots remain user-editable (drag-and-drop or click to replace) but ship pre-filled.

### Assets — new images

Three new photographs added under `assets/` for the case cards. All are warm-toned editorial images matching the studio aesthetic:

| File | Size | Used by |
| --- | --- | --- |
| `assets/case-foreland-coffee.jpg` | 1024×582 | Foreland Coffee case card (`#case-1`) |
| `assets/case-northbound-outdoor.jpg` | 1024×582 | Northbound Outdoor case card (`#case-2`) — rendered under a 60% black dim |
| `assets/case-maison-vie.jpg` | 1024×1024 | Maison Vie case card (`#case-3`) |

Copies of these files ship inside this handoff folder under `design_handoff_pixxelnest_studio_site/assets/`. Treat them as final for now; a photographer/art-director pass may swap them.

### Hero "The studio" caption

- The `The studio` label overlay on the cream hero tile (bottom-right of the three-tile hero band) now uses an explicit `color: rgb(244, 238, 227)` inline style (cream `#F4EEE3`, matching the `--bg` token). Previously it inherited `--ink-soft` from the parent overlay; the explicit cream ensures it stays legible against a dropped photo on that tile. Keep the override when porting.
