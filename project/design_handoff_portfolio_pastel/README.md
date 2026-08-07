# Handoff: Senior Developer Portfolio — Pastel Version (Maria Helena)

## Overview
Single-page personal portfolio: bio/hero, work experience, skills, projects, education, contact. Soft pastel floral-inspired aesthetic (cream/ivory base, dusty rose, powder blue, plum, terracotta) — a warmer, more organic sibling of the monochrome edition, built for the same content and IA.

## About the Design Files
The bundled file (`Maria Portfolio (Pastel).dc.html`) is a **design reference built in HTML** — a high-fidelity prototype of the intended look, layout, and behavior, not production code to copy directly. Recreate this design in the target codebase's existing environment (React, Vue, etc.) using its established patterns and component libraries. If no environment exists yet, plain semantic HTML/CSS/JS or a lightweight framework (e.g. Vite + React) is a reasonable default.

## Fidelity
**High-fidelity.** Colors, typography, spacing, and interactions below should be treated as final and recreated pixel-accurately.

## Screens / Views
Single scrolling page, six sections, sticky top nav. Fully responsive with one breakpoint at 768px.

### Nav (sticky, cream bg `#fbf5ee`, 1px `#ecd9d0` bottom border)
- Desktop (>768px): wordmark "Maria Helena" (Fraunces serif, 20px/600, `#5b4056`) left; right-aligned link row (13px/600, `#5b4056`, hover `#c17c5e`) + pill "Résumé" button (`#c9899c` bg, white text, hover `#b06f85`) linking to a downloadable PDF.
- Mobile (≤768px): link row hidden; a circular 38px hamburger button (`#f3e4dc` bg, two 16px bars) toggles a full-width dropdown menu (cream bg, links stacked with 1px `#f0e2da` top dividers, pill résumé button full-width at bottom).

### 01 — Bio
- Mono label "01 · BIO" (Space Mono 12px, `#c17c5e`, weight 700).
- H1 (Fraunces serif, 66px desktop / 38px mobile, weight 600, `#3f3542`): "Senior Frontend Developer, building things that hold up."
- Paragraph, 17px/1.75, `#5c5058`, max-width 560px.
- A 70×70px shape (linear-gradient rose→powder-blue) positioned top-right, animating via `bloom` keyframes (4s ease-in-out infinite): organic blob morph (varying border-radius corners) + 360° rotation + scale pulse 0.92–1.12. Shrinks to 46px and repositions on mobile.
- Below: 3 language chips (Portuguese/Native on blush `#f3e4dc`, English/Fluent C1 on powder blue `#e4ecf1`, French/Professional on dusty pink `#f1e2e6`), 16px border-radius, wrap to full-width stack on mobile.

### 02 — Experience (plum bg `#3d3446`, cream text `#f3e9e2`)
- Label "02 · EXPERIENCE" (`#e0a8b8`), H2 "Where I've been useful" (Fraunces 40px/28px mobile).
- Each job is a rounded card (`#4a3f54` bg, 20px radius, 26px padding): 180px date column (Space Mono 12px `#c9a8bd`) + content (role 19px/700, company muted, bullet list 14.5px `#d8ccd4` line-height 1.8). Cards stack with 16px gap; grid collapses to single column on mobile.
- Three entries: GoFasti (Apr 2024–Present), Control IT (Oct 2023–Apr 2024), Iteris (May 2023–Sep 2023).

### 03 — Skills (cream bg)
- Label, H2 "Tools of the trade". Three rounded category cards (Frontend on blush, Backend on powder blue, Testing & tooling on dusty pink), each with a 180px label column + wrapped pill tags (white bg, 100px radius, 14px/600).

