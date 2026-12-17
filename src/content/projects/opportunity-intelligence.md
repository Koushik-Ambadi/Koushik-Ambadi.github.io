---
title: "Opportunity Intelligence"
eyebrow: "Web extraction · Semantic ranking"
summary: "A discovery and ranking pipeline that explores static and dynamic collection, DOM-aware extraction, multiple similarity methods, and staged reranking."
role: "Collection architecture, extraction strategy, ranking comparison, and workflow guidance"
period: "Applied prototype · public repository"
status: "Experiment"
featured: false
order: 5
tags: ["Playwright", "Extraction", "TF-IDF", "Embeddings", "Reranking"]
questions:
  - "How should live collection quality be measured across changing sites?"
  - "Which source-specific heuristics deserve reusable adapters?"
  - "How should ranking relevance be judged beyond synthetic fixtures?"
publicUrl: "https://github.com/Koushik-Ambadi/webscraping"
evidence:
  state: "verified"
  publication: "review_required"
  sourceLabel: "Source, history, and isolated extraction checks inspected"
  limitations: "Two HTML fixtures and scoring stage order were verified. Live collection, ranking quality, anti-bot behavior, and production operations remain unverified."
---

## Context

Web data does not arrive through one stable interface. Some pages are static, some require navigation or pagination, some expose useful network responses, and others need DOM-aware or heuristic extraction. Treating all of them as the same scraper makes failure hard to diagnose.

## The engineering move

The project separates discovery, rendering, extraction, normalization, scoring, and reranking. It records static/dynamic fallbacks, Playwright pagination, hierarchical extraction, and comparisons across Jaccard, TF-IDF, static embeddings, and transformer embeddings. The active pipeline combines keyword and semantic signals before reranking.

## What the evidence says

The six-commit history and selected source were inspected, and isolated checks verified two HTML fixtures plus the scoring stage order. The project is best presented as an applied extraction and ranking prototype, not as proof of robust collection across every site.
