# TalentFlow — Recruitment Web Experience

A polished recruitment platform built with Vite + React (TypeScript). Browse, filter, and manage engineering talent.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Features

### Pages
- `/` — Main recruitment page: hero, stats, candidate directory with full filter/search/sort
- `/candidate/:id` — Candidate profile: details, experience timeline, actions, status management

### Candidate Directory
- **Search** by name, headline, or skill
- **Filter** by location, seniority, skill, availability, and status
- **Sort** by highest score, most experience, or recently updated
- **Active filter chips** with one-click removal + "Reset all"
- **Results count** updates in real time

### Candidate Profile
- Full profile: about, skills, experience timeline, metadata panel
- **Shortlist** / **Reject** actions with immediate UI feedback
- **Move status** dropdown to update pipeline stage
- Links to portfolio and GitHub
- Navigation preserves active filters (back button restores context)

### UX Polish
- Dark theme with Syne + DM Sans typography
- Animated gradient hero section
- Score rings with color-coded thresholds
- Skeleton loading states
- Error state with retry
- Empty state when no matches
- Smooth hover transitions on all interactive elements

## Technical Focus Areas

1. **URL-driven state** — All filters/search/sort live in query params. Shareable URLs, browser back/forward works.
2. **State management** — `useActions` hook with `localStorage` persistence. Actions (shortlist/reject/status) persist across page navigations and refreshes.
3. **Data caching** — Simple in-memory cache in `candidateService.ts` with simulated API latency (800–1200ms first load, 400–600ms subsequent).
4. **Accessibility** — Semantic HTML, `aria-label` on all controls, `role="alert"` on error/empty states, `role="link"` on cards, keyboard navigation (Enter on cards), visible focus rings.
5. **Reusable component system** — `Badge`, `SkillChip`, `Avatar`, `Button`, `ScoreRing`, `CardSkeleton`, `ProfileSkeleton`, `ErrorState`, `EmptyState`.
6. **Error boundary** — `ErrorBoundary` class component wraps the app with fallback UI.
7. **Strong type safety** — Full TypeScript, discriminated union statuses, typed candidate entities.

## Data Approach

Mock data in `/src/data/candidates.json` — 25 detailed candidates covering a range of:
- Seniority levels (Junior → Principal)
- Locations across 5 continents
- Engineering disciplines (Frontend, Backend, Mobile, DevOps, ML, Security, Data)

`candidateService.ts` simulates API latency and provides an in-memory cache.

## Folder Structure

```
src/
  components/
    layout/        # Header
    ui/            # Badge, Avatar, Button, SkillChip, ScoreRing, Skeletons, States
    CandidateCard.tsx
    FilterBar.tsx
    ErrorBoundary.tsx
  pages/
    HomePage.tsx
    CandidatePage.tsx
  hooks/
    useCandidates.ts
    useActions.ts
  services/
    candidateService.ts
  data/
    candidates.json
  types/
    index.ts
  styles/
    globals.css
```

## Tradeoffs & Next Steps

- **No pagination** — with 25 candidates it's not needed; add virtual scrolling for 100+
- **Local state for actions** — production would use optimistic updates against a real API
- **No tests** — would add Vitest + Testing Library for `FilterBar`, `useCandidates`, and `useActions`
- **CSS-in-JS via inline styles** — works fine at this scale; a CSS Modules or Tailwind approach scales better
- **Next:** add a "Notes" textarea per candidate, email/calendar scheduling action, bulk actions (multi-select shortlist)
