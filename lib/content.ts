// Single source of truth. Built from D:\portfolio-2027\content.json (verified data).
// Privacy: no phone, no address. Public contacts: college email, GitHub, LinkedIn, coding profiles.

export const person = {
  name: "Mohit Kumar",
  handle: "DARK-1926",
  location: "Dharwad, India",
  summary:
    "Dual-degree student building Python backends and LLM features. Looking for an internship where I own features end to end.",
  roles: ["Backend + LLM engineer", "B.Tech CSE @ IIIT Dharwad", "BS Data Science @ IIT Madras"],
}

export const links = {
  email: "24bcs076@iiitdwd.ac.in",
  resume: "/resume.pdf",
  github: "https://github.com/DARK-1926",
  linkedin: "https://www.linkedin.com/in/mohit-kumar-5a0590160",
}

export const education = [
  { school: "IIIT Dharwad", degree: "B.Tech, Computer Science (Minor: Cybersecurity)", score: "CGPA 9.29", years: "Expected 2028" },
  { school: "IIT Madras", degree: "BS, Data Science and Applications (Diploma level)", score: "GPA 9.56", years: "Present" },
]

export const experience: { role: string; org: string; period: string; points: string[]; link?: string; image?: string }[] = [
  {
    role: "Project Intern",
    org: "Samsung India Electronics, Chennai",
    period: "May - Jun 2026",
    points: [
      "Built a RAG assistant on the internal generative AI platform that answers employee questions from HR attendance and time-policy documents.",
      "Compared vector, scalar and hybrid embeddings with nearest-neighbour search to pick the retrieval method; added pre-response prompt instructions for consistent answers.",
      "Built an HR dashboard (Next.js, Electron) that turns an uploaded Excel file into stats and charts via the platform's LLM API, cutting cross-team data retrieval latency by 25%.",
    ],
  },
  {
    role: "Full Stack Developer",
    org: "IIIT Dharwad official website",
    period: "Jan 2025 - Present",
    link: "https://online.iiitdwd.ac.in",
    points: ["Maintain the institute's live website with the developer team; ship cross-browser UI components."],
  },
]

export type Metric = { value: string; label: string }
export type Featured = {
  title: string; problem: string; built: string; pipeline?: string
  metrics: Metric[]; stack: string[]; year: number; context: string
  live?: string; repo?: string; note?: string; image?: string
}

