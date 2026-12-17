---
title: "Debugging silent -100 loss-masking stalls in LLM fine-tuning"
description: "How misapplied prompt and padding masks stall supervised fine-tuning loss, what PR #1 changed across tokenization and collation, and why fixing a mask differs from proving training gains."
kind: "Experiment log"
dateLabel: "December 2026"
readTime: "5 min"
tags: ["LLM fine-tuning", "Debugging", "PyTorch", "Evaluation"]
order: 4
evidence:
  state: "documented"
  publication: "approved_public"
  sourceLabel: "Private committed diff and training-contract inspection (generalized)"
  limitations: "Training runs, held-out task quality, base-model comparisons, and private dataset examples are excluded or unverified. Fixing label masking demonstrates a changed supervision signal, not improved checkpoint accuracy."
---

## The symptom

During supervised fine-tuning (SFT) experiments with quantized LoRA adapters, training loss and token accuracy stalled despite batches stacking into clean tensor shapes. When batch geometry looks healthy, a stalled learning curve usually points to what actually survives into the cross-entropy objective rather than a shape crash.

## What PR #1 changed

In causal language modeling, PyTorch cross-entropy ignores target positions set to `-100` (`ignore_index=-100`). Any non-`-100` label supervises next-token prediction from preceding context; any `-100` position contributes zero gradient.

Inspection of the committed masking fix across `tokenizer_utils.py`, `data_collator.py`, and `training_pipeline.py` (merged in PR `#1`) shows how the supervision contract was separated:

1. **Prompt and padding masking**: Tokenization applies the local model chat template, estimates the user-prompt boundary from standalone user tokenization, and masks prompt positions plus pad tokens with `-100` so loss focuses on assistant target tokens.
2. **Tensor stacking**: The collator stacks `input_ids`, `attention_mask`, and `labels` consistently into padded batch tensors before the custom SFT trainer moves inputs to the model device.

## What the patch does—and does not—prove

Recording a masking fix explains why loss could stall, **not** that a trained checkpoint gained quality. Inspection also surfaced four follow-up verification boundaries that must be checked before trusting SFT runs:

- **Prefix tokenization drift**: Tokenizing the user prompt alone can split boundary tokens differently from the combined user+assistant chat-template sequence, shifting the mask index by a token.
- **EOS vs PAD collision**: Reusing `EOS` as `PAD` means masking by `pad_token_id` can accidentally mask the real terminal `EOS` token; masking from the final `attention_mask` avoids that trap.
- **Truncation wipeout and diagnostic precision**: Short max-length caps can truncate away all assistant tokens (leaving zero active labels), and label diagnostics must count `-100` inside `labels` rather than `attention_mask`.
- **Generalization boundary**: A single-row validation split cannot measure task generalization; held-out group-aware splits and base-model comparisons remain separate proofs.
