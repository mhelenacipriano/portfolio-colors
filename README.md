# Maria Helena — Portfolio

Personal portfolio site for a senior frontend developer: bio, work experience, skills,
projects, education, and contact — built as a single-page React app matching the
"Pastel" design (cream/ivory base, dusty rose, powder blue, plum and terracotta accents).

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) (JavaScript)
- Plain CSS (design tokens + a single 768px breakpoint), no CSS framework
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (headings) and
  [Space Mono](https://fonts.google.com/specimen/Space+Mono) (labels/dates) via Google Fonts

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint      # oxlint
```

## Project structure

```
src/
  components/   # Nav, Bio, Experience, Skills, Projects, Education, Contact
  data/         # portfolio.js — experience/skills/projects/education content
  index.css     # design tokens, keyframes (bio "bloom" shape), responsive rules
public/
  resume_maria.pdf   # downloadable résumé linked from the nav
```

Section content (experience entries, skill tags, project cards, education) lives in
`src/data/portfolio.js` — edit that file to update copy without touching components.
The Projects section currently ships with 4 placeholder cards; swap in real project
name/description/tech/link/color there.
