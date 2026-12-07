# Phase 6 request-trace reconciliation

Engine 0.1.11 introduced this trace protocol. The December 7 follow-up found
zero qualifying primary runs for either arm. The target hosted arm is Sonnet
5.5 on Google Cloud's EU multi-region endpoint.
[Current eligibility and operators](BENCHMARK_EVIDENCE_MATRIX.md#matched-spark-and-google-cloud-eu-trace-intake) · [Evaluation handoff](../progress.md#next-session-prompt)

The saved Spark planning case has 25 seats, eight retained sessions, five peak
requests and a 128,000-token context limit. For the measurement intake, the
existing Phase 6 comparison declares one pinned Spark INT4 candidate and one
versioned API endpoint, with 127,500 prompt tokens, a 500-token output budget,
128,000 occupied tokens and five cold-cache submissions within 10 ms. Retain
each arm's tokenizer, cache preparation and request protocol in its manifest.
[Saved Spark baseline](REMODELING_PHASE5_2026-11-26.md#saved-spark-comparison)
[Local matching](REMODELING_PHASE6_2026-11-26.md)
[API matching](REMODELING_PHASE6_API_2026-11-26.md)

## Evidence eligibility

The reviewed workspace archives and primary publisher results yielded no
eligible pair. The Spark depth and load observations lack the common workload
and drain boundary required for this comparison.

| Candidate | Relevant run facts |
|---|---|
| Meazzo, single Spark with Qwen3.8-27B NVFP4 | The pinned MTP3 depth result reports 130,752 prompt tokens and 300 output tokens at the 128K rung. The separate essay load ladder reports 1, 2, 4, 8 and 16 streams on a short prompt. [Depth JSON](https://github.com/EmanueleMeazzo/qwen3.8-27b-dgx-spark-vllm/blob/e69ad8eaf7a58b2a7989d628f933ecb17f428521/results/P6-mtp3-depth.json), [load ladder JSON](https://github.com/EmanueleMeazzo/qwen3.8-27b-dgx-spark-vllm/blob/e69ad8eaf7a58b2a7989d628f933ecb17f428521/results/P6-mtp3-ladder.json) |
| Cristian Tala, single Spark with a 128K context limit | The concurrent arm uses four requests. The roughly 46K-token prompt is measured separately. [Publisher benchmark](https://ctala.github.io/local-llm-agentic-workflows/benchmarks/) |
| Sonnet 5.5 on Google Cloud | Google lists `claude-sonnet-5-5` in `eu` and Anthropic documents `aiplatform.eu.rep.googleapis.com` for that route. These document endpoint availability. The client trace still needs the observed served ID, tier and route evidence for the measured run. [Google model card](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/sonnet-5-5), [Anthropic endpoint documentation](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed#global-multi-region-and-regional-endpoints) |
| Artificial Analysis and GBrain Sonnet 5.5 measurements | Artificial Analysis averages request speeds and latency across workloads and days. GBrain measures sequential end-to-end task units that can include multiple calls. Both use different timing boundaries and load shapes from the saved burst. [Artificial Analysis report](https://artificialanalysis.ai/models/claude-sonnet-5-5/providers?effort=api-default), [GBrain pilot](https://github.com/garrytan/gbrain-evals/blob/main/docs/benchmarks/2026-10-08-evidence-architecture-pilot.md) |

Swiss Safe's 214 output tokens/s uses active generation intervals on two RTX
PRO 6000 GPUs with RAM-backed Engram and partial KV offload. Penkin's chart
estimates hourly rental cost for resident contexts. Their data support a
separate workstation serving case and a rental sensitivity. [Evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md#swiss-safe-and-penkin-evidence-2026-11-26)

## Next evidence intake

| Bundle | Required run facts |
|---|---|
| Spark | One device and an exact INT4 pack, with upstream model revision, pack revision and shard digest or manifest. Record the runtime build, launch settings, cache/KV dtype and placement, speculation, and any retained-state or workspace placement relevant to the comparison. |
| Commercial API | Actual request and response model IDs, endpoint identifier and served revision. Record the region and route, service tier, gateway and client/API versions, quota, streaming, fallback and retry settings. The preferred lead is Google Cloud's EU multi-region Sonnet 5.5 endpoint. |
| Both arms | Declare the saved five-request cold burst within 10 ms, with 127,500 prompt tokens, 500 output tokens budgeted and 128,000 occupied tokens. Include the prompt or reproducible prompt identifier, tokenizer and harness version, cache preparation, and warmup and drain boundaries. Provide submissions, first tokens and terminal outcomes on the client clock, actual token counts and original harness attempt totals. |

Preserve the original exports and convert one eligible run per arm into the
JSONL format below. Reconcile each run separately and check the summaries
against the manifests and harness totals before catalog admission. Record the
common task success rubric and the final outcome for each logical task.
For cost per successful task, collect all attempt charges or measured local
cost inputs under a documented cost boundary. Divide by the number of
successful logical tasks, counting each task once after any retries. If no
task succeeds, report total cost and the success count. [Evidence backlog](UNFINISHED_TASKS.md#next-evidence-work)

## Offline JSONL format

Run the same command separately for each arm from the repository root with
the existing Python environment. It reads UTF-8 JSONL and writes one summary
as JSON to standard output.

```powershell
uv run --offline --no-sync python -m ai_tco_dss.services.request_trace path/to/run.jsonl
```

Use one file per measured run after warmup. Include every submitted attempt
through its final client-observed outcome. The events may appear in any line
order. Blank lines are ignored. Each object has a nonblank `run_id` and
`request_id`, a one-based integer `attempt`, an `event` and an integer
`timestamp_ns` from a single client monotonic clock. Use offsets from a common
run origin when needed. Numeric fields are integers up to 2⁶³ − 1.

| Event | Additional fields and rules |
|---|---|
| `submit` | One per attempt. Include positive `prompt_tokens`, `occupied_context_tokens` and `output_budget_tokens`. The prompt count must fit the declared occupied context for that request. |
| `first_token` | One for a completed attempt that produced output. Optional for a failed attempt that streamed a token before failing. Timestamp the first generated token within the attempt using the same token definition in both arms. Stream metadata and empty chunks have no token timestamp. |
| `terminal` | One per attempt. Use `status` of `completed`, `error` or `timeout` and a nonnegative `output_tokens` count within the request's budget. Record any observed partial output on a failure. A zero-token completion has no first-token event. |

Retries keep the original `request_id` and increment `attempt`; attempt 2 can
start at or after attempt 1's error or timeout. This format represents serial
retries for a logical request. The CLI returns exit 2 and emits no summary for
malformed events, duplicate event kinds within an attempt, missing terminal
events, mixed run IDs or an invalid timing window.

```jsonl
{"run_id":"synthetic-example","request_id":"r1","attempt":1,"event":"submit","timestamp_ns":0,"prompt_tokens":127500,"occupied_context_tokens":128000,"output_budget_tokens":500}
{"run_id":"synthetic-example","request_id":"r1","attempt":1,"event":"first_token","timestamp_ns":1000000000}
{"run_id":"synthetic-example","request_id":"r1","attempt":1,"event":"terminal","timestamp_ns":2000000000,"status":"completed","output_tokens":500}
```

## Calculation and intake

- `value` is `successful_output_tps`. Sum the output tokens of successful
  attempts and divide by elapsed time from the earliest measured submission to
  the latest terminal event. Failures, timeout waits and retry gaps contribute
  to elapsed time. Failed output contributes zero to successful tokens.
- `loaded_service` uses the existing contract. Each wire attempt counts once.
  Completions plus errors equal attempts, and timeouts are a subset of errors.
  Client TTFT begins at the submission of the same attempt and ends at the
  first token. Take the nearest-rank p95 (`ceil(0.95 × n)`, one-based) among
  completed attempts that produced a token. An empty cohort gives `null`.
  `ttft_sample_count` and `timeout_count` accompany the result. A fully failed
  drained run yields zero successful tokens and zero TPS. Median decode is
  unknown with these event boundaries.
- Reconcile each file with its original harness attempt totals to catch
  omissions of entire attempts. Keep the raw export and conversion mapping.
  Catalog eligibility also depends on the same-run manifests: compare the
  measured prompt, context, output budget, cache and arrival evidence, then
  verify the Spark artifact/digest/build and the API endpoint/revision/route,
  tier and gateway. The summary provides the `metric`, `value` and
  `loaded_service` fields for the existing matchers once provenance and
  conditions are verified.

## Synthetic verification

The tests use the five-request burst and its 127,500/128,000/500 token shape.
The API example explicitly includes a serial retry after one of the initial
five attempts fails. These are arithmetic checks with invented event times.

| Synthetic run | Duration | Successful tokens | Successful tok/s | Client p95 TTFT | Attempts / completions / errors |
|---|---:|---:|---:|---:|---:|
| Spark, including a late timeout | 20 s | 1,400 | 70 | 12 s (4 samples) | 5 / 4 / 1 |
| API, including a successful retry | 25 s | 1,900 | 76 | 12 s (5 samples) | 6 / 5 / 1 |

The primary pair and catalog admission remain open.

The full Python suite exited 0 with 1,003 passes, 13 evidence skips and three
historical expected failures, including 26 new trace cases. Scoped Ruff lint
and format, strict mypy and catalog validation passed. The documented example
ran with `uv` offline. The staged index SHA-256 and the combined content and
path digest for all 265 files under `docs/evidence` matched their starting
values.
