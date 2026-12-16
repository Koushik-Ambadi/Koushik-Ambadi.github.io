# Project-specific rules

Status: active, reviewed 2026-12-17.

## PWP-R001 — Evidence-bounded claims

- Applies to: all content and transformations
- Rule: preserve KB evidence, epistemic status, limitations and attribution; never strengthen a claim during rewriting.
- Verification: projection and content validation plus human review.

## PWP-R002 — Private KB boundary

- Applies to: all ingestion and repository content
- Rule: consume only explicit approved projections; never copy or expose the private corpus by default.
- Verification: manifest allowlist and prohibited-content checks.

## PWP-R003 — Selective refresh

- Applies to: regeneration and deployment
- Rule: accumulate ordinary KB changes and refresh only after meaningful-change, freshness and approval gates pass.
- Verification: release record cites its trigger and projection revision.

## PWP-R004 — Contract before scaffolding

- Applies to: initial implementation
- Rule: define the first-release content/projection contract and acceptance fixtures before creating the site framework.
- Verification: Gate 1 completion in `roadmap.md`.

## PWP-R005 — External actions require authorization

- Applies to: remote creation, public visibility, domains, analytics and deployment
- Rule: do not perform these external actions without explicit user authorization for the selected target.
- Verification: recorded decision or approval reference.

