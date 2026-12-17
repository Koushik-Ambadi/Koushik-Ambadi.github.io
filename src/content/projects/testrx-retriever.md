---
title: "TestRX Retriever"
eyebrow: "Retrieval research · RAG evaluation"
summary: "A source-grounded retrieval system that reconstructs a technical manual with provenance, evaluates multiple retrieval strategies, and separates research evidence from the later service boundary."
role: "Canonical parsing, retrieval research, evaluation, and release-boundary design"
period: "Research project · evolving evidence record"
status: "In progress"
featured: true
order: 1
tags: ["Python", "BGE", "MiniLM", "Qdrant", "FastAPI"]
questions:
  - "How well does the selected configuration generalize beyond one controlled manual?"
  - "Can multi-unit evidence retrieval improve without doubling the context budget?"
  - "Which latency and reliability properties hold in a deployed environment?"
publicUrl: "https://github.com/Koushik-Ambadi/testrx_retriever"
evidence:
  state: "verified"
  publication: "review_required"
  sourceLabel: "Source inspected · benchmark results recorded"
  limitations: "The 196-question retrieval results are dataset-specific and were not rerun during this website pass. They are retrieval metrics, not answer accuracy or a production SLA."
---

## Context

Technical-document retrieval often fails before generation begins: structure is flattened, tables lose lineage, chunks stop pointing to the source, and evaluation questions accidentally depend on one chunking strategy. TestRX treats the approved manual—not an LLM output—as factual authority.

## The engineering move

The project reconstructs a canonical document with physical and logical provenance, then builds a chunking-independent question set. Lexical, static, dense, fusion, and reranking approaches are compared through a persisted evaluation contract. A hierarchy-aware 384-token configuration using BGE retrieval and MiniLM reranking was selected over flatter baselines because it balanced strict retrieval quality with bounded returned context.

The later FastAPI/Qdrant/SQLite/Docker service lives in an independently versioned repository. Keeping research and release histories separate prevents a convenient deployment wrapper from being mistaken for experimental proof.

## What the evidence says

The recorded frozen configuration reports strict Recall@5 of 0.949 and MRR of 0.883 over 196 grounded questions, with 715 mean regex tokens returned. A K20 reranking experiment performed worse than K10, and multi-unit questions remained materially harder than single-unit questions. Those negative and uneven results are part of the project story, not details to hide.
