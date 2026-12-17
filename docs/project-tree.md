# Material project tree

| Path | Status | Responsibility | Inputs / outputs |
|---|---|---|---|
| `README.md` | Implemented | Product identity, boundary and active gate | project records → entry point |
| `AGENTS.md` | Implemented | Durable agent routing and public-evidence guardrails | project + approved skills policy → session behavior |
| `.gitmodules`, `skills/` | Implemented | Pinned shared workflow subscription; independent proposal branch | approved skills revision → lifecycle guidance |
| `docs/README.md` | Implemented | Documentation navigation and ownership | records → smallest sufficient context |
| `docs/architecture.md` | Implemented | Upstream projection, static rendering, validation and release boundaries | approved KB projection → validated site artifact |
| `docs/publication-policy.md` | Implemented | Privacy, evidence and approval boundary | candidate claims → allowed/held/excluded disposition |
| `docs/content-contract.md`, `docs/owner-input.md`, `docs/growth-and-reach-roadmap.md` | Implemented | Page/content types, evidence metadata, selection rationale, reach roadmap and owner source input | projection manifest + owner review → content model |
| `docs/decisions.md`, `docs/roadmap.md`, `docs/testing.md`, `docs/known-issues.md`, `docs/project-rules.md` | Implemented | Decisions, gates, quality, gaps and durable local rules | evidence + implementation state → project control |
| `docs/history/` | Implemented | Milestone and daily outcome history | material work → resumable state |
| `schemas/`, `src/data/`, `src/content/` | Implemented | Projection schema, approved claim manifest, professional data, nine case studies and five engineering notes | owner input + KB claims → typed page content |
| `src/components/`, `src/layouts/`, `src/pages/`, `src/lib/`, `src/scripts/`, `src/styles/` | Implemented | Reusable UI (`FilterBar`, `CiteBlock`, `ProjectCard`), SEO helpers, `< 3 KB` progressive filtering script, 20 static routes plus `sitemap.xml`/`rss.xml`/`llms.txt` | typed page content → static HTML/CSS/JS |
| `public/` | Implemented | Favicon, `og-image.png`, and `robots.txt` | public indexing policy → static assets |
| `scripts/`, `tests/`, `playwright.config.ts` | Implemented | Build-contract & JS-budget validation, Lighthouse audit and desktop/mobile browser/accessibility checks | built site → quality evidence |
| `.github/workflows/` | Implemented | CI verification (`ci.yml`) and gated GitHub Pages deployment (`deploy.yml`) | pushed `main` commits → tested & deployed site |
