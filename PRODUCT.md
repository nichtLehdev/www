# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mostly Lars: this is Lars's own place for what Lars makes and does. Visitors (friends, brass, cycling and photo circles, professional contacts) are secondary. Photo challenge members are signed-in friends who submit and vote monthly.

## Product Purpose

A personal website (lehdev.de) that holds Lars's software, career, trumpet playing, road and mountain biking, photography, and two small community features (WM Challenge, Photo challenge). Success: Lars likes it and it feels like Lars's (inferred).

## Positioning

A software engineer from Germany who also plays trumpet, rides and photographs, with each of these treated as an equal.

## Operating Context

- Names in use: Lars, lars.dev, lehdev, nichtLehdev.
- Pages: home, software, career, biking (with WM Challenge), photography (with Photo challenge), trumpet, contact, Impressum, Datenschutz.
- Photo challenge: monthly theme, Discord sign-in, one photo upload, voting, results, archive, leaderboard, winner picks a theme, admin.

## Capabilities and Constraints

- Existing stack: Next.js 16, React 19, Tailwind CSS 4, Drizzle and Postgres, Vercel. React stays below 19.3 while @react-three/fiber 9.5.0 is used.
- UI is English today; Impressum and Datenschutz are German legal pages.
- German and English (i18n) is under consideration, not decided. Leave room for it; do not build it yet.
- Trumpet, photography and contact pages have no content yet; Lars will supply it later.

## Evidence on Hand

- Career events: `src/app/career/careerEvents.ts`.
- Software projects and tech stack: `src/app/software/`.
- Three bikes with photos: `src/app/biking/bikes.ts`, `public/biking/`.
- WM Challenge 2026 data: `src/app/biking/wm-challenge/`.
- No trumpet material, no portfolio photographs, no ride gallery images. Do not invent them.

## Product Principles

- The interests are equals; none is a footnote to the software work.
- Personal before presentable: it is Lars's site, not a job application (inferred).
- Show real material; where there is none, say so or leave room.
- Content has to stay easy to add from code.
