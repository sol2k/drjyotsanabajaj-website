# Impeccable — Design Vocabulary (Kimi adaptation of pbakaus/impeccable)

## Context files (keep in repo)
- `PRODUCT.md` — who the site is for, what it must do, constraints. Write once, update on direction changes.
- `DESIGN.md` — the visual system: palette, type, spacing, components. Every design change must stay on-brand with it.

## Steer vocabulary (pick deliberately, never default)
- `bolder` amplify safe designs · `quieter` tone down loud ones · `distill` remove what the page doesn't need · `colorize` · `typeset` fix fonts/hierarchy/sizing · `layout` fix spacing/rhythm · `animate` transitions/feedback · `delight` personality
- Finishers: `polish` = final pass before ship · `harden` = edge cases, overflow, errors · `adapt` = all screen sizes · `optimize` = loading/rendering performance · `clarify` = rewrite unclear copy

## Review (mandatory before every ship)
- **critique** — scored UX review: hierarchy, clarity, usability. Fix highest-impact findings first.
- **audit** — technical check ranked P0 (blocking) → P3 (polish): accessibility, contrast, performance, responsive behavior.
- Narrow targets beat whole-page glances: review one section closely.

## Slop detector tells (63-rule engine, adapted — self-check before every commit)
Never ship: Inter-for-everything · purple-to-blue gradients · cards nested in cards · gray text on colored backgrounds · rounded-square icon tile above every heading · cramped/inconsistent padding · skipped heading levels · tiny text · low contrast text on busy backgrounds.

## Project rule
Static HTML/CSS: before each push, render the page at desktop + mobile width and run critique + slop self-check on what I see. No page ships unchecked.
