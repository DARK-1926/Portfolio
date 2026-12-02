# Brief v5: award-level rebuild (replaces v4 look; keep v4 mechanics that work)

User verdict on v4: "looks so simple, nothing interesting". Award references (spec/refs, Lusion, igloo.inc,
Dennis Snellenberg, Robin Noguier, Olivier Larose) share: real IMAGERY and WebGL as the main medium, huge
kinetic type, a portrait hero, image-distortion galleries, curved section transitions, magnetic UI,
cursor-following image previews, rolling-text hovers. v4 had none of the imagery. v5 fixes that.

## Palette / type
- Cinematic chapters are DARK: bg #0E0E10, ink #F1EEE8, muted #8A877F, accent #8EA2FF (soft periwinkle,
  never neon). Content chapters are PAPER: #F3F0E8, ink #16161A, accent #2340D0. Transitions between
  them are curved SVG wipes (the boundary bulges as you scroll, Dennis-style).
- Type: Instrument Serif (display, huge, italic accents), Inter (body), JetBrains Mono (labels).

## Assets available
- `public/me-cut.png` (portrait cut-out, transparent; 400px source, display <= 520px tall) and `public/me.jpg`.
- `public/work/{seance,smartlink,aetheris,devrhythm,mtech}.jpg`: real screenshots of live projects (1440x900).
- Featured projects WITHOUT live sites (JobMatch, Kerala, RTOS, Price Monitor) need generated POSTERS:
  write `scripts/posters.html` + a playwright script (`require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')`,
  `chromium.launch({channel:'chrome'})`) that renders 1440x900 posters to `public/work/<slug>.jpg`:
  a dark or paper background, project title in Instrument Serif, the headline metric huge, the pipeline or
  a simple drawn diagram (SVG lines/nodes: e.g. JobMatch retrieval pipeline, Kerala farm/plant network dots,
  RTOS timeline bars, price line chart). Must look like designed editorial posters, not slides.

## Sequence
0. Intro: counter 0-100 + name, curved wipe out (keep v4 logic, restyle dark).
1. **Hero (dark)**: text-behind-subject. Giant "MOHIT KUMAR" in serif runs as a slow horizontal marquee
   BEHIND the cut-out portrait (z-order: marquee < portrait < small overlay text). Scroll makes the marquee
   speed up (velocity) and the portrait scale 1 -> 0.85 with slight parallax. Mouse: portrait tilts +-4deg.
   Small overlay: role line, location "Dharwad, India", status "Open to internships · 2027", magnetic round
   "Scroll" button. Bottom-left: GitHub/LinkedIn rolling-text links.
2. Curved wipe to paper. **Intro statement**: one big paragraph (from person.summary + roles) with
   word-by-word scroll reveal (opacity .15 -> 1 as you scroll), like award-site manifestos.
3. **Selected work (dark, WebGL)**: `components/v5/work-gallery.tsx` (built by Antigravity, see interface).
   Pinned 400vh section; images on slightly curved planes in a horizontal 3D strip, scroll moves the camera,
   velocity bends/RGB-shifts the images, hover zooms. Click -> **case study overlay** (built by Sonnet): fullscreen
   panel slides up with the image, title, Recruiter/Engineer toggle content (problem, metrics count-up,
   pipeline, built, stack, links). Esc/close button. Items = the 4 featured + DevRhythm (5).
4. Curved wipe to paper. **Experience**: keep v4 stacking cards but restyled with a large serif index and
   the impact number.
5. **Also built**: list rows (Smart Link Hub, Aetheris, FinDKG, IIIT M.Tech portal, The Port of 404 /
   hack404 entry last) with a cursor-following IMAGE preview (the screenshot, 320x200, spring lag, slight
   rotation by velocity). Rows have rolling-text hover.
6. **Recognition**: counters + a velocity marquee of stack names (outline serif).
7. **Contact (dark)**: giant "Let's work together" with the small round portrait, magnetic circular
   "Get in touch" button -> LinkedIn, rolling-text links, coding profiles, local time "Dharwad" clock, footer.

## Global interaction
Lenis smooth scroll; custom cursor (small dot, grows with label "View"/"Open" over projects; hidden on touch);
magnetic buttons; rolling text (two stacked copies, translateY on hover); fixed top bar (name, links,
Recruiter/Engineer toggle, theme toggle optional). Reduced motion: no Lenis/marquee/WebGL motion.
Privacy: no phone/email/address. Data only from lib/content.ts (Price Monitor has no live link now).

## work-gallery interface (Antigravity)
`"use client"; export default function WorkGallery({ items, progress, onOpen }: { items: { title: string;
image: string; index: number }[]; progress: import("framer-motion").MotionValue<number>; onOpen: (i: number) => void })`
Renders an r3f <Canvas> filling its parent (parent is a sticky 100vh box). Planes 16:10 on a gentle arc,
custom ShaderMaterial: uniforms uTexture, uVelocity (bend + RGB split proportional to scroll velocity),
uHover (zoom/brighten), uTime; title + index via drei <Text> under each plane (ink #F1EEE8). Pointer
hover via raycast sets cursor pointer + onOpen on click. Textures via useTexture. dpr [1,1.75].
