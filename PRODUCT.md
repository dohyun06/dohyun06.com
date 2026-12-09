# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted about equally:
- Recruiters and interviewers deciding, within minutes, whether Dohyun Kim builds and runs real systems.
- Fellow developers and the community (blog readers, open-source and collaboration contacts) looking at what he builds and how.

## Product Purpose
A single-page personal portfolio for Dohyun Kim (GitHub `dohyun06`) at https://dohyun06.com. It shows who he is, the projects he has shipped, the problems he solved in them, his stack and his timeline, and gives contact links. Success: a visitor leaves knowing what he builds end to end and how to reach him.

## Positioning
A full-stack product engineer: he builds services end to end, from backend and infrastructure to web and mobile apps, and they are in production with real users (GIST campus services through Infoteam, AunionAI's dubbing product, his own apps).

## Operating Context
- Visited from links on applications, GitHub, the blog (https://blog.dohyun06.com) and the CV.
- A print-oriented CV page (`cv.html`, `src/components/Cv.tsx`) shares the same content and is sent or printed for applications.
- Served as a static Vite + React build behind Caddy on his own server.

## Capabilities and Constraints
- Korean and English switch (`src/i18n.tsx`); every layout must work in both.
- Light and dark themes.
- The print CV page must keep working.
- Content lives in `src/data/content.ts` (projects with summary, highlights, tags, note, org; skills; timeline).

## Evidence on Hand
- Eight projects with real summaries and measured highlights in `src/data/content.ts`: Ziggle, Infoteam Account, Icarus, AunionAI Dub, House Move-Out, stemify, News, quilleaf. Numbers such as Ziggle search 5-30 s to under 800 ms and quilleaf first note in 0.65-0.76 s come from his own measurements.
- Timeline: AunionAI researcher role, hackathon and competition awards.
- No testimonials, user counts beyond what the copy states, or company logos; do not invent them.

## Product Principles
- Show working systems and the problems solved, not adjectives.
- Every claim traces to something he built or measured.
- Fast to scan for a recruiter, worth exploring for a developer.
- Both languages and both themes are first-class.
