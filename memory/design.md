# Design System — Bajaj IVF Website

## Direction
Warm, trustworthy, medical-but-warm. Clarity beats cleverness. No dark patterns, no aggressive popups.

## Anchor: Organic
Earth-warm palette, humanist serif, rounded corners, soft organic blob/peach shapes. Anchor tokens locked; if render drifts, anchor didn't hold.

## Palette (SAMPLED FROM BRAND SCREENSHOT 2026-12-23 — this is the real identity, NOT green)
- CTA orange `#F08F35` (button fills, ECG line, accents; dark-brown text #3A2410 on top)
- Terracotta `#985C5A` (eyebrows, italic accent words, quote marks)
- Ink `#463832` headings, `#6F584C` body-soft
- Dark cocoa `#33211B` → `#4A2F24` (footer, topbar, page heroes, CTA band, mobile menu)
- Cream `#FDF9F5` page ground; peach tints `#FAF0E7`, `#FBE3CF`; hairlines `#EFDFCE`
- Links: burnt orange `#B05E14` (4.5:1 on cream), hover `#8A4706`
- Old green palette was WRONG (sampled WP defaults by mistake — never reuse). No green anywhere, including buttons (WhatsApp buttons are cocoa .btn-wa; in the dark mobile menu they are peach-outlined ghost buttons).

## Typography
- Headings: Fraunces (serif, weight 560–640). Body: Outfit 16–18px, line-height 1.6. font-display: swap. NOT Inter.

## Layout rules
- Max width 1180px, generous whitespace. Mobile-first: hamburger <1060px, 44px+ targets.
- Every page ends with a CTA (call / WhatsApp). Real photos > stock.
- Signature detail: ECG heartbeat line (orange on light, mint-peach glow on cocoa) + peach orbs.

## Components
- Sticky glass header with phone + orange "Book Appointment" (dark text) button.
- Light hero (cream + peach radial glows), cocoa interior page-heroes, white heart-card with ECG.
- Trust signals near top: 5.0 Google rating, 69 reviews (real data only).
- Services grid (orange-underline hover cards), process steps with outlined numerals, FAQ accordion (details/summary).
- Footer: NAP identical everywhere, hours, socials, medical disclaimer. Logo on white .logo-tile.
- Mobile menu: full-width stacked link rows (.mobile-menu nav flex-column, a display:block), full-width CTA buttons, .brand-name nowrap.

## Motion
Reveal-on-scroll fade-up (JS-gated, content visible without JS), counters, ECG draw-on-scroll, orb float. Transform/opacity only. Respect prefers-reduced-motion.
