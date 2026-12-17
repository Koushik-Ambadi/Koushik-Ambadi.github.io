# Material project tree

| Path | Status | Responsibility | Inputs / outputs |
|---|---|---|---|
| `README.md` | Implemented | Product identity, boundary and active gate | project records → entry point |
| `AGENTS.md` | Implemented | Durable agent routing and public-evidence guardrails | project + approved skills policy → session behavior |
| `.gitmodules`, `skills/` | Implemented | Pinned shared workflow subscription; independent proposal branch | approved skills revision → lifecycle guidance |
| `docs/README.md` | Implemented | Documentation navigation and ownership | records → smallest sufficient context |
| `docs/architecture.md` | Implemented | Upstream projection, static rendering, validation and deferred release boundaries | approved KB projection → validated site artifact |
| `docs/publication-policy.md` | Implemented | Privacy, evidence and approval boundary | candidate claims → allowed/held/excluded disposition |
| `docs/content-contract.md`, `docs/owner-input.md` | Implemented | Page/content types, evidence metadata, selection rationale and owner source input | projection manifest + owner review → content model |
| `docs/decisions.md`, `docs/roadmap.md`, `docs/testing.md`, `docs/known-issues.md`, `docs/project-rules.md` | Implemented | Decisions, gates, quality, gaps and durable local rules | evidence + implementation state → project control |
| `docs/history/` | Implemented | Milestone and daily outcome history | material work → resumable state |
| `schemas/`, `src/data/`, `src/content/` | Implemented for review | Projection schema, review-required claim manifest, professional data, six case studies and three notes | owner input + KB claims → typed page content |
| `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/` | Implemented | Reusable UI, metadata shell, fifteen static routes and responsive presentation | typed page content → static HTML/CSS |
| `public/` | Implemented for preview | Favicon and explicit search-engine block | preview policy → static assets |
| `scripts/`, `tests/`, `playwright.config.ts` | Implemented locally | Build-contract validation, Lighthouse audit and desktop/mobile browser checks | built preview → quality evidence |
| `.github/workflows/` | Deferred | CI/CD and release controls | approved host decision → deployment/rollback |

