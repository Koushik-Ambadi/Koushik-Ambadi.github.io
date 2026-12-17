---
title: "Review Agent"
eyebrow: "Developer tooling · Code intelligence"
summary: "A policy-driven review system for embedded C repositories that keeps compiler-derived facts, structural evidence, model assistance, and remediation approval in separate layers."
role: "Architecture, compiler-backed analysis, evidence contracts, and bounded remediation"
period: "Evolving application · public repository"
status: "In progress"
featured: true
order: 2
tags: ["Python", "libclang", "CMake", "FastAPI", "MCP"]
questions:
  - "How should untrusted build scripts be isolated before broader deployment?"
  - "Which runtime properties remain outside the reach of static evidence?"
  - "How should live provider and firmware-build verification be packaged reproducibly?"
publicUrl: "https://github.com/Koushik-Ambadi/reviewAgent"
evidence:
  state: "verified"
  publication: "review_required"
  sourceLabel: "Source and history inspected · focused tests recorded"
  limitations: "Compiler and graph evidence do not prove whole-program semantics or target runtime behavior. Live providers, firmware builds, the full suite, deployment, and multi-tenant security remain unverified."
---

## Context

Repository review becomes unreliable when a model is asked to infer structure from raw files and then repair code without a trustworthy evidence layer. Embedded C adds compilation configuration, conditional code, target assumptions, and proprietary inputs to that problem.

## The engineering move

Review Agent creates an isolated run, generates a real CMake compilation database, extracts symbols and structure through libclang, evaluates configurable policy, and persists one typed report from which developer, manager, agent, and evidence views are derived. Graph and LLVM-flow analysis are attached as bounded evidence rather than promoted to complete semantic truth.

Model-assisted remediation is gated by deterministic validation and compiler declaration evidence. The separate MCP adapter reads saved evidence through an interface boundary instead of becoming a second analysis authority.

## What the evidence says

The reviewed history contains 123 local commits and a nine-commit post-public remediation increment. Six focused remediation evidence and hierarchy tests were recorded as passing. The work also preserves an important limit: compiling or structurally analysing a repository is not the same as proving firmware behavior on its target.
