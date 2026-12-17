# Architecture

Status: static rendering, approved public projection, SEO discovery endpoints, progressive-enhancement filtering, and GitHub Pages CI/CD implemented.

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

1. `schemas/projection.schema.json` defines the versioned boundary; `src/data/projection.json` pins KB revision `b935011`, cites all selected claim IDs under `approved_public` (`publicApproval: true`), and excludes never-publish claim `PWP-C011` plus deferred `PWP-I010`/`PWP-I011`.
2. `src/data/site.ts` holds owner-supplied identity, functional career descriptions, education, availability and contact content. Astro collections hold nine evidence-bounded project case studies and five technical notes derived from named KB records without copying raw corpus payloads or exposing private repository links.
3. Astro 7 statically renders Home, About, Work (index + 9 case studies), Notes (index + 5 notes), Contact, 404, plus `sitemap.xml`, `rss.xml`, and `llms.txt`.
4. The build validator checks all 20 HTML routes, canonicals, JSON-LD, `sitemap.xml`/`rss.xml`/`llms.txt`, schema/projection invariants, `< 3 KB` filter JS and `< 5 KB` total JS budgets, unresolved placeholders, inactive links, prohibited private fields/repo URLs and local-path leakage. Playwright and axe verify rendering, zero console errors, filtering, no-JS fallback, outbound `[data-track]` + GoatCounter hooks, contact destinations, privacy exclusions and viewport overflow on desktop and mobile Chrome.
5. Static CSS provides the responsive editorial presentation; client scripts stay minimal (theme initialization/persistence, outbound `[data-track]`, citation copy, and the `< 3 KB` progressive-enhancement filter module).

## Deferred release components

- owner approval of the current review-required projection;
- canonical production URL, sitemap and structured identity data;
- external-link and production metadata validation;
- CI, hosting, domain/DNS, analytics, human publication review and rollback automation.

## Refresh model

KB changes accumulate independently. A material-change assessment identifies affected consumers. This website refreshes only when a factual/privacy correction, materially stronger evidence, a substantially completed dossier, a meaningful project/architecture milestone, an explicit freshness deadline or another recorded significance trigger justifies review. Contradictory evidence holds the affected claim.

No direct write-back from the website to canonical evidence is allowed. Evidence gaps return through the KB request protocol; presentation choices remain local.

