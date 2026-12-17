# Architecture

Status: static rendering and evidence-backed review projection implemented locally; public approval and release layers remain deferred.

## Authority flow

```text
read-only source projects
        |
        v
private personal_engineering_kb
claims + provenance + epistemic/coverage state
        |
        v
approved projection manifest
allowlist + redaction + approval + freshness
        |
        v
personal website repository
content selection + static rendering + endpoint validation
        |
        v
reviewed static artifact -> public host
```

The KB owns whether a statement is supported. This repository owns whether an approved statement belongs on the website, how it is organized and rendered, and whether a release passes endpoint checks.

## Implemented components

1. `schemas/projection.schema.json` defines the versioned boundary; `src/data/projection.json` pins KB revision `cfaf7fe`, cites selected claim IDs, is explicitly `review_required`, excludes never-publish claim `PWP-C011`, and denies public approval.
2. `src/data/site.ts` holds owner-supplied identity, functional career descriptions, education, availability and contact content. Astro collections hold six evidence-bounded project studies and three technical notes derived from named KB records without copying raw corpus payloads.
3. Astro 7 statically renders the Home, About, Work, Notes, Contact and 404 route families into fifteen HTML files.
4. The build validator checks route presence, preview/noindex guards, schema/projection invariants, unresolved placeholders, inactive links, prohibited private fields, document structure and local-path leakage. Playwright and axe verify semantic rendering, contact destinations, privacy exclusions, navigation, theme persistence, accessibility and viewport overflow on desktop and mobile Chrome.
5. Static CSS provides the responsive editorial presentation; the only client script initializes and persists the color theme.

## Deferred release components

- owner approval of the current review-required projection;
- canonical production URL, sitemap and structured identity data;
- external-link and production metadata validation;
- CI, hosting, domain/DNS, analytics, human publication review and rollback automation.

## Refresh model

KB changes accumulate independently. A material-change assessment identifies affected consumers. This website refreshes only when a factual/privacy correction, materially stronger evidence, a substantially completed dossier, a meaningful project/architecture milestone, an explicit freshness deadline or another recorded significance trigger justifies review. Contradictory evidence holds the affected claim.

No direct write-back from the website to canonical evidence is allowed. Evidence gaps return through the KB request protocol; presentation choices remain local.

