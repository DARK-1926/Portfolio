# v7 brief: "Sticker Collage × Kinetic Colour" (complete restyle, new branch redesign-v7)

User: "completely rebuild, different colours/theme/animation/art style, it should look fabulous."
Must differ from v5 (dark void + periwinkle serif editorial). Style log says avoid: paper/print grain, dark
void + mono HUD, neon (the user hated the neon green). User taste: Lando Norris site, kinetic type, scroll
motion, cursor reveals, flat colour pages, Awwwards level.

## Concept
A student engineer's sticker-bombed laptop lid, made precise. Flat saturated colour fields, monumental
compressed type that stretches with scroll speed, and cut-out "stickers" (portrait, project screenshots,
metric badges) with a thick white die-cut border, slight rotation and soft drop shadow. Clean grid underneath;
the collage sits on top. Playful but exact.

## Colour (flat fields, sampled feel of real vinyl stickers; NO neon, NO gradients)
- Tomato `#E8452C` (hero), Cream `#F3EEE4` (reading sections), Forest `#11392C` (work), Butter `#F5CF57`
  (proof/numbers), Ink `#121212` (text + contact). White `#FFFFFF` only for sticker borders.
- Text on tomato/forest/ink = cream; on cream/butter = ink. Check contrast AA.
- **Sunset scroll (named effect 1):** the page background colour interpolates between section colours as
  each section enters (body background animated from scroll, not hard cuts).

## Type
- Display: **Archivo** variable (Google Fonts, axes wdth 62–125, wght 100–900). Headings in wght 800–900,
  uppercase, tight leading 0.82. **Kinetic:** heading `font-variation-settings: "wdth"` goes 62 → 110 with
  scroll velocity (springy), returning to 62 at rest; on hover a heading widens.
- Body: **Inter Tight** 17–18px. Labels: **JetBrains Mono** 11px uppercase.
- Remove Instrument Serif and the italic-accent pattern entirely.

## Sections
1. **Hero (tomato):** "MOHIT" and "KUMAR" stacked, each line edge to edge (fit to width), cream. The portrait
   cut-out as a big sticker (white die-cut border via CSS `filter: drop-shadow(0 0 0 6px white)`-style stroke —
   implement as stacked drop-shadows or an SVG feMorphology dilate filter on the PNG alpha), rotated -4deg,
   overlapping both lines. 3-4 small stickers around it: "BACKEND + LLM", "IIIT DHARWAD · 9.29", "IIT MADRAS ·
   9.56", "OPEN TO INTERNSHIPS 2027" as rounded label stickers (butter/cream/ink), slightly rotated, draggable
   (framer-motion drag with spring back = playful interaction). Two pill CTAs: "See work ↓", "Resume ↗".
   Stickers peel in on load (scale 0.6→1, rotate from ±20deg, stagger 70ms, spring).
2. **Intro (cream):** one huge sentence (Archivo 800, mixed case allowed here) with the key nouns as inline
   mini stickers (tiny project screenshots / logos inside the line of text).
3. **Selected work (forest):** keep the WebGL gallery + case study overlay (work-gallery.tsx, case-study.tsx)
   but restyle: planes get a white border, titles in Archivo, background forest, accent butter. Case study
   overlay: cream panel, ink text, metric numbers in tomato Archivo 900.
4. **Experience (cream):** stacking cards keep, but each card is a sticker sheet: white card, 4px ink border,
   12px radius, hard offset shadow `8px 8px 0 #121212`, rotated ±1deg; impact number in tomato.
5. **Smaller experiments (cream→ink):** list rows; **photo trail (named effect 2)**: while the pointer moves over
   the list, the hovered project's screenshot stickers are dropped along the path (max 6, each fades/shrinks
   out after 700ms), white bordered, random ±6deg rotation. Touch: show a thumbnail inline instead.
6. **Proof (butter):** numbers as giant Archivo 900 stamps (8th, 4th, 25%, 26/26, 2, 155) with small mono
   captions; they "stamp" in (scale 1.3→1, slight rotate settle) when scrolled into view.
7. **Stack (cream):** keep the simple-icons logos but as a grid of round vinyl stickers (white disc, logo in
   brand colour, slight rotation), hover = lift + rotate to 0.
8. **Contact (ink):** "LET'S BUILD" edge to edge in cream; email (copy), LinkedIn, GitHub, Resume as big
   sticker buttons; coding profiles list; footer.

## Global
- Lenis smooth scroll stays. Remove the custom cursor (use native) except a small "drag" hint on stickers.
- Top bar: name left, Recruiter/Engineer toggle, Resume, menu; colour follows the section (ink or cream).
- Keep: lib/content.ts data, email + resume links, no phone, privacy check in shots/shoot.cjs.
- Reduced motion: no kinetic width, no peel-in, no trail; colours still change (instantly).
- Phone 390: hero lines still edge to edge; stickers fewer (2) and not draggable; no horizontal scroll;
  tap targets ≥ 44px; 100svh.

## Done when
shoot.cjs passes at 1440 and 390 (leaks [], hscroll false, errors []), and screenshots of every section at
both widths look finished (no overlaps, readable contrast, name readable in the first frame).
