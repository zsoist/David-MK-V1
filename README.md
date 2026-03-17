# David Sandoval Portfolio

A production-ready personal portfolio built as a fast static React site for GitHub Pages. The design is intentionally calm, technical, and structured to present David Sandoval as a serious early-career builder moving from industrial engineering into software, Python, analytics, and applied AI.

## Why this site is built this way

The portfolio is designed around a few constraints:

- one clear page instead of a bloated multi-route site
- strong hierarchy so a recruiter or collaborator understands the profile in seconds
- premium but restrained visual design instead of a generic starter template
- GitHub Pages deployment with minimal friction
- a content model that is easy to update as more projects become public

The result is a portfolio that feels technical, credible, and easy to maintain.

## Stack

- React 19
- Vite 8
- Custom CSS
- GitHub Actions for Pages deployment

## Project structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg                # Browser icon
│   └── social-preview.svg         # Social sharing image
├── src/
│   ├── components/Icons.jsx       # Inline SVG icon set
│   ├── App.jsx                    # Page composition and section components
│   ├── content.js                 # Main copy, project data, and navigation
│   ├── main.jsx                   # React entry
│   └── styles.css                 # Visual system, layout, motion, responsiveness
├── index.html                     # Metadata, fonts, root HTML shell
├── package.json                   # Scripts and dependencies
└── vite.config.js                 # Static build config for GitHub Pages
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
```

The static output is generated in `dist/`.

## Deploy to GitHub Pages

This repo is configured for the fastest GitHub Pages path without requiring workflow permissions.

1. Run `npm run build:pages`
2. Push the repository to GitHub on the `main` branch
3. In `Settings -> Pages`, choose `Deploy from a branch`
4. Select branch `main` and folder `/docs`

The `build:pages` script generates the Vite production build and copies the static output into `docs/`, which GitHub Pages can publish directly.

## What to customize first

Most content lives in [src/content.js](/Users/daniel/David Portofolio/src/content.js).

That file controls:

- hero copy
- core focus tiles
- selected projects
- experience summaries
- skill groups
- education and AI direction copy
- contact links and launch notes

The current version is intentionally structured so missing facts can be updated without redesigning the page.

## Important content notes

The UI is publication-ready, but a few personal details are intentionally centralized for final confirmation:

- LinkedIn URL
- professional email address
- resume file or download link
- any exact school names, dates, or project outcomes David wants to publish

Those can all be updated in `src/content.js` without changing the layout.

## Design system notes

- Dark neutral base with a restrained blue accent for a more serious technical tone
- Space Grotesk for headings and Manrope for body copy
- Subtle reveal animations, hover states, and active navigation without visual noise
- Responsive layout tuned for desktop, tablet, and mobile
- Semantic sections, visible focus states, and reduced-motion support

## Portfolio strategy

This site is not meant to present David as a generic analyst or a vague AI enthusiast. It is designed to communicate a sharper position:

> A disciplined technical builder with an analytical foundation, real professional experience, and a credible path toward software and applied AI.

That is why the content emphasizes:

- structured execution
- product-minded thinking
- software and Python direction
- applied AI as a real trajectory, not a slogan
- international ambition framed with restraint
