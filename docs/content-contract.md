# Content contract

Status: review-required professional and project projection implemented; public release remains unapproved.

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

The current preview selects a smaller evidence-backed subset: identity/career context, six representative projects, three technical notes and professional contact destinations. A content family with no usable evidence remains absent rather than filled by generated copy. The manifest remains `publicApproval: false` until owner review.

## Implemented preview model

- `schemas/projection.schema.json` owns manifest shape and publication states.
- `src/data/projection.json` pins KB revision `cfaf7fe`, records selected claim IDs and preserves owner-statement/project-evidence limitations.
- `src/content.config.ts` validates project and note frontmatter.
- `src/data/site.ts` owns the rendered professional identity, career timeline, focus, principles, certifications, social links and proof strip.
- `docs/owner-input.md` is the owner questionnaire; it is input for review, not automatic publication approval.

The build fails if review-required content claims public approval, lacks claim IDs, includes never-publish compensation claim `PWP-C011`, loses `noindex`, contains a bracketed content placeholder or inactive `#` link, exposes a drive path or prohibited private field, or fails the expected route/document contract.

## Current selection rationale

- TestRX, Review Agent and Modular Finance Workbench lead because they provide distinct, public, source-inspected evidence across retrieval, developer tooling and finance/analytics.
- PersonalAssistant and presentation automation show deeper private-system architecture through generalized descriptions with strict data boundaries.
- Opportunity Intelligence adds applied web extraction and semantic ranking without overstating live collection quality.
- Employment pages use owner-stated dates and scope while excluding client identity, compensation, proprietary details, scale and unsupported outcomes.
- The unfinished multi-agent project appears as a learning note, not a completed case study.

## Transformation rules

- Preserve the meaning and limitation of source claims.
- Separate fact, owner statement, interpretation, hypothesis, target, estimate and unknown.
- Do not convert repository contents into personal proficiency or ownership.
- Do not convert planned outcomes into observed impact.
- Link to a deeper public owner instead of duplicating technical detail.
- Record omissions caused by privacy, weak evidence, staleness or redundancy when they materially affect interpretation.

