---
title: "Evidence-Constrained Presentation Automation"
eyebrow: "Document intelligence · Generative workflow"
summary: "A private workbench that converts requirements and traceable source evidence into validated, editable presentation plans and PowerPoint artifacts."
role: "Knowledge pipeline, schema-constrained orchestration, workflow persistence, and template-aware rendering"
period: "Evolving private system"
status: "In progress"
featured: false
order: 6
tags: ["Python", "JSON Schema", "Retrieval", "LLM orchestration", "PowerPoint"]
questions:
  - "How should claim support and visual overflow be evaluated together?"
  - "Which provider failures require deterministic recovery rather than retry?"
  - "How can template authoring stay aligned with runtime validation?"
evidence:
  state: "verified"
  publication: "review_required"
  sourceLabel: "Private committed source and documentation inspected"
  limitations: "Company documents, prompts, provider payloads, generated decks, credentials, adoption, and business outcomes are excluded. Recorded test results were not rerun during this website pass."
---

## Context

Generating slides is easy; generating an editable deck whose claims can be traced to approved evidence and whose layout respects a real template is a different problem. The workflow has to constrain both meaning and rendering.

## The engineering move

Source documents remain authoritative. Extraction and indexing produce rebuildable knowledge, retrieval returns provenance-bearing evidence, model outputs must satisfy schemas and workflow rules, a plan compiler binds evidence to layouts, and the renderer consumes only an accepted contract. Template definitions are validated against runtime behavior instead of existing only as prompt instructions.

## What the evidence says

At the reviewed committed head, the private repository contains a substantial knowledge, orchestration, rendering, API, and local-workbench surface with 18 JSON schemas and 34 test modules. Source records report larger suite and PowerPoint checks, but the current website treats those as recorded—not independently rerun—results.
