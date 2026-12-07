# Phase 6 versioned API operating point

Engine/result 0.1.11 adds versioned commercial-API operating points to the
Phase 6 resolver. Scenario schema remains 2. A scenario can declare a local
pack and an API endpoint independently against the same workload. The saved
Spark comparison still uses 25 seats, eight retained sessions and five
simultaneous requests. Its synthetic load occupies 128,000 tokens, with a
127,500-token prompt, a 500-token output budget and a cold-cache burst of five
requests within 10 ms. [Local Phase 6 record](REMODELING_PHASE6_2026-11-26.md)

## Declaring a comparison

- Put the API client runtime and version, cache state, occupied context,
  per-request output budget and harness protocol in
  `decision.api_benchmark_conditions`. For its `api_endpoint`, declare the
  catalog model ID, provider, concrete endpoint identifier, pinned served
  revision, region, service tier, global/EU-pinned route and gateway type.
  Record the API version and routing, fallback, streaming and retry settings
  in the protocol. The local pack declaration stays under sizing.
- The query uses workload peak requests, occupied prompt, cache fraction,
  arrival and gateway. The configured context is the comparison's declared
  context limit. A provider's advertised maximum does not supply the limit
  used by the measurement. The selected endpoint and observed run must match
  the model and the route used by the candidate's cost baseline.
- The resolver attaches a single run with successful output throughput, optional
  median per-request decode speed, optional client p95 TTFT among successful
  requests, and terminal counts. An eligible p95 can meet or fail the p95
  requirement. The existing scalar speed checks and price and quality inputs
  retain their established meanings. Overall service admission stays unknown.

## Primary evidence reviewed

| Source | Evidence and eligibility |
|---|---|
| [Claude model IDs and versioning](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) and [inference geography](https://platform.claude.com/docs/en/manage-claude/data-residency) | A canonical model ID establishes a served snapshot. First-party inference geography supports global and US routing. An EU comparison needs a specifically identified partner path and its own measurements. |
| [Google-managed Claude endpoints](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed) | Google documents a distinct EU multi-region host and lists Sonnet 5.5 among its long-context models. This is an EU endpoint lead. A same-run trace with model revision, service tier, load and outcome counts remains missing. |
| [Artificial Analysis Sonnet 5.5 provider measurements](https://artificialanalysis.ai/models/claude-sonnet-5-5/providers?effort=api-default) | The publisher aggregates speed and latency across workloads and runs over five days and pools errors. Its per-request end-to-end output speed has a different denominator from successful aggregate output across a drained burst. |
| [Requesty production provider latency](https://www.requesty.ai/data/provider-latency) | The gateway reports provider-level medians and p90. The published cohorts mix models and traffic shapes. They lack a pinned five-request trace with same-run p95 and outcomes. |
| [MiaAI's one-Spark Qwen3.8-27B recipe](https://github.com/MiaAI-Lab/Qwen3.8-27B-DGX-Spark-TensorFold#performance) and [Meazzo's vLLM measurements](https://github.com/EmanueleMeazzo/qwen3.8-27b-dgx-spark-vllm#5-long-context-measured) | MiaAI publishes a separate four-request decode table and a 131,111-token prefill measurement. Meazzo's cold probe uses 130,752 input tokens in a separate context sweep. Neither supplies the saved shape's same-run successful throughput, p95 and errors. |

The catalog still has no matched operating point for this comparison. For the
API arm, obtain the actual request and response model IDs, regional route and
tier, gateway and client versions, quota and retry behavior, and the raw
client event trace. The Spark arm still needs the exact loaded pack, build
and placement manifest alongside its trace. Both traces should identify
submission, first token, completion/error, token counts and the client wall-time
window. Derive the output rate, p95 and outcomes from that same window.

The offline reconciler now prepares intake for a primary pair. Synthetic
client events verify the drain and TTFT calculations. Google documents the EU
Sonnet 5.5 multi-region route. A matching measurement is still needed.
[Trace intake checklist](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)
[Next session prompt](START_NEXT_SESSION_2026-11-26_PHASE6_TRACES.txt)

## Verification

Python verification covered the full suite across passing groups. Unit,
calibration and integration reported 843 passes, 13 evidence skips and three
historical expected failures. All 133 property cases passed. The warm
recommendation timing test initially measured a 539 ms median in the combined
run and passed at the original 500 ms threshold in isolation. Total Python
passes were 977. The focused local/API, schema and continuity run passed 90
cases. All 34 frontend component tests passed, along with frontend and OpenAPI
type checks, strict mypy, scoped Ruff and catalog validation. The staged index
checksum matched its starting value, and the evidence archives were preserved.
