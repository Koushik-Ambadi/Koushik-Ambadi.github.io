# Testing and quality gates

Status: planned; no application tests exist.

Gate 0 verification checks Git state, submodule pin, documentation links and absence of private corpus payloads.

Future blocking checks should cover:

- projection schema and claim/evidence references;
- rejection of unapproved, private, stale or contradiction-held records;
- prevention of claim-strength upgrades during transformation;
- reproducible static build from pinned repository and projection revisions;
- route, link, sitemap, metadata and structured-data validity;
- accessibility, keyboard use, contrast and semantic structure;
- measured performance under a recorded environment;
- responsive rendering and supported browsers;
- release identity, approval and rollback target.

Thresholds and tools must be selected and recorded before they become release claims. A skipped or unavailable check is never reported as passed.

