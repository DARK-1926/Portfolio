# v6 improvements spec (hero, one effect, type and spacing, phone pass)

Follows art-direction 5b/5c + Unslop checklist, transitions-effects 4b, cinematic-scroll 6c. See spec/refs.md.
Keep everything else in v5 as is. Data stays in lib/content.ts. No phone number anywhere.

## Problems seen in the current build (screenshots 1440 and 390)
- Hero name is never readable: the marquee shows "HIT KUMA" / "T KUMA". Name must read in the first frame.
- Too many CTAs in the hero (GitHub, LinkedIn, Resume, Scroll) on top of the top-bar Resume (Unslop: max two).
- Phone: corner links collide with the portrait; status line wraps, so its dot floats alone; top-left label
  breaks into 3 lines; scroll button overlaps the portrait.
- Pulsing/"live" dot style status = AI tell.

## 1. Hero wireframe (blocks first)
```
[corner TL: name/role label]          [corner TR: HUD: 01 / INTRO · 00% · Dharwad 14:32 IST]
[        MOHIT KUMAR  (edge to edge, one line, static)                                    ]
[                 portrait cut-out, dead centre, overlapping the title's lower half       ]
[corner BL: 2-line body copy]                                [corner BR: pill tabs: Work · Resume]
```
- Title: one line "MOHIT KUMAR", Instrument Serif, `font-size: clamp(4.5rem, 17.5vw, 17rem)`, letter-spacing
  -0.02em, fitted edge to edge with 24px side gutters (use a measured fit: scale the font so the line width
  equals the viewport minus gutters; recompute on resize). "KUMAR" in the accent colour, italic. No marquee.
  Subtle scroll motion only: title moves up 0 → -8vh and portrait scales 1 → 0.92 over the hero's height.
- Z-order: title behind, portrait in front (cut-out), so the head overlaps the letters (premium recipe).
- About 60% empty space: remove the second big line; keep the role label small.
- Corner labels: JetBrains Mono 11px, uppercase, letter-spacing 0.14em, muted colour, thin 1px rules
  above/below the corner blocks. A faint 12-column grid (1px lines at 4% opacity) behind the hero, desktop only.
- Bottom-left body: 2 lines max: "Backend + LLM engineer. B.Tech CSE @ IIIT Dharwad, BS Data Science @ IIT Madras."
- Bottom-right: exactly two pill tabs: "Work ↓" (scrolls to #work) and "Resume ↗". Remove the separate
  GitHub/LinkedIn/Resume stack and the round Scroll button from the hero (GitHub/LinkedIn stay in contact and menu).
- Status "Open to internships · 2027": plain text in the TR corner under the HUD, no dot.

## 2. Named effect: flashlight reveal (hero portrait)
- Base layer: the cut-out rendered duotone (CSS filter: grayscale(1) contrast(1.1) + accent tint via an overlay
  with mix-blend-mode: color, clipped to the cut-out's alpha with `mask-image: url(/me-cut.png)`).
- Top layer: the colour cut-out, revealed through `mask-image: radial-gradient(circle 160px at var(--x) var(--y), #000 60%, transparent 100%)`.
  --x/--y follow the pointer with a spring (stiffness 300, damping 30); radius eases 0 → 160px over 400ms on
  pointerenter of the hero, back to 0 on leave.
- Touch / no hover (`@media (hover: none)`): show the colour portrait, no effect.
- Reduced motion: colour portrait, no spotlight animation.
- Only this one effect is added. Do not add others.

## 3. HUD chrome (cinematic-scroll 6c: one scroll = one arc)
- Fixed tiny mono HUD in the top-right under the nav on desktop (in the top bar on phone, single line):
  `01 / INTRO · 23% · DHARWAD 14:32 IST`. Section name comes from the section in view
  (Intro, Work, Experience, Experiments, Proof, Stack, Contact); percentage = page scroll; time updates each minute.
  Replace the existing bottom-left "02 / 06" counter if there is one (one HUD, not two).

## 4. Type and spacing pass (Unslop)
- Spacing on a 4-point scale (Tailwind default steps; no odd px values in new code).
- One accent colour only (existing periwinkle on dark, ink blue on paper). No glows, no gradient text.
- Consistent radius: pills 999px, cards 16px, images 8px.
- Section headings: same scale everywhere: `clamp(2.75rem, 7vw, 6.5rem)`, line-height 0.92.
- Body text min 16px on phone, line length ≤ 68ch.

## 5. Phone pass (390 × 844)
- Hero: title fits one line edge to edge; portrait centred, max-height 58svh, bottom-aligned; corner blocks
  never overlap the portrait (body copy above the pills, pills sit over a 16px dark gradient at the bottom).
- Top bar: name, Recruiter/Engineer toggle, menu; HUD as a single 10px line under it; no wrapping.
- Tap targets ≥ 44px; no horizontal scroll; `100svh` not `100vh`.
- Hide the custom cursor and the hero spotlight on touch.

## Done when
`node shots/shoot.cjs v6 http://localhost:3007` prints leaks [], hscroll false, errors [] at both widths, and
screenshots of the hero at 1440 and 390 show the full name on one line with the portrait over it.
