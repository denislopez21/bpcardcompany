# Bo Jack Battleground — Promotional Site

## Problem Statement
Modern promotional website for **BP Card Company** and its trading card game **Bo Jack Battleground**. Functions as a promo hub + community website, with a section to watch live card sales/streams on Whatnot.

## User Choices
- Style: Dark battleground/military + Cyberpunk neon (hybrid)
- Whatnot integration: external link + Live Now banner + upcoming schedule
- No CMS, no newsletter, no auth, no payments
- Socials: Whatnot (https://www.whatnot.com/s/MVLR5SbQ), Linktree (https://linktr.ee/fds66yrs24)
- Logo: BP Card Co circular badge (served at /bp-logo.jpg)

## Personas
- **Collectors / Breakers** — want to know when live streams happen and pull rates
- **TCG Players** — want to learn factions, cards, and rules
- **Community fans** — want quick access to all socials

## Architecture
- Frontend: React 19 + Tailwind + Shadcn UI + lucide-react. Single-page site with smooth scroll sections.
- Backend: FastAPI + Motor (MongoDB). All routes prefixed with /api.
- DB: MongoDB collections — `cards`, `streams`, `news`, `gameplay`. Auto-seeded on startup; streams re-seeded each startup to keep live status fresh.

## Implemented (December 2025)
- Sticky glassmorphism navbar with mobile menu, LIVE NOW indicator, Whatnot CTA
- Hero: massive BO JACK BATTLEGROUND lockup, HUD status panel, marquee, stat grid
- Live Operations: featured live/upcoming stream + schedule list of 4 streams (Whatnot deep links)
- Card Showcase: 6 cards (Mythic → Common), faction filter, 3D-tilt hover, rarity-coded badges, ATK/DEF
- Gameplay: 5-step field manual + terminal panel "match" simulation
- News: feature post + 3 side cards (RELEASE / STREAM / RULES / COMMUNITY tags)
- About: company spec, Whatnot + Linktree large CTAs
- Footer: heavy "Enter the Battleground" outro, socials, back-to-top
- Fonts: Unbounded (display) + IBM Plex Mono (body)
- Tactical aesthetic: scanlines, neon green / cyber red, clip-path corners, fade-up reveals

## APIs
- `GET /api/company` — brand info
- `GET /api/cards?faction=&rarity=` — filterable card list
- `GET /api/cards/{id}` — single card
- `GET /api/streams` — all streams (live first)
- `GET /api/streams/live` — only currently live
- `GET /api/news` — sorted by published_at desc
- `GET /api/gameplay` — sorted by step order

## Backlog
- **P1** Admin panel to manage cards / streams / news (deferred per user)
- **P1** Real-time Whatnot stream status (poll or webhook if available)
- **P2** Card detail modal with deck-builder hints
- **P2** Newsletter / drop-alert signup
- **P2** Tournament bracket / leaderboard
- **P3** Multilingual support

## Next Tasks
- Wait for user feedback on hero copy + card flavor text
- Optional: add admin panel when user wants to manage content live
