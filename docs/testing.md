# Testing and quality gates

Status: local preview quality gates implemented and passing on 2026-12-17.

Gate 0 verification checks Git state, submodule pin, documentation links and absence of private corpus payloads.

## Current commands

- `npm test`: Astro type/content check, production build and static artifact validator.
- `npm run test:e2e`: Playwright desktop Chrome and Pixel 7 emulation, including axe WCAG 2.0/2.1 A/AA serious and critical findings.
- `npm run audit:local`: Lighthouse against a separately running local preview server; writes the ignored diagnostic report to `test-results/lighthouse-home.json`.
- `npm audit --audit-level=moderate`: dependency advisory gate.

## Verified result

- Astro check: 0 errors, 0 warnings and 0 hints.
- Static build: 15 routes, 118.46 KiB total output; largest asset is 20.49 KiB CSS.
- Artifact validator: expected routes, review/noindex guards, JSON Schema and projection invariants, placeholder/inactive-link rejection, prohibited-private-field checks and document structure passed.
- Browser suite: 18/18 checks passed across desktop and mobile Chrome.
- Lighthouse production preview: Performance 100, Accessibility 100, Best Practices 100; FCP 0.8 s, LCP 0.9 s, TBT 70 ms, CLS 0.
- Dependency audit: 0 known vulnerabilities at moderate or higher severity.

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

