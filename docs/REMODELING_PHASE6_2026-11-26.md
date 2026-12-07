# Phase 6 loaded-service operating point

The [versioned API continuation](REMODELING_PHASE6_API_2026-11-26.md) adds the
commercial endpoint matcher in 0.1.11 and records the remaining trace gaps.

Engine/result 0.1.10 can attach a measured operating point to a single-node
local sizing or recommendation result. Scenario schema remains 2. The acceptance
case reuses the Phase 5 Spark shape of 25 seats, five peak requests, eight
retained sessions and 128,000 configured context tokens. The synthetic INT4
Qwen3.8-27B case declares 127,500 actual prompt tokens, a 500-token generation
budget, 128,000 occupied tokens, a cold cache and a five-request burst within
10 ms. Those shape choices are test inputs. The saved INT2 Flash-Next planning
case still exercises the five-stream batching and joint-memory checks.

## Matching and reporting

- Set the actual prompt, arrival pattern, peak requests and cache fraction in
  `workload`. Set the generation budget, occupied context, exact model, artifact
  and pack revisions, runtime/version, cache state and protocol in
  `sizing.benchmark_conditions`. The protocol should identify the harness,
  scheduler/launch settings and client measurement boundary. Hardware and node
  count, KV precision, speculation and residency come from the deployment inputs.
  When a joint allocation is supplied, the declared occupied context must fit
  its active allocation.
- The resolver matches actual prompt, configured capacity, occupied context,
  output budget and execution/load fields exactly. It chooses one eligible run
  using the existing source-tier and date order. Throughput, TTFT and outcomes
  stay linked to that run.
- A `successful_output_tps` record reports successful output tokens divided by
  client wall time from the first measured request to the last terminal outcome.
  Errors and timeouts stay in the window and in the outcome counts. The run
  retains attempts, successful completions and errors, with optional median
  per-request decode speed and client p95 TTFT among successful requests. A run
  that drained with zero successful responses can report zero TPS and leave
  successful-request timing unknown.
- A matched p95 can meet or fail an explicit p95 latency threshold. Missing p95
  stays unknown, including when a scalar first-token observation exists. The
  aggregate rate describes the observed protocol. The monthly capacity
  calculation continues to use its existing measured-first aggregate or
  formula policy. Overall loaded-service admission remains unknown.

## Evidence review

No inspected primary source supports the declared Spark operating point. The
following sources provide narrower evidence.

| Primary source | What was measured and what prevents matching |
|---|---|
| [Fortunato's pinned vLLM/FP4 recipe](https://github.com/devopsfortunato/Qwen3.8-Flash-Next-FP4-Local-DGX-Spark/blob/6aab1a5589dfd0cd93cb0ffc8d50392cfaffa9b6/README.md) | Five prompts of 246,388–253,222 tokens generated 3,000 tokens each. The fifth first token arrived at 652 s. The workload lengths differ, and the summary gives a last arrival without the same-run p95 and request outcome trace. |
| [TensorFold's pinned Spark recipe](https://github.com/MiaAI-Lab/Qwen3.8-Flash-Next-Single-DGX-Spark-TensorFold/blob/20e15e41f2f514a0d287710f4665ee1b5009ba41/README.md) | The five-stream speed table uses short prompts and 400-token outputs. Its cold long-prompt ladder is a separate experiment. The configured 262,144-token window does not identify the occupied context of the speed run. |
| [One-Spark vLLM/Flash-Next NVFP4 run matrix](https://github.com/ursuciprian/qwen3.8-flash-next-1x-dgx-spark#every-number-and-where-it-comes-from) | The four-stream depth sweep reaches 64K on the v2.1.0 recipe. The 128K cold TTFT measurement comes from a separate v2.4.0 single-stream sweep. |
| [Qwen3.8-27B Spark quantization and runtime study](https://forums.developer.nvidia.com/t/comprehensive-qwen3-8-27b-study-on-dgx-sparks-quantization-speculative-decoding-and-tp-dp-scaling/381102) | The concurrency comparison uses 128 input and 128 output tokens. |
| [Hibana single-Spark comparison](https://borowiecki.dev/pdf/2611.10469) | The throughput sweep uses 16K SPEED-Bench prompts. The AgentPerf-Local cache and task-throughput measurements are from a separate trace workload. |

The saved Surogate case illustrates why timing boundaries and outcome counts must
travel together. Its 16-client comparison measured p50 TTFT with 512-token input
and 128-token output on eight RTX 5090s. Its separate host-offloaded run at 64
clients recorded timeouts. The archived harness captures per-turn client TTFT and
decode speed and can emit JSONL. Original per-turn logs for the cited cases were
unavailable. [Surogate review](REMODELING_PHASE4_2026-11-17.md#surogate-evidence-checked-2026-11-22)
[Archived benchmark harness](evidence/user_report_review_2026-11-12/surogate/surogate/serve/tools/bench/agentic_long_bench.py.txt)

The Swiss Safe two-GPU server is a separate placement and timing case. Its
214 output tokens/s sums accepted tokens over active generation intervals.
The published RAM and SSD profiles use different active-slot limits and
settings. A separate comparison needs client drain traces and per-profile
placement manifests. [Evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md#swiss-safe-and-penkin-evidence-2026-11-26)

## Primary run bundle still needed

1. The pack repository revision and actual file digest or shard manifest, its
   upstream model revision, and the exact runtime build or image digest. Include
   launch, scheduler, cache dtype, cache preparation, speculation and placement
   settings for the same run.
2. One Spark at the declared prompt, occupied depth and output budget with five
   concurrent requests. A four-request run needs its own offered-load declaration.
   Include prompt/tokenization and load-generator versions, exact arrival trace
   or burst window, warmup and drain boundaries, and the retained-state and
   workspace placement if those are part of the comparison.
3. Request-level client timestamps for submission, first token and terminal
   outcome, plus prompt/occupied/output token counts. Account for errors,
   timeouts and retries explicitly. Include the wall-clock denominator, TTFT
   cohort and percentile method, sample counts and repetitions so the successful
   output, decode and latency statistics can be recomputed from the same run.

No production benchmark row was admitted. The synthetic data is confined to
the regression suite. The referenced primary bundles are still needed for a
Spark operating point and for a versioned API comparison.

## Verification

The full Python suite exited successfully with 959 passes, 13 evidence skips
and three historical expected failures. The focused matching/property run
passed 32 cases. All 34 frontend component tests passed, along with frontend
type checking, OpenAPI type drift, catalog validation, strict mypy and scoped
Ruff checks. JSON schemas and frontend API types were regenerated. The staged
index SHA-256 matched the pre-change value and the evidence archives were
preserved.
