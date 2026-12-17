---
title: "PersonalAssistant"
eyebrow: "Personal systems · Bounded AI"
summary: "A private modular application for nutrition, training, and health records that combines deterministic domain logic, durable local data, MCP coordination, and owner-approved model assistance."
role: "Domain boundaries, typed operations, auditability, offline-first workflows, and reliability"
period: "Active personal project · private"
status: "In progress"
featured: false
order: 4
tags: ["Python", "FastAPI", "SQLite/PostgreSQL", "MCP", "PWA"]
questions:
  - "How should concurrency and migration recovery be validated against a live PostgreSQL environment?"
  - "Which advisory findings are useful without becoming health claims?"
  - "What is the smallest safe public demonstration dataset?"
evidence:
  state: "verified"
  publication: "review_required"
  sourceLabel: "Private source and 207-commit history inspected"
  limitations: "Personal records, health data, prompts, credentials, private URLs, and implementation details are excluded. This is an evolving private application, not evidence of medical validity or internet-scale operation."
---

## Context

Personal data applications cross several authority boundaries: a recorded meal is a fact, a nutrient calculation is deterministic, a trend is an interpretation, and a model-generated suggestion is advisory. Blurring those levels creates silent errors and unsafe automation.

## The engineering move

PersonalAssistant uses domain packages for Nutrition, Training, and Health; platform services for audit, coordination, events, feedback, and knowledge; and thin HTTP/MCP composition. Consequential operations pass through validated domain services and scoped owner approval. The later offline-first PWA work adds service-worker fallback and durable offline storage requests without treating disconnected state as automatically trustworthy.

## What the evidence says

The inspected history spans 207 commits, 36 migration revisions, and a broad set of named test modules. Source inspection verifies prepare/commit separation, typed MCP contracts, and dedicated audit lifecycles. Live external models, OAuth, concurrency stress, backup/rollback, and public safety remain open verification areas.
