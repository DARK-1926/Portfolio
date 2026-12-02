# Mohit Kumar — portfolio

Next.js 16 + React 19, react-three-fiber, framer-motion, Lenis.

## Run
```
npm install --legacy-peer-deps
npm run dev        # http://localhost:3000
```

## What's inside
- Hero: name marquee behind a cut-out portrait (`public/me-cut.png`, made with rembg).
- Selected work: WebGL gallery (`components/v5/work-gallery.tsx`) with velocity-bent image planes;
  click opens a case study with a Recruiter / Engineer toggle.
- Experience as stacking cards, "smaller experiments" list with cursor image previews,
  recognition counters, tech stack with simple-icons logo marquees, contact.
- All text and numbers come from `lib/content.ts` (verified data). No phone, email or address.
- Project posters for work without a live site: `scripts/posters.html` + `scripts/posters.cjs`.

## Checks
`node shots/shoot.cjs <tag>` screenshots 1440 and 390 widths in headless Chrome and reports
console errors, horizontal overflow and privacy leaks.
