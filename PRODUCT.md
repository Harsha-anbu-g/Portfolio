# Product

## Register

brand

## Users

Recruiters, hiring managers, and engineers evaluating Harsha (Harshavardhan Anbuchezhian Gowri) for software engineer roles in Canada. They skim on desktop or mobile, usually arriving from his resume, LinkedIn, or GitHub, and decide within a minute whether to dig into projects or reach out.

## Product Purpose

A single-page portfolio (React + Vite, deployed on Vercel at harshavardhanag.com) that mirrors and expands his resume: featured project (Towinly), more projects, experience, skills, coursework, and a personal "Beyond Code" section. Success = a recruiter contacts him or opens a project's live demo/GitHub.

## Brand Personality

Disciplined, warm, hands-on. Professional engineer first, with a genuine personal side (reading, fitness, travel, chess). Confident but not flashy.

## Anti-references

- Generic AI-generated portfolio templates (identical card grids, gradient text, glassmorphism).
- Anything that departs from the established live design: the deployed site IS the design system; changes refine it, never replace it (owner's standing rule).
- Overly playful or meme-y personal sites; this is a job-search asset.

## Design Principles

- The live design is the base. New sections follow the visual system below; they do not bring a new look.
- Content is data-driven from `src/data/profile.js`; components render it. Never hardcode resume facts in components.
- Every section earns its place for a recruiter; personal content (Beyond Code) humanizes but stays tidy and scannable.
- Fast and mobile-solid: the owner reviews every change on localhost before it ships; mobile tap targets and performance have been deliberately tuned.

## Accessibility & Inclusion

- Text contrast is 4.5:1 or better on every background. `src/styles/tokens.css` says which gold goes where.
- Press targets are at least 44px tall, except links inside a sentence.
- Every animation stops for `prefers-reduced-motion`. Content never waits for a script or an animation to become visible.
- Icon-only links and buttons carry an `aria-label`. Pictures have alt text that says what they show.

## Visual system: Paper & Gold

Palette and fonts locked 2026-07-10 (owner: "I love the golden one"). Home page layout rebuilt 2026-12-26.

- Fonts: Lora for headings and the hero name (first name in gold italic), Poppins for everything else, both served from the site (`src/styles/fonts.css`). One theme, no dark or light switch.
- Colours, type sizes and spacing: `src/styles/tokens.css` is the record. On paper, gold words use `--gold-text` and gold graphics use `--bronze`. `--gold` is for the dark bands.
- Dark bands: Hero, Skills, Coursework, Contact and Footer, and the menu everywhere. The sections between them are paper.
- Buttons: ink-filled pills on paper, cream-filled pills on the dark bands, an outline for the second choice. Gold is never a large button fill (owner rejected mustard fills).
- Page frame: one container shared by the menu and every section, and one heading style (`SectionHead`). No watermark words, no small capital label above a heading.
- The rail: Experience, Skills and Coursework hang from a narrow left column (who, when, which) with the detail on the right (`.rail` in `layout.css`).
- Hairlines and space separate things. Boxes are the exception: the ink-filled Why Towinly card (owner's request) and the benchmark chart.
- One label device, the gold `.chip`: Personal Project, Featured above.
- Towinly is a personal project, never a job or a company (owner, 2026-12-29): no "founder" anywhere, and it stays out of Work Experience.
- Pictures are real: product screens, and a chart drawn from the benchmark's result files.
- The hero photo fades into the dark band: to the left on laptops, upward on phones. Never a hard edge (owner, 2026-12-26).
- Breakpoints are in `em`, so a visitor who enlarges the browser's text gets the phone layout before anything is cut.
- Under 860px, long text folds behind one button (`ui/Fold.jsx`). Print unfolds everything (`print.css`).
- The Trust Ladder is a staircase on laptops only. Below 1024px it is seven equal layers, step 1 on top; steps there looked upside down (owner, 2026-12-26).
- Motion: the greeting and the edges of the trust staircase. Each runs once. The hero is otherwise still (owner's rule).
- `/towinly/` and `/deep-work/` have their own styles. `src/index.css` holds only the base that the home page and `/towinly/` share.
- History: the orange and dark look is at commit c847e27, the Paper & Gold layout before 2026-12-26 at 59cfc96.
