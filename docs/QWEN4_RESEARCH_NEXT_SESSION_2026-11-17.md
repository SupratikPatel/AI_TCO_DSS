# Optional next-session research: identify the intended small Qwen4

## Author-selected priority and follow-up, 2026-11-17

Research the intended small Qwen4 model first, then continue implementation.

The resumed session performed this bounded check before phase 3. Alibaba's current
November 16 primary announcement still names Qwen4-Max and describes smaller
open-weight Qwen4 models as forthcoming. The official Model Studio log identifies
the Max preview; its cloud release entry does not identify a released small local
artifact. The Qwen organization page and targeted discovery searches supplied no
exact official small-model card in this check. That is not proof of global absence.

Outcome: intended small-model identity, repository/endpoint, pinned revision,
parameter count, architecture, context, license, pack, memory requirements and
runtime/task evidence remain unknown. A model name/link was requested while
independent implementation continued. No Qwen4 catalog data, Max-to-small benchmark
transfer, coefficient change, weight download or paid inference occurred.
The author subsequently clarified that they saw benchmarks on the official website
only, with the small model's number/name expected when it is released. This confirms
announcement-level interest rather than identifying an available small artifact.
No further model-link question is pending. Reuse this check; repeat only with a new
official release or the author's exact link.

Primary pages accessed again on 2026-11-17:

- [Alibaba's release announcement](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max?_p_lc=1),
  paragraph immediately following availability: smaller open-weight releases are
  future work; no exact small artifact is identified there.
- [Official Model Studio release log](https://www.alibabacloud.com/help/en/model-studio/newly-released-models),
  updated November 16; Max preview is a cloud release entry.
- [Official Qwen organization](https://huggingface.co/Qwen), discovery only; a partial
  listing cannot establish absence. No substantive raw benchmark acquisition here.

The author said: "maybe more research on qwen 4, the new small model" while switching
conversations. Save this as an optional priority, not a confirmed model identity or
authorization to change catalog/ranking policy. No full model review has happened.

## Bounded identity check on 2026-11-17

Alibaba's primary announcement dated November 16 identifies Qwen4-Max as released
and describes smaller open-weight Qwen4 releases as forthcoming. The inspected
announcement does not establish an exact small-model repository, revision, size or
license. This is not an exhaustive claim that no small model exists anywhere today.

Sources inspected (accessed 2026-11-17):

- [Alibaba's Qwen4-Max announcement](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max?_p_lc=1).
- [Official Model Studio release log](https://www.alibabacloud.com/help/en/model-studio/newly-released-models).
- [Official Qwen organization](https://huggingface.co/Qwen), a discovery entry point;
  a partial organization listing is not proof of release absence.

Search snippets and older third-party claims that Qwen4 is unavailable are not a
release-status authority. Recheck the official current announcement/model card when
research resumes. Do not confuse the Qwen4 generation, a 4B parameter count or 4-bit
quantization. Do not substitute the cloud Max endpoint for an intended local model.

## Focus if the author chooses research first

1. Establish the exact official repository/endpoint, revision, release state and
   license. If the author's model remains ambiguous after checking primary sources,
   request its model link/name while continuing independent phase 3 work.
2. For a released open model, inspect model card/config and artifact metadata without
   downloading weights: architecture/total versus active parameters, attention/KV
   layout, supported context, pack/revision, footprint, KV dtype and runtime support.
3. Separate vendor task claims from independent measurements. Preserve benchmark,
   version, harness, sample counts, prompts/outputs, quantization, cache, speculative
   settings, hardware and offered load. Missing fields stay unknown. Model-level
   scores, token agreement and relative accuracy recovery are not quantized task
   success rates or penalties to multiply into the existing score.
4. Compare only supported evidence with the saved Qwen 27B and Flash-Next hypotheses
   on Spark/M5 and the frontier API reference. Keep occupied long context, four/five
   concurrent tasks, retained state, TTFT percentiles, successful throughput/errors,
   task success and accounting boundaries distinct. Memory fit alone proves no SLA.
5. Save primary URLs, access dates, pinned revisions and concise evidence/gap notes;
   preserve new raw captures/hashes in a separate archive if substantive acquisition
   occurs. Reuse existing reviews instead of repeating their downloads. No production
   import or coefficient fitting from release marketing; scope such changes separately.

No weights or paid API requests were used for this identity check. Do not rent
hardware, run paid inference or download model weights later. No machine is
available. If only a roadmap exists, record it and return to phase 3; do not invent
specifications, EU endpoint guarantees, measurements or a minimum-precision policy.
