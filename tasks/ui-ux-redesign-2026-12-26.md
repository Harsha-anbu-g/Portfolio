# Home page UI/UX redesign, 2026-12-26

Goal: a recruiter on a phone, or an engineer on a laptop, understands who Harsha is and what
was built, in far less scrolling. The Paper & Gold identity stays: same palette, Lora and
Poppins, still hero, dark bands. The layout, reading order and controls are rebuilt.

Before: 14,928px tall at 1440 wide, 23,724px at 390 wide.

## Rules this work keeps

- Paper & Gold, one theme, ink-filled buttons, gold as an accent only.
- Hero stays still. Headline "Software Engineer". No resume button, no stats band.
- Job bullets, job titles and Towinly numbers stay word for word. Punctuation may change
  where an em dash has to go.
- `/towinly/` and `/deep-work/` must look exactly as they did.
- Nothing is committed or pushed until Harsha approves it.

## System

- One container (1160px max) shared by the menu and every section.
- Tokens for type, space, colour and motion in `src/styles/tokens.css`.
- No ghost words and no small capital label above every heading.
- Gold text on paper uses a darker gold so small text passes contrast.
- Content is visible without scripts. Motion runs once, only on two pieces.

## Checklist

### Foundations
- [x] Tests first for text, contact, chart and profile data
- [x] `src/lib` helpers: text, contact, chart, motion, useActiveSection
- [x] `src/styles` tokens, layout, controls; fonts served from the site itself
- [x] Icon, SectionHead, CopyButton

### Sections
- [x] Menu: sentence case, current section marked, Escape closes, Deep Work kept
- [x] Hero: same picture and words, text on the shared left edge, phone photo is smaller
- [x] Towinly: product screens first, the seven-step trust ladder, numbers as a plain row
- [x] About: first paragraph large, facts beside it
- [x] Experience: role on the left, bullets on the right, short list on phones
- [x] Skills: one table, core skills large
- [x] Projects: real screens and a real benchmark chart, no boxes
- [x] Coursework: terms as a list, course details open in place
- [x] Beyond Code: the eight books as a pile, the journal photo opens
- [x] Contact: copy buttons, labelled form, a fallback when no email app opens
- [x] Footer: one slim band

### Checks
- [x] Build, lint, unit tests, Towinly number check
- [x] Widths 320 to 1920, nothing past the edge
- [x] Keyboard, reduced motion, print, contrast
- [x] `/towinly/` and `/deep-work/` compared with the old build, every element's box and style
- [x] Fresh testers, with fixes after each round
- [x] Copy pass on every changed line
- [x] PRODUCT.md updated

## Result

Approved by Harsha and pushed on 2026-12-26. Lint, unit tests and the build pass. The page was
checked in Chrome and in Safari's engine from 320 to 1920 wide, and with text at 150% and 200%.
The last tester's findings (keeping a visitor's place, chart names with enlarged text) were fixed
and checked by the author. The final recheck by a new tester was stopped on Harsha's request.
It was not tested on a real iPhone.