### 04 — Projects (light peach bg `#f6ece4`)
- Label, H2 "Things I've shipped", muted note that these are placeholders.
- 2-column grid (20px gap, collapses to 1 column on mobile) of rounded cards (22px radius, white/tinted bg per card, subtle shadow, hover → lift `translateY(-4px)` + soft plum shadow). Each card: mono index (accent-colored), title (Fraunces 22px/600), description (14px `#5c5058`), tech line (12px uppercase-weight, accent color) with trailing arrow.
- 4 placeholder cards — replace with real project name/description/tech/link/accent color.

### 05 — Education (cream bg)
- Label, H2 "Paper trail". Two rounded cards (lavender `#e9e2ee` and powder blue `#e4ecf1`), large serif numeral (01/02) + degree title (16.5px/700) + institution (14px, tinted).

### 06 — Contact (plum bg, cream text)
- Label, H2 "Let's build something worth bookmarking." (48px/32px mobile), supporting paragraph (`#c2b6c4`).
- 3 pill buttons (email — rose `#c9899c`; phone & LinkedIn — dark plum `#4a3f54`), wrap naturally on narrow screens.

## Interactions & Behavior
- Nav links are anchor-scroll (`scroll-behavior: smooth`) to section ids.
- Mobile hamburger toggles boolean `menuOpen` state; menu closes on link click.
- Buttons/links use color-only hover transitions; project cards get lift + shadow on hover.
- Bio shape animation: CSS `@keyframes bloom`, 4s ease-in-out infinite, morphing border-radius corners + rotate + scale.
- Résumé button downloads a static PDF (`resume_maria.pdf`).

## State Management
- `menuOpen: boolean` — mobile nav dropdown visibility.
- Projects data: array of `{ num, name, desc, tech, link, bg, accent }` — data-driven list, not hand-authored markup per card.

## Design Tokens
**Colors**
- Base: cream `#fbf5ee`, peach `#f6ece4`, plum (dark sections) `#3d3446` / card `#4a3f54`
- Accents: dusty rose `#c9899c` (primary CTA), rose-hover `#b06f85`, blush `#f3e4dc`, powder blue `#e4ecf1` / `#a9c6dc`, dusty pink `#f1e2e6` / `#e0a8b8`, lavender `#e9e2ee`, terracotta `#c17c5e`
- Text: `#3f3542` (headings on light), `#5c5058` (body on light), `#f3e9e2` (headings on dark), `#d8ccd4` (body on dark)

**Typography**
- Display/headings: Fraunces (serif), weights 500–700
- Body: system sans (-apple-system/Helvetica Neue/Arial)
- Mono accents (section labels, dates): Space Mono, 400/700
- Scale: H1 66px/38px, H2 40px/28px, contact H2 48px/32px, body 14–17px, labels 11–12px

**Spacing**
- Section padding: 90–110px vertical / 56px horizontal desktop, 24px horizontal mobile
- Max content width: 1180px, centered
- Label-grid column width: 180px

**Shape language**
- Rounded corners throughout: 14–22px on cards, 100px (full pill) on buttons/tags/chips
- Soft shadows on hover only (no static borders/outlines) — `box-shadow: 0 14px 28px -10px rgba(91,64,86,0.25)`

## Assets
- Fonts via Google Fonts: Fraunces, Space Mono (plus system sans body font).
- `resume_maria.pdf` — static résumé, linked from nav/mobile menu.
- No icons/images beyond the animated CSS gradient blob.

## Responsive Behavior
Single breakpoint at 768px:
- Nav collapses to circular hamburger + dropdown.
- H1/H2/contact-H2 sizes reduced (66→38, 40→28, 48→32).
- Language chip row and all label/content card grids collapse to single column.
- Project grid collapses to 1 column.
- Section horizontal padding reduces from 56px to 24px.
- Bio shape shrinks from 70px to 46px and repositions closer to the corner.

## Files
- `Maria Portfolio (Pastel).dc.html` — full design source (structure + inline styles + logic for mobile menu toggle and project list rendering). Authoritative reference for exact markup order, inline styling values, and behavior.