export const featured: Featured[] = [
  {
    title: "JobMatch Agent", image: "/work/jobmatch.jpg", year: 2026, context: "Personal project · AI / backend",
    problem: "Job search results are hard to trust and rarely explain why a posting matches.",
    built: "FastAPI + Postgres/pgvector service that ingests live job APIs with content-hash change detection, hybrid (dense + keyword, RRF) retrieval, explainable ranking, and a tool-calling agent whose evidence quotes are verified verbatim against the posting. Celery refresh and a hand-labelled evaluation set.",
    pipeline: "Ingest → Embed → Hybrid retrieve → Rank → Agent → Verify quotes",
    metrics: [
      { value: "0.781", label: "nDCG@10 hybrid vs 0.649 keyword (393 graded judgments)" },
      { value: "34→3", label: "LLM retries after JSON-example prompt" },
      { value: "72.6→23.5s", label: "p50 latency, same change" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL + pgvector", "Celery", "Redis", "Docker"],
    repo: "https://github.com/DARK-1926/jobmatch-agent", note: "Not deployed; limitations listed in README",
  },
  {
    title: "Kerala Bio-Circular Carbon Logistics", image: "/work/kerala.jpg", year: 2026, context: "Challenge · Top 10 finalist, 8th rank",
    problem: "Route sewage biosolids to farms without overflowing treatment plants, under weather, storage and crop-timing constraints.",
    built: "Multi-objective greedy solver with grid + random search and lookahead, plus an animated dashboard of plants, farms, trucks and storage levels.",
    metrics: [
      { value: "945K", label: "kg CO2-eq net carbon credit" },
      { value: "27,375 t", label: "biosolids delivered" },
      { value: "250", label: "farms across 4 treatment plants" },
    ],
    stack: ["Python", "Pandas", "Optimization", "SQL"],
    repo: "https://github.com/DARK-1926/Project-Carbon-Kerala",
  },
  {
    title: "Early Deadline-Miss Detection", image: "/work/rtos.jpg", year: 2026, context: "Research · real-time systems",
    problem: "Detect deadline misses early in a ROS 2 LiDAR pipeline, with a guarantee on the detection window.",
    built: "Designed and tested a detector for DAG tasks on Raspberry Pi 5 and Arduino UNO Q. Protocols were frozen with MD5 records before data collection, and failed rules are reported as failed.",
    metrics: [
      { value: "26/26", label: "closed-loop runs where the bound held" },
      { value: "2", label: "real boards tested" },
    ],
    stack: ["C", "Python", "ROS 2", "Raspberry Pi 5"],
    repo: "https://github.com/DARK-1926/RTOS",
  },
  {
    title: "Real-Time Price Monitor", image: "/work/price.jpg", year: 2026, context: "Hack2Future 2.0 · 4th overall · team of 3",
    problem: "Track Amazon India prices live despite rate limiting.",
    built: "Scraping layer with proxy routing and retries on Celery + Redis workers, with results streamed to the UI over Server-Sent Events.",
    metrics: [
      { value: "4th", label: "overall of the hackathon (2nd in college)" },
    ],
    stack: ["FastAPI", "Celery", "Redis", "Scrapy", "Playwright", "React"],
    repo: "https://github.com/Ayushstark/NisargaSoft",
  },
]

export const alsoBuilt: { title: string; line: string; url: string; image?: string }[] = [
  { title: "Aetheris", line: "Ranks countries for relocation from 6 live APIs.", url: "https://relocateiq.darkproject.store", image: "/work/aetheris.jpg" },
  { title: "DevRhythm", line: "Developer analytics dashboard: practice rhythm, contests and career pipeline in one view, with 3D motion.", url: "https://full-stack-development-sigma-two.vercel.app", image: "/work/devrhythm.jpg" },
  { title: "Smart Link Hub", line: "Context-aware link pages with a rule engine; IIT Ropar TechFest entry.", url: "https://smart-link-backend-web.vercel.app", image: "/work/smartlink.jpg" },
  { title: "FinDKG replication", line: "Reproduced a knowledge-graph paper: 12.04% MRR vs 12.45% reported.", url: "https://github.com/DARK-1926/LLM-Project", image: undefined },
  { title: "The Port of 404", line: "hack404 entry: a harbour for lost URLs", url: "https://hack404-drab.vercel.app", image: "/work/seance.jpg" },
]

export const openSource = [
  { repo: "augurlabs/augur", detail: "Merged PR #3691: removed geckodriver and Firefox from backend Docker images (4.98 GB to 4.2 GB)." },
  { repo: "DjangoCRM/django-crm", detail: "Merged PR #382: deleting a duplicate City keeps its name in alternative_names; 3 new tests." },
  { repo: "intelowlproject/IntelOwl", detail: "Issue #3374, assigned by maintainer: found an N+1 query in JobViewSet and proposed the fix." },
]

export const recognition = [
  { k: "8th", v: "Kerala Bio-Circular Logistics Challenge, top 10 finalist (Jan 2026)" },
  { k: "4th", v: "Hack2Future 2.0 overall, 2nd in college (Apr 2026)" },
  { k: "25%", v: "Cut in cross-team data retrieval latency, Samsung HR dashboard" },
  { k: "26/26", v: "Closed-loop runs where the deadline-miss bound held (RTOS research)" },
  { k: "2", v: "Merged open-source PRs (augur, django-crm)" },
  { k: "155", v: "LeetCode problems solved" },
]

export const certifications = [
  "Oracle Cloud Infrastructure 2025: Foundations, AI Foundations, Data Science Professional",
  "H2O.ai: LLMs Level 1, Gen AI Ecosystem",
  "Harvard CS50: AI with Python, Programming with Python",
  "HackerRank SQL (Advanced)",
]

export const skills = {
  Languages: ["Python", "TypeScript", "JavaScript", "Java", "Go", "C", "C++", "SQL", "Bash"],
  "AI / ML": ["RAG", "pgvector retrieval", "LLM tool-calling agents", "Embeddings", "scikit-learn", "Pandas", "Evaluation (nDCG, bootstrap CIs)", "Knowledge-graph models"],
  Backend: ["FastAPI", "Django", "Flask", "Celery", "Redis", "PostgreSQL", "REST"],
  "Web + tools": ["Next.js", "React", "Node.js", "three.js", "Docker", "Prisma", "Playwright", "Vercel", "OCI", "MCP"],
}

export const profiles = [
  { site: "GitHub", handle: "DARK-1926", url: links.github, stat: "Code + projects" },
  { site: "LinkedIn", handle: "mohit-kumar-5a0590160", url: links.linkedin, stat: "Say hello" },
  { site: "LeetCode", handle: "Mohit_Kumar_1926", url: "https://leetcode.com/u/Mohit_Kumar_1926/", stat: "155 solved" },
  { site: "CodeChef", handle: "each_twirl_69", url: "https://www.codechef.com/users/each_twirl_69", stat: "2-star, 1416 (max 1461)" },
  { site: "GeeksforGeeks", handle: "mohitkumaxom1", url: "https://www.geeksforgeeks.org/profile/mohitkumaxom1", stat: "Profile" },
]
