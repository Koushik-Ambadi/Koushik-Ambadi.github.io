# Testing and quality gates

Status: expanded 20-route static build, progressive-enhancement filtering, and browser accessibility gates passing on 2026-12-17.

Gate 0 verification checks Git state, submodule pin, documentation links and absence of private corpus payloads.

## Current commands

- `npm test`: Astro type/content check, production build and static artifact validator (`scripts/validate-build.mjs`, including `< 3 KB` filter module JS and `< 5 KB` per-route client JS budgets).
- `npm run test:e2e`: Playwright desktop Chrome and Pixel 7 emulation (`tests/e2e/site.spec.ts`), including zero console/page error checks, axe WCAG 2.0/2.1 A/AA serious and critical findings (including filtered states), no-JS fallback checks, and `[data-track]` + GoatCounter hook validation.
- `npm run audit:local`: Lighthouse against a separately running local preview server; writes the ignored diagnostic report to `test-results/lighthouse-home.json`.
- `npm audit --audit-level=moderate`: dependency advisory gate.

## Verified result (2026-12-17 expansion)

- Astro check: 0 errors, 0 warnings and 0 hints (31 files).
- Static build: 20 HTML routes plus `sitemap.xml`, `rss.xml`, `llms.txt`, and `og-image.png`; progressive-enhancement filter module is ~2.0 KB (`< 3 KB`) and per-route client JS is `< 5 KB`.
- Artifact validator: all 20 routes, canonicals, JSON-LD, `sitemap.xml`, `rss.xml`, `llms.txt`, `projection.json` schema and allowlisted claims, private-repo link exclusions, placeholder/inactive-link rejection, prohibited-private-field checks, and JS budgets passed.
- Browser suite: 38/38 checks passed across desktop and mobile Chrome (zero console/page errors, axe WCAG A/AA clean on initial and filtered states, JS-disabled fallback verified, `[data-track]` + GoatCounter event wiring verified).
- Lighthouse production preview: `/` scored Performance 100, Accessibility 100, Best Practices 100 (FCP 0.8 s, LCP 0.9 s, TBT 80 ms, CLS 0); `/work` scored Performance 99, Accessibility 100, Best Practices 100 (FCP 0.8 s, LCP 0.8 s, TBT 100 ms, CLS 0).

These are local measurements, not guarantees of field performance. Production scores must be repeated against the chosen host, network conditions and approved content/media.

## Deferred blocking checks

- approved projection claim/evidence/provenance references and claim-strength fixtures;
- rejection of unapproved, private, stale or contradiction-held records;
- prevention of claim-strength upgrades during transformation;
- reproducible static build from pinned repository and projection revisions;
- external links, sitemap, canonical metadata and structured-data validity;
- accessibility, keyboard use, contrast and semantic structure;
- measured performance under a recorded environment;
- responsive rendering and supported browsers;
- release identity, approval and rollback target.

Production thresholds and review environments must be selected and recorded before they become release claims. A skipped or unavailable check is never reported as passed.

