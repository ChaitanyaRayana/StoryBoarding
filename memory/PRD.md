# Helix Insights — Enterprise Landing PRD

## Original problem statement
Build a landing page for an enterprise analytics/insights demo platform based on three
provided React components (`TabStoryCard`, `OverallAssessmentCard`, `NextTabCard`).
"Create a best enterprise design for the given code."

## User choices
- **Theme**: Light + colourful (random accent per chapter)
- **Subject**: Generic enterprise analytics/insights demo (placeholder narrative)
- **Scope**: Landing page + full multi-tab dashboard
- **Interactivity**: Functional tab switching between chapters
- **Backend**: FastAPI + MongoDB serving chapter content

## Architecture
- **Backend** (`/app/backend/server.py`): FastAPI app exposing `/api/chapters` and
  `/api/chapters/{id}`; seeds 5 chapters into MongoDB on startup. Status check endpoints
  preserved.
- **Frontend** (`/app/frontend/src/App.js`): Single-page React landing built with
  framer-motion, lucide-react. Fetches chapters from `${REACT_APP_BACKEND_URL}/api/chapters`
  on mount, drives all sections from that data.
- **Design system**: Light editorial Swiss/Bauhaus aesthetic. Fonts: Fraunces (display
  serif), IBM Plex Sans (body), JetBrains Mono (giant numerals). Five per-chapter accent
  colors: Cobalt #2563EB, Solar Orange #F97316, Magenta #DB2777, Emerald #10B981,
  Violet #8B5CF6. Active chapter's accent is injected as `--accent` CSS variable on
  `documentElement` so all cards, pills, headings, buttons, ghost numerals re-tint in
  unison.

## User personas
- **Strategy / corporate development reader** browsing a research report.
- **Board / C-suite** scanning chapter headlines + Overall Insights blurbs.

## What's been implemented (Jan 2026)
- Sticky header with brand mark (re-tints with active accent), nav links, "Request briefing" CTA.
- Hero section: editorial headline (Fraunces 900 italic display), eyebrow pill, dual CTA,
  decorative panel with the active chapter's giant JetBrains Mono numeral and dashed rings.
- Stats strip (412 operators / 38% cycle compression / 5 chapters).
- Sticky tab bar with 5 colored tabs, framer-motion micro-interactions (whileHover lift).
- `TabStoryCard`: chapter pill, category, large mono numeral, headline, intro,
  "What to watch for" 3-column grid with red→accent arrows, ghost background numeral.
- `OverallAssessmentCard`: 6px accent left border, inline bold/italic markdown rendering.
- `NextTabCard`: faded ghost numeral, "Up Next" pill, headline + intro,
  "Continue reading" button (loops back from chapter 5 → chapter 1).
- Footer with brand recap + 3 link columns.
- Subtle SVG grain overlay across the page.
- Per-chapter dynamic accent propagation via CSS variable.

## Testing
- `iteration_1.json`: backend 100% (9/9 pytest), frontend 100% (Playwright). No issues.

## Backlog
- **P1**: Add a `/methodology` route or accordion explaining data sources.
- **P1**: Email capture / "Download the dataset" gating modal.
- **P2**: Server-side admin to upsert chapters; current seed only runs when count mismatches.
- **P2**: Mobile gesture support — swipe between chapters on touch.
- **P2**: Light/dark theme toggle (theme is currently light-only as user requested).
- **P2**: Add `aria-current` on active tab + keyboard arrow navigation between tabs.
- **P3**: Migrate FastAPI startup/shutdown hooks to lifespan API (advisory from test agent).
- **P3**: Error / retry UI for the chapters fetch.

## Next action items
- Validate live behavior with the user; collect direction for real chapter content.
- (Optional) Add an "Email me the full report" capture form — see enhancement in finish summary.
