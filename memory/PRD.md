# Helix Insights — Enterprise Landing PRD

## Original problem statement
Build a landing page for an enterprise analytics/insights demo platform based on three
provided React components (`TabStoryCard`, `OverallAssessmentCard`, `NextTabCard`).
"Create a best enterprise design for the given code." User then asked for a **full
restructure** in iteration 2: completely different background, fonts, padding, layout.

## User choices
- Theme: Light + colourful (random accent per chapter)
- Subject: Generic enterprise analytics/insights demo
- Scope: Landing page + full multi-tab dashboard
- Interactivity: Functional tab switching between chapters
- Backend: FastAPI + MongoDB serving chapter content

## Architecture
- Backend (`/app/backend/server.py`): FastAPI app exposing `/api/chapters` and
  `/api/chapters/{id}`. Seeds 5 chapters into MongoDB on startup. Status endpoints preserved.
- Frontend (`/app/frontend/src/App.js`): Single-page React landing built with framer-motion
  + lucide-react. Fetches chapters from `${REACT_APP_BACKEND_URL}/api/chapters` on mount,
  drives every section from that data.

## Design history
### v1 — Swiss Editorial (replaced)
Light warm off-white, Fraunces serif headlines, JetBrains Mono numerals, horizontal
top tab bar with colored pill backgrounds, soft rounded cards.

### v2 — Neo-Editorial Brutalist (current, Jan 2026)
- Background: cream paper (#F1ECDF) with a per-chapter pastel **wash** (amber, hot
  pink, mint, sky, lilac) bleeding from the corners; halftone dot overlay across the page.
- Layout: top dark **ticker strip** (live indicator) + editorial masthead with italic-serif
  brand + asymmetric hero with a "dossier" panel + **vertical left sidebar**
  Table-of-Contents nav (not a horizontal tab bar).
- Fonts: **Instrument Serif** italic for display, **Space Grotesk** for body,
  **DM Mono** for numerals/labels.
- StoryCard: chapter pill in accent color, hatched colored numeral plate on the left
  (square, hard offset shadow), drop-cap intro on the right, 3-column "What to watch
  for" grid with hard 2px borders and per-cell signal index.
- OverallCard: dark ink-on-paper pull-quote with giant serif “ ornament,
  offset 12px solid accent shadow.
- NextTabCard: newspaper-coupon style — accent-filled numeral block | middle copy |
  full-height dark CTA button on the right; perforated top edge.
- Per-chapter ACCENT + WASH overrides on frontend (burnt orange / raspberry / forest /
  royal / deep violet) propagated via `--accent` and `--wash` CSS variables on
  `documentElement`.
- Brutalist 4-8-12px hard-offset shadows, 2px ink rules, generous asymmetric padding.

## What's been implemented
- Backend: 5-chapter seed, list + detail + 404, status check endpoints. (iteration 1)
- Frontend v1 (replaced) and v2 redesign (iteration 2).
- Test IDs preserved across both designs.

## Testing history
- iteration_1.json: backend 100% (9/9 pytest), frontend 100% (Playwright). No issues.
- iteration_2.json: backend 100% (9/9 pytest), frontend 100% (Playwright). No issues.

## Backlog
- P1: Email-capture / "Download the dataset" gating modal.
- P1: Wire actual onClick handlers for hero CTAs and nav buttons (currently no-ops).
- P2: Admin upsert for chapters (current seed only runs on count mismatch).
- P2: Keyboard arrow navigation between rail items + `aria-current`.
- P2: Mobile swipe between chapters.
- P3: Migrate FastAPI startup/shutdown to lifespan API.
- P3: Error / retry UI for the chapters fetch.

## Next action items
- Replace placeholder narrative with the real "Vol. 09" report copy.
- Consider adding lead capture in hero + Continue button.
