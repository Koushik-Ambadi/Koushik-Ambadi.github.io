# Content contract

Status: placeholder-preview contract and machine-readable schema implemented; real professional content remains unapproved.

## Audience and purpose

The website should support a recruiter, engineer, collaborator or curious reader moving from a short identity scan into evidence-backed technical depth. It should show current capability, working method, decisions, failures, experiments, interests and limitations without becoming an exhaustive private dossier.

## Required projection metadata

Every material content item must carry or resolve to:

- stable claim or evidence ID;
- project attribution;
- KB revision and source date;
- provenance locator;
- epistemic and evidence status;
- coverage/maturity and limitations;
- public approval state;
- freshness or material-change trigger;
- related deeper record when public and approved.

## Candidate content families

Identity/current focus, representative projects, experience, decisions/trade-offs, problem/solution and failure records, technology/concept maps, domain/workflow insights, experiments, technical notes, goals/current questions and approved contact/profile links.

The first release must select a smaller evidence-backed subset. A content family with no approved evidence remains absent rather than filled by generated copy. Until that selection exists, the local preview uses visibly bracketed placeholders and a manifest with `publicApproval: false`.

## Implemented preview model

- `schemas/projection.schema.json` owns manifest shape and publication states.
- `src/data/projection.json` pins KB revision `192b130` and records why identity, work and contact entries remain placeholders.
- `src/content.config.ts` validates project and note frontmatter.
- `src/data/site.ts` owns identity, focus, principle, social and proof-strip placeholders.
- `docs/owner-input.md` is the owner questionnaire; it is input for review, not automatic publication approval.

The build fails if the preview claims public approval, contains claim IDs, omits preview limitations, loses `noindex`, exposes a drive path, or fails the expected route/document contract.

## Transformation rules

- Preserve the meaning and limitation of source claims.
- Separate fact, owner statement, interpretation, hypothesis, target, estimate and unknown.
- Do not convert repository contents into personal proficiency or ownership.
- Do not convert planned outcomes into observed impact.
- Link to a deeper public owner instead of duplicating technical detail.
- Record omissions caused by privacy, weak evidence, staleness or redundancy when they materially affect interpretation.

