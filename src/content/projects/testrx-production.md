---
title: "TestRX Production Release"
eyebrow: "Retrieval service · Release integrity"
summary: "An independent FastAPI, Qdrant, and SQLite retrieval service governed by a frozen release-lock contract that binds source documents, ordered chunks, rounded vectors, and local model artifacts before serving."
role: "Offline index verification, release-lock integrity checks, FastAPI serving contract, and SQLite audit persistence"
period: "Production-candidate release · public repository"
status: "In progress"
featured: false
order: 8
tags: ["Python", "FastAPI", "Qdrant", "SQLite", "Release integrity"]
questions:
  - "How should collection promotion move from destructive --replace deletion to verified alias swaps with rollback?"
  - "What container packaging changes align Docker image paths with release-lock integrity verification?"
  - "Should oversized interior sections emit an explicit parent-summary chunk or warning when descending into child chunks?"
publicUrl: "https://github.com/Koushik-Ambadi/testrxProduction"
evidence:
  state: "verified"
  publication: "approved_public"
  sourceLabel: "Published source, unit runs, and synthetic chunker fixture inspected"
  limitations: "Scoped checks ran against fake components and synthetic fixtures; live Qdrant, neural models, container startup, authentication, and multi-worker load were not exercised. At the published commit, two of four unit tests error on a fake-encoder list-vs-array mismatch fixed in the sibling research copy."
---

## Context

Moving a retrieval pipeline out of research notebooks introduces a different failure mode: code, chunking rules, embedding models, vector stores, and configuration can drift silently between build time and request time. Without an enforceable artifact boundary, a serving container can answer queries against stale vectors or mismatched model weights while reporting healthy status.

## The engineering move

The repository freezes the retrieval configuration into an independent offline index builder and an online FastAPI service (`/health`, `/prompt`, `/answer`) backed by Qdrant and SQLite. Before serving, a release-integrity validator hashes canonical contracts and artifact manifests across the source manual checksum, canonical document, 95 ordered hierarchy-384 chunks, float32 vectors rounded to six decimal places, copied parser/chunker and runtime code, Python and dependency pins, and local-only BGE/MiniLM model trees (with external model downloads disabled).

Startup validates the Qdrant collection schema, exact cosine configuration, and embedded release-contract point before accepting requests. At request time, the service encodes the query, performs exact vector search, cross-encoder reranks candidates with deterministic tie-breaking, formats section/page-grounded prompt messages without calling an LLM directly, and transactionally records the invocation, prompt, and candidate rankings in normalized WAL-enabled SQLite tables.

## What the evidence says

Source inspection confirms the end-to-end release-lock validation, Qdrant contract checks, and transactional audit store (`404` on unknown invocation IDs during `/answer` attachment). At the published revision, static release-integrity and contract-mismatch unit tests pass while two application unit tests error because the fake encoder fixture returns a Python list instead of an array-like object with `.tolist()`—a test-fixture contract defect fixed in the sibling research checkout where all four unit tests pass.

A targeted 40-token synthetic fixture also reproduced a silent coverage edge case in the copied hierarchical chunker: an oversized parent section descended into its child, preserving the parent semantic ID in lineage while omitting unique parent marker text. Packaging gaps in the Dockerfile, unguarded `--replace` collection recreation, absent `K` upper bounds, and live Qdrant/container execution remain open.
