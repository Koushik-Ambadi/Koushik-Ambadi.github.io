---
title: "Scheduled IPO Digest & Alerting"
eyebrow: "Scheduled pipelines · Notification boundaries"
summary: "A generalized personal Python scheduler and Telegram digest prototype combining APScheduler startup catch-up, persisted run checkpoints, and an explicit boundary between stored user schemas and active delivery wiring."
role: "Scheduled collection, startup catch-up logic, rule annotation, and user-state boundary design"
period: "Personal prototype · private repository"
status: "In progress"
featured: false
order: 9
tags: ["Python", "APScheduler", "Telegram Bot", "JSON persistence", "Reliability"]
questions:
  - "How should per-recipient delivery receipts prevent duplicate messages when catch-up runs after a partial send failure?"
  - "What automated test coverage and migration path are needed to wire stored per-user category and threshold schemas into active filtering?"
  - "How should missing notification credentials fail closed at startup rather than marking a collection run successful?"
evidence:
  state: "verified"
  publication: "approved_public"
  sourceLabel: "Private committed source and history inspected (generalized)"
  limitations: "Private repository URLs, internal paths, third-party source details, bot credentials, and recipient identifiers are excluded. No automated test suite or live collector/Telegram run was executed; daily updates were commit-recorded while alerting and per-user threshold wiring remained incomplete."
---

## Context

An automated alerting pipeline spans four distinct responsibilities: acquiring external updates, persisting snapshot state, applying selection rules, and delivering messages to recipients. Collapsing collection state and delivery state into a single step makes recovery ambiguous whenever a scheduled run fails halfway through a subscriber list.

## The engineering move

The prototype pairs an APScheduler `BlockingScheduler` (configured in `Asia/Kolkata`) with a startup catch-up routine that inspects a persisted `last_successful_run` ISO timestamp and triggers collection if prior state is missing or stale past a configured threshold. A collection runner updates the latest JSON snapshot, formats open and upcoming listings annotated with deterministic global rule markers, iterates over recipients with updates enabled, and writes the checkpoint timestamp only after the send loop finishes.

Alongside the scheduler daemon, foreground Telegram polling exposes initial endpoint registration and settings read commands backed by per-endpoint JSON profiles, settings, poll/application states, and member schemas.

## What the evidence says

Commit history and source inspection confirm working startup catch-up, persisted run state, and commit-recorded daily digest updates, while keeping the boundary between implemented code and un-wired capabilities explicit: alerting logic remained marked to be added, and foreground polling wires only endpoint registration and settings inspection. Although JSON data models store per-user category preferences and individual recommendation thresholds, the active digest path reads only top-level update enablement and global rule thresholds.

Inspection also surfaced clear reliability boundaries for future hardening: writing the run checkpoint after all sends creates at-least-once duplicate risk after partial fan-out failures, missing notification tokens return without raising, and direct JSON file replacement lacks atomic locks or automated tests.
