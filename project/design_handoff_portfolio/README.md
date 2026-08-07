# Handoff: Senior Developer Portfolio (Maria Helena)

## Overview
A single-page personal portfolio site for a senior frontend developer: bio/hero, work experience, skills, projects, education, and contact. Editorial black-and-white aesthetic (H&M/Zara-inspired), with a playful looping geometric shape animation and a responsive mobile nav.

## About the Design Files
The bundled file (`Maria Portfolio.dc.html`) is a **design reference built in HTML** — a high-fidelity prototype of the intended look, layout, and behavior, not production code to copy directly. Recreate this design in the target codebase's existing environment (React, Vue, etc.) using its established patterns and component libraries. If no environment exists yet, plain semantic HTML/CSS/JS or a lightweight framework (e.g. Vite + React) is a reasonable default.

## Fidelity
**High-fidelity.** Colors, typography, spacing, and interactions below should be treated as final and recreated pixel-accurately.

## Screens / Views
Single scrolling page, six sections, sticky top nav.

### Nav (sticky, `z-index:10`, white bg, 1px black bottom border)
- Desktop (>768px): logo "MARIA HELENA" (Bodoni Moda, 20px/700) left; right-aligned link row (Bio, Experience, Skills, Projects, Education, Contact — 12px, 500 weight, uppercase, letter-spacing .12em, black, hover `#999`) + black "RÉSUMÉ" pill button (white text, 11px 20px padding) linking to a downloadable PDF.
- Mobile (≤768px): link row hidden; a 38×38px hamburger button (two 18px horizontal bars) appears, toggling a full-width dropdown menu (white bg, links stacked with 1px `#eee` top dividers, résumé button full-width at the bottom).

### 01 — Bio
- Small mono label "01 / BIO" (Space Mono 12px, `#666`, letter-spacing .15em).
- H1 (Bodoni Moda, 76px desktop / 40px mobile, weight 600, line-height 1.02): 4-line headline ending "Interfaces that don't break under pressure."
- Paragraph, 17px/1.75, `#333`, max-width 560px — bio copy.
- A 64×64px black square positioned top-right of the section, animating via `shapeMorph` keyframes (2s ease-in-out infinite): morphs between circle → square → diamond shapes while rotating 360° and scaling between 0.9–1.15. Shrinks to 44×44px and repositions on mobile.
- Below: 3-column language row (Portuguese/Native, English/Fluent C1, French/Professional) bordered top/bottom 1px black, columns divided by 1px black borders; stacks to a single column with top dividers on mobile.

### 02 — Experience (black bg, white text, full-bleed section)
- Label "02 / EXPERIENCE", H2 "Where I've been useful" (Bodoni Moda 44px / 30px mobile).
- Repeating row pattern per job: 190px date column (Space Mono 12px `#999`) + content column (role title 20px/700, company in `#999`), bullet list (14.5px, `#ccc`, line-height 1.8). Rows separated by 1px `#333` top borders. Grid collapses to single column (date stacked above content) on mobile.
- Three entries: GoFasti (Apr 2024–Present), Control IT (Oct 2023–Apr 2024), Iteris (May 2023–Sep 2023).

### 03 — Skills (white bg)
- Same 190px-label / content grid pattern as experience, 3 rows: Frontend, Backend, Testing & tooling — each a wrapped inline list of skill tags (15px/500, no chips/borders, just plain text separated by flex gap 26px).

### 04 — Projects (white bg, top border 1px black)
- Label, H2 "Things I've shipped", small gray note that these are placeholders.
- 2-column grid (1px gap, black background showing through as hairline dividers, 1px black outer border) of project cards; collapses to 1 column on mobile. Each card: white bg, hover → `#f4f4f4`; mono index number (11px `#999`), title (Bodoni Moda 24px/600), description (14px `#444`), tech stack line (11.5px uppercase bold) with trailing arrow.
- 4 placeholder cards currently — replace with real project name/description/tech/link.

### 05 — Education (white bg)
- Same label-grid pattern, 2 rows with a large "01"/"02" numeral instead of a date, degree title (17px/700) + institution (14px `#555`).

### 06 — Contact (black bg, white text)
- Label, H2 "Let's build something that doesn't 404." (56px / 34px mobile), supporting paragraph (`#aaa`).
- 3-across link row (email, phone, LinkedIn), each flex:1 min-width 220px, 1px `#333` dividers, hover → `#999`, text ends with "→". Wraps naturally on narrow screens.

## Interactions & Behavior
- Nav links are anchor-scroll (`scroll-behavior: smooth` on `html`) to section ids.
- Mobile hamburger toggles a boolean `menuOpen` state; menu closes on link click.
- All links/buttons use a simple color-only hover transition (no transform), except project cards which get a background hover.
- Bio shape animation: CSS `@keyframes shapeMorph`, 2s, `ease-in-out`, infinite, cycling `border-radius`, `rotate`, and `scale`.
- Résumé button downloads a static PDF (`resume_maria.pdf`).

## State Management
- `menuOpen: boolean` — mobile nav dropdown visibility, toggled by hamburger button, reset to `false` on link click.
- Projects data is a simple array of `{ name, desc, tech, link }` — treat as a data-driven list (CMS, JSON, or hardcoded array), not hand-authored markup per card.

## Design Tokens
**Colors**
- Black `#000000`, white `#ffffff`
- Grays: `#333`, `#444`, `#555`, `#666`, `#999`, `#aaa`, `#ccc`, `#eee`, `#f4f4f4`

**Typography**
- Display/headings: Bodoni Moda (serif), weights 500–800
- Body: Helvetica Neue / Arial / system-ui
- Mono accents (labels, dates): Space Mono, weights 400/700
- Scale: H1 76px/40px, H2 44px/30px, contact H2 56px/34px, body 14–17px, labels 11–12px

**Spacing**
- Section padding: 100–120px vertical / 56px horizontal desktop, 24px horizontal mobile
- Max content width: 1180px, centered
- Label-grid column width: 190px

**Other**
- Borders: 1px solid black (light sections), 1px solid `#333` (dark sections)
- No border-radius anywhere except pill nav/résumé buttons (`border-radius: 100px` equivalent — fully rounded)
- No shadows

## Assets
- Fonts loaded via Google Fonts: Bodoni Moda, Space Mono (plus system Helvetica Neue).
- `resume_maria.pdf` — static résumé file, linked from the nav/mobile menu.
- No icons or images beyond the animated CSS shape.

## Responsive Behavior
Single breakpoint at 768px:
- Nav collapses to hamburger + dropdown.
- H1/H2 sizes reduced (see above).
- All 2-column grids (language row, experience/skills/education label-content rows, project grid) collapse to 1 column.
- Section horizontal padding reduces from 56px to 24px.
- Bio shape shrinks from 64px to 44px and repositions closer to the corner.

## Files
- `Maria Portfolio.dc.html` — full design source (structure + inline styles + component logic for the mobile menu toggle and project list rendering). This is the authoritative reference for exact markup order, class-free inline styling values, and behavior.
