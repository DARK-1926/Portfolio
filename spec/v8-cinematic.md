# v8: make v7 cinematic (keep the sticker identity, palette and data)

User: "more creative and cinematic, this is too bland". One idea through every screen: **the portfolio is a
film reel of stickers** — every section is a "scene" with a cut, a camera move and a title card.

1. **Opening title sequence (≤2.2s, skippable, once per session):** black letterbox bars (12vh) close in, a
   mono counter "SCENE 00 → 01" ticks, then the bars split open vertically to reveal the tomato hero. The
   name letters drop in one by one with a heavy spring; stickers slap on after (with a tiny screen shake, 4px, 120ms).
2. **Hero camera move (pinned, 200vh scroll):** scroll = dolly in. The portrait sticker scales 1 → 2.6 and
   rotates -4 → 0 while MOHIT slides left and KUMAR slides right off screen (parallax at different speeds);
   stickers fly outward. At the end the portrait's colour fills the screen and cuts to the intro.
3. **Scene cuts between sections:** a full-screen colour wipe (the next section's colour) with a diagonal
   clip-path, 700ms, plus a mono title card "SCENE 03 — SELECTED WORK" that holds 300ms. Driven by scroll
   position (scrubbed), not by time, so it never blocks reading.
4. **Work as a horizontal pinned track:** projects slide sideways as you scroll down (pinned section); each
   screenshot is a sticker with depth parallax (image moves slower than its frame); the active one is in focus,
   others slightly blurred and scaled 0.85 (rack focus). Keep the case-study overlay on click.
5. **Masked type reveals:** big section headings are revealed through a moving mask (letters rise from a
   baseline line), and one heading per section fills with a project screenshot (background-clip: text) on hover.
6. **Film details:** subtle animated film grain overlay (canvas, 4% opacity, off on reduced motion), a tiny
   persistent HUD "SCENE 04/08 · 00:01:23" timecode that advances with scroll, letterbox bars that briefly
   appear during cuts.
7. **Proof scene:** numbers count up like a slot machine (digit columns roll), stamped on butter.
8. **Ending credits:** contact section scrolls like end credits (names of tools/roles rolling up slowly), then
   "LET'S BUILD" lands with the stickers. A right-click custom menu with "Download CV", "Copy email", "GitHub".

Constraints: framer-motion + Lenis only (GSAP ScrollTrigger allowed if it already exists or is a tiny add).
60fps: animate transform/opacity/clip-path only. Reduced motion: no pin, no shake, no grain, instant cuts.
Phone: no horizontal pin (vertical stack with the same rack focus), hero dolly shorter (120vh), sequence ≤1.5s.
Must keep: email/resume links, sr-only project list, no phone number, shoot.cjs passing at 1440 and 390.
