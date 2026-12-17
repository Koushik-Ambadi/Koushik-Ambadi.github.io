# Growth, Reach & Improvisation Roadmap

Status: Draft action plan for `downstream/personal-website` (aligned with KB revision `b935011`, `publication-policy.md`, and `content-contract.md`).

## Context & Guardrails

- **Current baseline**: `src/data/projection.json` is set to `publicationState: "approved_public"` (`publicApproval: true`) at KB revision `b935011`, with `astro.config.mjs` configured for `https://koushik-ambadi.github.io`.
- **Parallel workstreams**: `@seo-analytics-engineer` owns `sitemap.xml`, `rss.xml`, `llms.txt`, JSON-LD, OpenGraph meta tags, privacy-safe analytics, and outbound attribution/citations.
- **Hard boundaries (`docs/publication-policy.md`, `docs/content-contract.md`)**:
  - Never expose client/employer identifiers beyond approved scope, private repo paths, credentials, or unapproved scale/impact metrics.
  - Preserve claim limitations and `epistemic_status` / `evidence_status` distinctions.
  - Keep `PWP-I011` (resume download) excluded until the resume-builder downstream produces an owner-approved artifact.
  - Never add third-party trackers without an approved privacy treatment.

---

## P0 — Autonomous High-Leverage Enhancements (Ready Now)

These items can be implemented in the owner's absence while staying strictly within existing KB evidence and publication rules.

### 1. Content & Evidence Depth (3 Case Studies + 2 Engineering Notes)

All candidate claims below exist in `D:\personal_engineering_kb\claims.json` and can be authored using existing `src/content.config.ts` schemas (with `projection.json` updated to register the selected `claimIds`):

| Type | Target Slug / Topic | Verified KB Claims | Public-Safe Angle & Explicit Boundary |
|---|---|---|---|
| **Case Study** | `ai-server-harness` | `HARNESS-C001` | `BenchmarkRunner` injecting backend + heartbeat collector for session and per-prompt telemetry. Keep generalized if repo visibility is private. |
| **Case Study** | `testrx-production` | `TESTRX_PROD-C001`, `TESTRX_PROD-C002`, `TESTRX_PROD-C003`, `TESTRX_PROD-C004` | Frozen release contract binding source, canonical doc, ordered chunks, rounded vectors, and Qdrant contract validation; highlight how synthetic fixtures caught parent-text omission and fake-encoder list/array mismatch. |
| **Case Study** | `ipo-alerts` (generalized) | `IPO-C001`, `IPO-C002`, `IPO-C003` | APScheduler startup catchup + persisted run state; explicitly document the boundary between implemented Telegram registration/settings reads and un-wired per-user digest thresholds. |
| **Eng. Note** | `llm-loss-masking-debug` | `FINETUNE-C001`, `FINETUNE-C002`, `FINETUNE-C003` | How `-100` label masking for user/padding tokens caused loss/accuracy stalls across `data_collator.py`, `tokenizer_utils.py`, and `training_pipeline.py` (fixed in PR `#1`, `b094a13`). Explicitly state training quality gains are not established. |
| **Eng. Note** | `synthetic-fixture-defect-catching` | `TESTRX_PROD-C003`, `TESTRX_PROD-C004`, `STRUCTURE-EVAL-PEAK-TIMING`, `MAINTENANCE-C001`, `QUANT-C001`, `VEHICLE-C001`, `PHOTO-C001`, `REPORTS-C001` | Cross-project pattern: using small deterministic synthetic fixtures to catch array-like mismatches, peak-timing off-by-one defects, target leakage, correlation date-alignment bugs, and duplicate-key joins without production data. |

### 2. UX & Interactive Polish (Zero-Framework, Progressive Enhancement)

- **Tag & Domain Filtering on `/work` and `/notes`**:
  - Add `data-tags`, `data-status` (on `/work`), and `data-kind` (on `/notes`) attributes to cards in `src/pages/work/index.astro` and `src/pages/notes/index.astro`.
  - Render clickable filter pills + a lightweight text search input enhanced by a small vanilla JS module (< 3 KB, zero external dependencies). Without JS, all items remain visible and accessible.
- **Interactive Evidence-Boundary Drawer & Reading Progress**:
  - On `/work/[id]` and `/notes/[id]`, add a thin top reading-progress indicator and a collapsible `<details>` / drawer panel ("Inspect Evidence & Limitations") displaying `evidence.state`, `evidence.publication`, `evidence.sourceLabel`, `evidence.limitations`, and linked `claimIds` from `projection.json`.
- **Performance & Accessibility Guardrails**:
  - Extend `scripts/validate-build.mjs` and `tests/e2e/site.spec.ts` to assert zero console errors, `@axe-core/playwright` compliance across filtered states and open/closed evidence drawers, and a strict client-JS budget (< 5 KB total).

### 3. Build-Time OpenGraph Image Generation (`og-image`)

- Add a deterministic build-time SVG-to-PNG generator (e.g., Satori/Resvg or SVG template rendered to `public/og/*.png` at 1200×630) for the home page, `/work/*`, and `/notes/*` showing the page title, eyebrow, and evidence state pill in the site's light-theme palette (`#f2efe6`).
- Wire the generated URLs into `og:image` and `twitter:image` in `BaseLayout.astro` (coordinating with `@seo-analytics-engineer`).

---

## P1 — Reach & Distribution (Requires Owner Action / Live Host)

1. **GitHub Profile README Cross-Linking (`Koushik-Ambadi/Koushik-Ambadi`)**:
   - Update the 784-word progressive portfolio README (revision `22026fa`, governed by `PROFILE-D006` 600–900-word budget) to link directly to `https://koushik-ambadi.github.io`, `/work`, and `/notes` as the canonical long-form case-study and field-note destination.
2. **Search Engine Webmaster Verification**:
   - After GitHub Pages deployment is live, verify ownership in **Google Search Console** and **Bing Webmaster Tools** using env-driven meta verification tags (e.g. `PUBLIC_GSC_VERIFICATION`, `PUBLIC_BING_VERIFICATION`) or static verification files in `public/`, then submit `https://koushik-ambadi.github.io/sitemap.xml`.
3. **Canonical-Link Syndication Workflow (dev.to / Hashnode / LinkedIn)**:
   - **Rule**: Always publish on `koushik-ambadi.github.io/notes/*` first so search engines index the canonical URL.
   - Cross-post full engineering notes to **dev.to** and **Hashnode** with `canonical_url` set to `https://koushik-ambadi.github.io/notes/<slug>`.
   - Share concise technical takeaways on **LinkedIn** linking back to the canonical note/case study with clean attribution params (`?utm_source=linkedin&utm_medium=social`).

---

## P2 — Owner-Dependent & Blocked Milestones

1. **Resolve `PWP-I011` (Resume / CV Download)**:
   - Keep any resume download link absent until the resume-builder downstream generates an evidence-backed resume pinned to KB revision `b935011` and the owner explicitly approves it. Once approved, expose a `/resume` summary or PDF download on `/about` and `/contact` with matching `kbRevision` metadata.
2. **Resolve `PWP-I010` (Owner Confirmation Items)**:
   - Confirm preferred public name order (`Ambadi Koushik` vs `Koushik Ambadi`), exact HR title wording, degree/campus wording, and any public credential URLs.
