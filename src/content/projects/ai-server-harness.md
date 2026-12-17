---
title: "AI Server Harness"
eyebrow: "LLM benchmarking · Telemetry instrumentation"
summary: "A model-benchmarking harness using dependency-injected backend and heartbeat telemetry collectors to record session load times, per-prompt timings, and host/GPU samples into JSONL."
role: "Runner lifecycle design, adapter injection, system telemetry sampling, and measurement-boundary auditing"
period: "Experimental harness · public repository"
status: "Experiment"
featured: false
order: 7
tags: ["Python", "LLM evaluation", "Transformers", "Telemetry", "JSONL"]
questions:
  - "How should try/finally cleanup wrap backend failures so heartbeat threads stop and models unload reliably?"
  - "What streaming callback is needed so ttft_ms reflects true first-token latency instead of full generation time?"
  - "Which model revision, random seed, cache-state, and hardware manifest fields are required for repeatable comparisons?"
publicUrl: "https://github.com/Koushik-Ambadi/ai-server-harness"
evidence:
  state: "verified"
  publication: "approved_public"
  sourceLabel: "Public source, retained JSONL structure, and synthetic lifecycle replay inspected"
  limitations: "Synthetic lifecycle checks used fake backends without live CUDA or NVML devices. At the inspected commit, ttft_ms measures total blocking generation time, exception cleanup is unguarded, and retained JSONL sessions do not establish comparative model rankings."
---

## Context

Local LLM benchmarking tools often mix model loading, generation loops, system monitoring, and result formatting inside one script. When timings and resource samples live in ad-hoc logs, comparing quantization branches or diagnosing memory spikes becomes unreliable—and subtle timing definitions can easily be misread.

## The engineering move

`BenchmarkRunner` separates orchestration from model execution and hardware sampling through dependency injection: a backend adapter and a heartbeat collector are passed into the runner at construction. Each session generates a UUID, loads the target model once while measuring cold-load time, iterates through prompts sequentially under that single load, wraps each generation call with daemon heartbeat sampling (CPU and RAM via `psutil`, GPU utilization and memory via NVML), and appends structured session records to JSONL.

A benchmark matrix script exercises a Transformers backend across 4-bit NF4, 8-bit, and FP16 branches with bounded token generation, keeping raw session payloads separated by session ID.

## What the evidence says

Source inspection and retained JSONL outputs confirm the session structure (two 4-bit Transformers sessions with three prompts and 15–28 telemetry samples each) and verified instrumentation plumbing. A synthetic replay with fake backend and heartbeat collaborators verified the load, start, generate, stop, and unload sequence as well as JSONL telemetry round-tripping.

Audit inspection also recorded concrete measurement boundaries: a simulated generation exception reproduced a cleanup gap where the runner exited before stopping telemetry or unloading the model, and `ttft_ms` at the inspected revision records wall-clock time across the entire blocking generation call rather than true streaming first-token latency. Hardware provenance, live CUDA execution, and comparative model rankings remain unverified.
