# Brief v4: cinematic upgrade (builds on v3 palette + content)

User: "modern, 3D, animations, transitions, video-style cuts, cinematic shots, camera tracking,
variety of scrolls, multiple interactive cards, toggling". User disliked neon; keep v3 palette.

## Palette / type (unchanged from v3, plus dark theme)
Light: paper #F3F0E8, surface #FBFAF6, ink #16161A, muted #6B6A66, line #D9D5CB, accent #2340D0.
Dark (toggle): bg #0F0F12, surface #17171B, ink #EDEBE6, muted #8E8C87, line #2A2A30, accent #8EA2FF.
Instrument Serif display, Inter body, JetBrains Mono labels. Accent only for links, markers, metric numbers.
All content from lib/content.ts. No phone/email/address. No invented facts.

## Page sequence (full-width; the v3 sticky sidebar becomes a slim fixed top bar:
name left, section links centre (desktop), theme toggle + "Recruiter/Engineer" toggle right; mobile: menu)
0. **Intro cut** (<=1.2 s, skippable, once per session): ink panel with a 0-100 counter and the name,
   then a vertical shutter wipe (two panels split) reveals the page. Reduced motion: none.
1. **Hero = 3D camera track** (`components/v4/hero-scene.tsx`, built separately; see interface below).
   Section height 300vh with a sticky full-viewport canvas. Over it, HTML overlay chapters that fade/
   mask-reveal at progress 0, .33, .66: (a) name huge + role, (b) "Backend + retrieval + LLM features",
   (c) "4 projects with measured results ↓". Scroll hint at bottom.
2. **Experience = stacking cards**: each role is a sticky card (top: 96px + i*16px); as the next card
   arrives the previous scales to 0.94 and dims. Samsung first. Impact number large.
3. **Selected work = pinned horizontal scroll** (desktop >=1024: section height = n*100vh, sticky track
   translates X with scroll; mobile: vertical list). Each card ~70vw: number, context, title, then a body
   that depends on the global toggle:
   - Recruiter view: problem (1 line) + 2-3 count-up metrics + links.
   - Engineer view: pipeline (mono arrows), "what I built", stack.
   Toggling flips cards (rotateY 180 with perspective, staggered). Cards tilt in 3D on pointer move
   (max 6deg) with a soft moving highlight. Progress dots for the track.
4. **Also built**: rows; a cursor-following preview card (surface colour, title + line) follows the
   pointer with spring lag on desktop; rows link out.
5. **Recognition + education**: counters; a scroll-velocity marquee of stack names (ink outline text,
   NOT neon) between sections.
6. **Contact**: giant serif "Let's build something." with mask-reveal; magnetic buttons LinkedIn/GitHub;
   coding profiles row; footer.

## Transitions / cuts
- Each section enters with a clip-path wipe (inset 0 0 100% 0 -> 0) on a full-bleed background panel,
  like a film cut; headings use line-mask reveal (translateY 100% -> 0 in overflow-hidden lines).
- Fixed thin scroll progress bar (accent) + bottom-left section counter "02 / 06".
- Smooth scrolling with Lenis (`lenis` package), synced to framer-motion; disabled for reduced motion.

## Hero scene interface (Antigravity builds this file)
`components/v4/hero-scene.tsx`: `"use client"; export default function HeroScene({ progress }:
{ progress: import("framer-motion").MotionValue<number> })` — renders an r3f <Canvas> filling its parent.
Scene: light paper background (transparent canvas over #F3F0E8 / dark bg), four thick rounded glass-ish
slabs (MeshTransmissionMaterial or MeshPhysicalMaterial, subtle tint) floating in a loose spiral, each
with its featured project title via drei <Text> (Instrument Serif not required; default font ok) and a
small accent index number. Soft studio lighting (Environment preset "city" or Lightformers), contact
shadows. Camera moves along a CatmullRomCurve3 driven by progress (0..1): starts wide, dollies and
orbits past each slab (cinematic track), ends looking down the stack. Pointer adds slight parallax.
Reads `document.documentElement.dataset.theme` for dark/light. dpr [1,1.75]; pause when offscreen.
