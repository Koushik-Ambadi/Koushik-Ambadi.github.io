# Personal Website

An evidence-bounded personal website and professional identity hub. This repository is a separately versioned downstream consumer of the private engineering knowledge base; it owns public-safe selection, presentation, validation, release and rollback, but never becomes the authority for professional claims.

Status: approved public static portfolio deployed via GitHub Actions and GitHub Pages (`https://koushik-ambadi.github.io`), derived from KB revision `b935011`. Professional facts are owner-supplied or tied to KB claims, project mechanics come from source-inspected dossiers, and cookieless analytics stays opt-in via `PUBLIC_ANALYTICS_GOATCOUNTER_ENDPOINT` (unset by default).

## Local preview

Run with the project-local supported Node runtime through npm scripts:

```text
npm install
npm run dev
```

Quality checks:

```text
npm test
npm run test:e2e
```

The implemented page set is Home, About, nine Work case studies (with progressive-enhancement status/tag/search filtering), five Engineering Notes (with progressive-enhancement kind/tag/search filtering), Contact, 404, plus `sitemap.xml`, `rss.xml`, `llms.txt`, and `og-image.png`. The [owner input record](docs/owner-input.md) remains source material; the rendered content is governed by `src/data/projection.json` (`approved_public`) and may not strengthen its claims.

## Active gate

Public portfolio expansion and progressive-enhancement filtering active; resume download (`PWP-I011`) and optional credential URLs / exact HR title wording (`PWP-I010`) remain intentionally omitted pending owner confirmation.

Start with [the documentation index](docs/README.md), [architecture](docs/architecture.md), [content contract](docs/content-contract.md), [publication policy](docs/publication-policy.md), and [roadmap](docs/roadmap.md).

## Upstream evidence baseline

- Knowledge base: `personal_engineering_kb`
- Adopted KB revision: `b935011` (professional profile intake plus expanded project evidence baseline)
- Canonical dossier: `corpus/projects/Personal Website Planning/`
- Evidence status: approved public owner profile projection plus source-inspected and executed-verification project claims

No raw private KB content, compensation, phone number, client identifier, health record or proprietary payload is copied into this repository. Content enters through the versioned projection manifest and remains non-public until the release gate passes.

