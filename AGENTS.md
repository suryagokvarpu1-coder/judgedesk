# AGENTS.md — JudgeDesk

## Product
Hackathon judging web app. Admins manage teams; judges score them on 4 weighted criteria; a leaderboard ranks results. All data is fictional sample data.

## Stack
React 19 + TypeScript 7 + Vite 8 + Tailwind CSS v4 (@tailwindcss/vite) + lucide-react + clsx. No backend; localStorage.

## Commands
- `npm run dev`   — start dev server (http://localhost:5173)
- `npm run build` — typecheck + production build → dist/
- `npm run lint`  — `tsc --noEmit`

## Active modules
- **Data:** localStorage via `src/lib/store.ts`; sample seed in `src/lib/seed.ts`
- **Types:** `src/lib/types.ts` (Team, ScoreSheet, AppState, Role, CRITERIA)
- **UI atoms:** `src/components/ui.tsx`
- **Pages:** TeamsPage, ScoringPage, LeaderboardPage, RoundPage

## Rules
- Never commit secrets.
- Ask before adding a dependency.
- Small, reviewable changes only.
- Run `npm run build` before saying done.
- Never edit a test to make it pass.

## Decisions (confirmed)
- Style: Minimal flat, both themes (dark-class toggling on `<html>`).
- Motion: Subtle (200ms, respects prefers-reduced-motion).
- No auth: demo role switcher, always labelled as demo.
- Tailwind v4 via @tailwindcss/vite plugin; postcss.config.js at project root overrides global ~/postcss.config.js.

## Assumptions
- Judge identity fixed to `j1` for the demo; real auth is out of scope.
- Build target: static files only; no server-side rendering.
