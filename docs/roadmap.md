# Roadmap

## Gate 0 — Repository and evidence baseline

- [x] Initialize local Git repository.
- [x] Subscribe and pin the approved shared skills revision.
- [x] Create project instructions and canonical documentation owners.
- [x] Pin the initial KB baseline without copying private evidence.
- [x] User confirms remote repository name, visibility and destination (`Koushik-Ambadi/Koushik-Ambadi.github.io`, public GitHub Pages).

## Gate 1 — Projection contract

- [x] Select the preview audience and bounded page set.
- [x] Identify explicitly approved public claims/projects (`src/data/projection.json` at KB revision `b935011`).
- [x] Define and validate a versioned projection-manifest schema.
- [ ] Define the website material-change/significance threshold.
- [x] Add guards for approval state, claim IDs, limitations, local paths, private repos and search indexing.
- [x] Create an approved projection with owner profile claims, nine project case studies, and five engineering notes.
- [x] Replace every rendered identity, career, project, note and contact placeholder.
- [ ] Add approved-content fixtures for provenance and claim-strength preservation when automated KB ingestion expands.

## Gate 2 — Static foundation

- [x] Revalidate and pin a supported Astro/runtime combination for local development.
- [x] Scaffold the smallest static site after establishing the placeholder contract.
- [x] Implement layouts, routing, progressive-enhancement `/work` + `/notes` filtering (`< 3 KB` JS) and metadata.
- [x] Add accessibility, content-contract, build, JS-budget and responsive-browser tests.
- [x] Measure the production build locally for rendering, asset size and Lighthouse quality.
- [x] Re-run accessibility, privacy, contact-link and responsive checks against the expanded content.
- [x] Add sitemap, RSS, `llms.txt`, canonical URL, OpenGraph image, structured identity data and `[data-track]` + GoatCounter readiness.
- [x] Configure and verify GitHub Pages + GitHub Actions CI/Deploy workflows.

## Gate 3 — Review and deployment

- [x] Select domain (`https://koushik-ambadi.github.io`) and approved contact/social links.
- [x] Configure CI and gated public deployment.
- [x] Complete privacy, accessibility, performance, SEO and content expansion review.
- [ ] Record formal rollback runbook and resolve `PWP-I010` / `PWP-I011` when owner supplies resume/credential URLs.
- [x] Publish to GitHub Pages with owner authorization.

