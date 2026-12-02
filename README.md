# WebGuard Triage

Helps security analysts prioritize and track security issues across their company's public websites.

**Live demo:** https://webguard-triage.vercel.app

| Dashboard                                    | Asset detail                                       | Mobile (dark)                               |
| -------------------------------------------- | -------------------------------------------------- | ------------------------------------------- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Asset detail](docs/screenshots/asset-detail.png) | ![Mobile](docs/screenshots/mobile-dark.png) |

Try the error states: [`/?fail=1`](https://webguard-triage.vercel.app/?fail=1) (loading fails) and [`/assets/asset-1?fail=save`](https://webguard-triage.vercel.app/assets/asset-1?fail=save) (saving fails, so the status rolls back).

## Setup

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # 30 unit and component tests
npm run build    # type-check + production build
```

## Problem and user

Web security scanners produce long, flat lists of findings (missing headers, expiring certificates, vulnerable libraries, exposed files). A **security analyst at a mid-size company** needs to know which websites are most at risk, what to fix first, and what's overdue.

WebGuard Triage ranks websites by a **risk score**, flags issues past their **fix deadline**, and lets the analyst update each issue's status.

**Why this problem:** it combines two parts of my work. At **Palo Alto Networks**, I built the front end for a global Identity & Access UI and a library of 30+ reusable components, and inside a security company I saw how much security tools depend on turning many signals into clear decisions. Now I'm building **WebScore**, a website auditing product, where the lesson is the same: scanning is the easy part, and turning findings into priorities is the hard one.

**Rules:** active = open or in progress · risk score = critical 10, high 5, medium 2, low 1 per active issue · overdue after critical 7, high 30, medium 60, low 90 days.

## Architecture

```
data.json → api/client.ts → useIssues hook → IssuesContext → pages → components
            (mock REST API)       ▲
                                  └── changeStatus() ← status dropdown
```

- **`api/`**: fake REST API with delay and failure modes. It's the only file to change for a real backend.
- **`hooks/useIssues`**: owns server data (loading, error, retry, status changes); shared through **Context**.
- **`lib/`**: business rules as pure, unit-tested functions. Scores and counts are derived, never stored.
- **`components/ui/`**: small design system (`Button`, `Badge`, `Card`, `Spinner`) with CSS Modules and design tokens (light and dark).
- UI-only state (search, filter, sort) lives in the dashboard page.

## Key decisions

- **Hook + Context instead of a data library:** one dataset, two pages; explicit and small.
- **Optimistic status update with per-issue rollback:** instant feedback; a failed save restores only that issue.
- **TypeScript (strict):** started in JS for speed, converted early, before props and flows grew.
- **A route per asset, not a modal:** shareable URL, working back button, room on mobile.
- **Accessibility built in:** semantic table, labels, text alongside color, live regions, focus moves on navigation, skip link.

## Libraries

React 19 + Vite · TypeScript · React Router · CSS Modules · Vitest + React Testing Library · oxlint + Prettier. No UI or chart library; the bundle is about 89 KB gzipped.

## Quality

30 tests (business rules plus the loading, error, empty and rollback flows) · axe: 0 violations in light and dark mode · Lighthouse (production build): 100 in all four categories.

## Assumptions and trade-offs

- The data is mock data representing a scanner's output; only external-scan findings are covered.
- The risk weights and deadlines are fixed; a real product would make them configurable.
- All data loads at once and filtering runs in the browser, which is fine for 8 assets but would move to the server at scale.
- Filters aren't kept in the URL, so they reset when you leave the dashboard.
- There are no end-to-end tests.

## What's next

Import scan reports (CSV upload with validation and a preview before saving; PDF reports via server-side parsing) and export filtered views as CSV · filters in the URL · TanStack Query · Playwright end-to-end tests · server-side pagination · bulk actions and status history · trend charts · AI-suggested fixes that the analyst approves (human-in-the-loop) · Storybook for the design system · a real scanner API (e.g. WebScore).

## Time and AI tools

**Time:** about 4 hours.
**AI tools:** I used Claude Code as a pair programmer for much of the implementation and for the sample data. I defined the problem, user, rules and architecture, made the scope decisions, and reviewed and tested every change.
