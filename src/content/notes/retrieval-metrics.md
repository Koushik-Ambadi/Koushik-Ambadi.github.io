---
title: "Retrieval quality is not answer quality"
description: "What a strong Recall@K result proves, what it leaves open, and why context budget and multi-unit questions belong in the evaluation."
kind: "Experiment log"
dateLabel: "December 2026"
readTime: "5 min"
tags: ["RAG", "Evaluation", "Retrieval"]
order: 2
evidence:
  state: "documented"
  publication: "review_required"
  sourceLabel: "TestRX recorded benchmark and source inspection"
  limitations: "Metrics are tied to one controlled technical manual and a 196-question dataset; this note does not claim general RAG performance."
---

## A bounded result

The selected TestRX configuration recorded strict Recall@5 of 0.949 and MRR of 0.883 over 196 grounded questions. That means the expected evidence was usually retrieved near the top of the ranked result under the benchmark contract.

It does not mean an answer generator is 94.9% correct. It does not establish generalization to another document family, production latency, or user acceptance.

## The useful failure signal

Multi-unit questions recorded lower Recall@5 than single-unit questions. Increasing the reranker candidate depth from K10 to K20 also reduced strict Recall@5 in the frozen comparison. More candidates and more model work did not automatically produce a better final evidence set.

## The decision

The chosen configuration traded a small amount of theoretical maximum recall for a much smaller returned context than a token-window control. The important artifact is not only the winning number; it is the explicit relationship between retrieval quality, evidence coverage, and context cost.
