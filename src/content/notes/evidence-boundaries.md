---
title: "Why AI systems need an authority boundary"
description: "A recurring design pattern across retrieval, code review, personal data, and analytics: models assist, but facts and consequential writes keep a deterministic owner."
kind: "Concept note"
dateLabel: "December 2026"
readTime: "4 min"
tags: ["AI reliability", "System design", "Human approval"]
order: 1
evidence:
  state: "documented"
  publication: "review_required"
  sourceLabel: "Cross-project interpretation"
  limitations: "This is an evidence-backed synthesis across several projects, not a claim that one pattern is universally optimal."
---

## The recurring problem

An LLM can produce a useful proposal and still be wrong about a source fact, a code symbol, a calculated value, or the state of an external system. If the proposal and the authority share one untyped channel, the system becomes difficult to inspect and even harder to correct.

## The pattern

The systems I find most dependable separate five stages:

1. an authoritative source or durable record;
2. deterministic processing and validation;
3. bounded model assistance for proposing, ranking, or explaining;
4. verification or explicit approval;
5. an auditable result with failure state preserved.

TestRX keeps the manual and provenance-rich document model authoritative. Review Agent grounds findings in compiler evidence. PersonalAssistant routes consequential changes through domain services and owner approval. The finance workbench keeps calculations separate from interpretation.

## The trade-off

This adds contracts, state, and tests. It may be excessive for a disposable prototype. It becomes valuable when results are reused, decisions are consequential, inputs change, or another engineer must explain why the system behaved as it did.
