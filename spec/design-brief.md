# Design brief v3 (complete redesign)

User feedback on v2: hated the sudden neon green; too much weight on a joke 404 project; wants few,
recruiter-relevant projects with the points reviewers look for. Calm, premium, not template.

## Direction: "Engineering notebook" — light editorial
- Background warm paper `#F3F0E8`, surface `#FBFAF6`, ink `#16161A`, muted `#6B6A66`, hairlines `#D9D5CB`.
- ONE accent, used only for links, focus rings, small markers and the numbers in metrics:
  deep ink blue `#2340D0` (hover `#16161A`). No neon, no gradients, no glow, no dark mode switch needed.
- Type: Instrument Serif (display headings, large, tight), Geist or Inter (body 17-18px, 65ch measure),
  JetBrains Mono (labels, small caps, metadata). Strong scale: hero name ~ clamp(56px, 9vw, 140px).
- Layout (desktop >=1024): two columns. Left sticky column (~38%): name, one-line role, 2-line pitch,
  small true-colour photo (me.jpg, 112-140px, rounded 6px), section nav with active indicator
  (numbered 01-05), links GitHub / LinkedIn, "Open to internships 2027" status line.
  Right column scrolls the content. Mobile: single column, sticky top bar with name + menu.
- Sections (right column), each starts with a mono label "01 / Experience" etc:
  1. Now — 3 short lines: studying (two degrees), building (JobMatch Agent), looking for (internship).
  2. Experience — Samsung (lead), IIIT Dharwad website. Role, org, dates, 3 bullets, impact number highlighted.
  3. Selected work — 4 featured case studies (see content). Each: number, title, one-line problem,
     "What I built" (2-3 sentences), 3 impact metrics as big numbers with captions (accent colour),
     stack chips (plain text, mono, separated by ·), links (Code ↗ / Live ↗). Honest notes (not deployed).
     Optional small diagram-like row: e.g. "Ingest → Embed → Hybrid retrieve → Rank → Agent" as mono text pipeline.
  4. Also built — compact 4-row list: title · one line · link. No expansion needed.
  5. Education & recognition — two degrees with scores; 4 recognition rows; open source 3 rows; certifications one line.
  6. Contact — "Let's talk." serif, LinkedIn + GitHub + coding profiles row (LeetCode, CodeChef, GFG). Footer.
- Motion (subtle, premium): text lines fade-up 12px on enter (once), metric numbers count up once,
  link underline grows from left on hover, nav active marker slides, project title shifts 4px on hover.
  Respect prefers-reduced-motion. No custom cursor, no loader, no 3D canvas, no film grain.
- Privacy: no phone, address, email. Contacts: LinkedIn, GitHub, coding profiles only.
