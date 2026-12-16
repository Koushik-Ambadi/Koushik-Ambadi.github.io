# Architecture

Status: planned; no implementation exists.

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

## Planned components

1. Projection intake validates schema, KB revision, claim IDs, approval, visibility, limitations and freshness.
2. Content preparation maps accepted records into page-level content without strengthening claims.
3. Astro renders static HTML, metadata, sitemap and structured identity data.
4. Validation checks evidence references, prohibited data, required fields, links, accessibility, performance and build reproducibility.
5. Human review approves the public diff.
6. CI deploys the approved main revision and records release/rollback identity.

## Refresh model

KB changes accumulate independently. A material-change assessment identifies affected consumers. This website refreshes only when a factual/privacy correction, materially stronger evidence, a substantially completed dossier, a meaningful project/architecture milestone, an explicit freshness deadline or another recorded significance trigger justifies review. Contradictory evidence holds the affected claim.

No direct write-back from the website to canonical evidence is allowed. Evidence gaps return through the KB request protocol; presentation choices remain local.

