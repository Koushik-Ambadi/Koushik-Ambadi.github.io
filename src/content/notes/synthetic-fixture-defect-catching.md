---
title: "Catching silent data and contract defects with small synthetic fixtures"
description: "How minimal deterministic fixtures exposed encoder array mismatches, omitted parent text in hierarchical chunks, ML target leakage, and disjoint-date correlation errors without needing production data."
kind: "Decision note"
dateLabel: "December 2026"
readTime: "5 min"
tags: ["Testing", "Synthetic fixtures", "Data integrity", "Failure intelligence"]
order: 5
evidence:
  state: "verified"
  publication: "approved_public"
  sourceLabel: "Executed synthetic checks across public and generalized private repositories"
  limitations: "Each synthetic fixture isolates one specific contract, lineage, leakage, or date-alignment defect; it does not establish production dataset prevalence or full end-to-end performance."
---

## Why small fixtures beat waiting for full environments

Full test suites often stall waiting for live vector stores, GPU drivers, market feeds, or sensitive production datasets. Yet many of the costliest bugs in retrieval, ML pipelines, and analytics are pure contract or alignment errors that fail deterministically on three rows of fake data—and pass right past generic "shape-only" smoke tests.

Across four verification exercises, tiny isolated synthetic fixtures caught concrete defects that static inspection or happy-path execution alone missed.

## Four defects caught by minimal synthetic cases

1. **Fake-vs-real dependency contract drift ([TestRX Production](/work/testrx-production))**: At the published service revision, two of four unit tests errored while static release-integrity checks passed. The fake encoder returned a Python `list` where the serving path expected a NumPy-like array supporting `.tolist()`. Fixing the fixture to match the real encoder return contract restored all four unit checks and highlighted how mocks must enforce real interface types.
2. **Silent parent-text omission in hierarchical chunking ([TestRX Production](/work/testrx-production))**: A 40-token-budget synthetic manual—one 65-word parent with a trailing unique marker plus one short child—reproduced silent coverage loss. When an oversized parent node descended into its child, the emitted child chunk inherited the parent semantic ID in lineage while dropping the parent's unique marker text.
3. **Target leakage in feature assembly (generalized ML classification pipeline)**: Isolating a pandas feature-assembly step against a two-row synthetic frame showed that rebuilding features from a pre-separation dataframe after dropping only the text description left the target column inside the feature matrix, compounded by fitting TF-IDF before the train/test split and training on un-resampled inputs.
4. **Positional vs date-aligned correlation (generalized portfolio analytics)**: Two isolated synthetic checks verified a known 10% peak-relative drawdown calculation while reproducing a correlation bug. Building a correlation DataFrame directly from returned series aligned rows by positional index instead of trading date—producing correlation `1.0` across two series recorded on disjoint dates.

## The working rule

Every pipeline stage that transforms structure, joins tables, aligns timestamps, or wraps an external model should keep a tiny deterministic fixture asserting **what must fail or survive**, not only that output keys exist. Small fixtures keep failures reproducible even when private datasets or external infrastructure stay offline.
