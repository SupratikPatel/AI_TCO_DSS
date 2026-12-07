# Thesis validation and remediation plan

Engine 0.1.12 completes the software work in Steps 1–5. All 21 cases in the December 6 archive reproduced on replay. Compared with December 5, admitted candidates, raw ranked values and both rankings matched. The reference case admitted 26 provisional candidates, and the seat sweep retained the 188-to-189 cutoff. All 21 cases had zero evidence-backed recommendations. Step 6 requires matched serving measurements and reconciled usage before evaluating predictive performance and organizational savings. [Thesis manuscript](../thesis/manuscript.md) · [December 6 sensitivity archive](evidence/thesis_sensitivity_2026-12-06.json.gz) · [Calibration report](../reports/calibration.csv)

| Research question | What the artifact demonstrates today | Work needed to support the thesis claim |
|---|---|---|
| RQ1. How can the DSS compare deployment alternatives? | Corrected workstation capacity, hybrid resale and hosted prompt-tier rates feed admission and ranking. | Measure a matched local and hosted operating point with usage and cost evidence. |
| RQ2. How do assumptions affect admission and ranking? | The December 6 replay verified the 21-case study and preserved both dated archives. | Quantify prediction error where independent reference measurements are available. |
| RQ3. Can an analyst reconstruct a recommendation? | A saved evaluation retains its effective settings and reproduces its results and audit after the live settings change. | Document the operating point, source data and billing assumptions for each empirical comparison. |

Steps 1–5 below record the implementation and acceptance criteria applied to 0.1.12. [Current verification](#december-6-software-results) · [Remaining evidence work](#6-close-the-empirical-evidence-gaps)

## 1. Establish the baseline and fix workstation capacity

1. Read [progress](../progress.md), [project rules](../CLAUDE.md) and the [peak capacity policy](PEAK_CAPACITY_POLICY.md). Record the baseline and relevant test commands for the current working tree. Rerun Python verification with a fresh `--basetemp` path to avoid the Windows permission error during default temporary-directory cleanup. Measure the warm recommendation test separately, with the full suite and browser idle, so timing can be compared under repeatable conditions.
2. Add a failing regression for 25 per-seat workstations with one declared team-wide peak request. In the reviewed Mac Studio M5 Max 128 GB case, one stream ran at an estimated 100.23 tok/s per machine and the engine reported 2,505.79 tok/s across the fleet. Include a demand boundary where the current multiplication admits a workload the corrected output limit cannot cover.
3. Keep the existing conservative per-service memory admission check and the per-seat equipment costs. For output capacity, bound the sum of active streams by the declared team-wide peak. State the assumed placement of those streams across machines and apply the batching model at the per-machine load. Where placement is absent, document the capacity estimate as a planning bound. A measured rate can be used at a matching per-machine operating point. Multiplying a full-load measurement across the fleet requires a workload that can drive those machines at that load. [TCO engine](../src/ai_tco_dss/engines/tco.py) · [Peak filter](../src/ai_tco_dss/decision/filters.py)
4. Verify one machine, peak below seat count, peak above seat count and a shared-server case. Check that the normal recommendation and independent TCO paths use the same capacity inputs and traces.

**Acceptance.** Eligibility follows the corrected monthly output limit. The result explains the stream allocation and preserves the per-seat purchase quantity. Any changed sensitivity admission is recorded with its triggering check.

The implementation reproduced the admission boundary in the 25-seat case and restored the expected rate of 100.23 tok/s. All 21 archived scenarios retained their admitted candidates and SAW/TOPSIS rankings. Some already-rejected candidates gained a monthly capacity failure. Fleet option display order changed in the 189-seat, 2,000-seat and $100,000 TCO-cap cases as the option sort uses the number of blockers. The fleet option IDs and statuses matched the archive. [Corrected policy and regression case](PEAK_CAPACITY_POLICY.md#legacy-workstation-monthly-output-correction)

## 2. Reconcile hybrid cost across the decision and timeline

1. Add a regression for the DGX Spark with Qwen3.8 Flash Next INT2 and the same Claude Sonnet API on both paths. With resale enabled, the reviewed candidate returned $321,945.83 and the corresponding month-60 timeline returned $320,652.55. The documentation already records the gross-versus-net split under C-041. [Baseline engine](../src/ai_tco_dss/engines/baselines.py) · [Corrections ledger](../specs/07_DATA_CORRECTIONS.md)
2. Establish one net-cost calculation for a hybrid under the same local anchor, API endpoint, workload, split and resale setting. Use it in candidate evaluation, TCO budget filtering, ranking, timeline and audit. Preserve the accounting distinction between recurring cost and resale credit. Update the formula trace so its components reproduce the displayed total.
3. Check resale enabled and disabled, the 100% local boundary, and a budget between the previously divergent totals. Include the corrected rule and its rationale in the ledger.

**Acceptance.** Matching deployments return the same unrounded month-60 value across the service paths, with the budget check and export reflecting that value.

## 3. Capture the effective engine settings

1. Reproduce the settings drift with a test that changes only Claude tokenizer inflation from 1.30 to 1.50. The December 6 review found that monthly EU API cost changed from $5,427.83 to $6,185.95 while the scenario, catalog fingerprint and engine version matched. [Settings](../src/ai_tco_dss/settings.py) · [Scenario result](../src/ai_tco_dss/domain/recommendation.py) · [Audit](../src/ai_tco_dss/services/audit_export.py)
2. Resolve and carry one effective parameter snapshot through evaluation, calculation and audit. Include the snapshot in new JSON results and the sensitivity archive. A digest can identify it, and the values themselves support replay. Define how the audit signals missing settings on older saved results. Continue accepting schema-2 scenario inputs.
3. Update affected output contracts and generated types. Verify that auditing a saved result after an environment change still reproduces its cost and substitutions. Cover backward compatibility and catalog mismatch behavior.

**Acceptance.** A new saved result contains the settings needed to reproduce its calculation. An older result with unknown effective settings is acknowledged as such in any reconstruction.

## 4. Enforce API price applicability

1. Verify dated rates for each model and endpoint. The original implementation used short-prompt rates at 300,000 average input tokens. The catalog now records the applicable input, cached-input and output bands above and below each threshold. [GPT rates](../data/catalog/models/gpt-6-1.json) · [Gemini rates](../data/catalog/models/gemini-3-1-pro.json) · [API cost calculation](../src/ai_tco_dss/engines/baselines.py)
2. Represent confirmed price bands, token categories and endpoint applicability explicitly, with provenance. Evaluate the provider-defined billable prompt length. For sensitivity cases that only supply an average prompt length, label the resulting tier choice as an estimate and disclose how a mixed workload would affect it.
3. Propagate unsupported pricing as unknown through API and hybrid costs, mandatory budget checks, comparisons and exports. Preserve dated source and applicability in the audit. Exercise the boundary just below, at and above each verified threshold, an absent rate, and the modeled default case. Check both direct API and hybrid paths.

**Acceptance.** A 300,000-token input uses supported price evidence for the selected endpoint or reports unknown cost with a reason. Missing prices never improve budget eligibility or appear as zero cost.

## 5. Verify the software and refresh thesis results

1. Run targeted regressions after each fix and full software checks at the end. Use a fresh pytest `--basetemp` path to avoid the Windows cleanup error observed during the initial review. Capture the number of passes, skips and expected failures. [Verification history](../progress.md)
2. Reproduce the timing miss in a quiet environment. If it persists, profile candidate enumeration, evidence matching and repeated evaluations to identify the actual bottleneck. Retain the 500 ms target and verify that an optimization preserves results, invalidates any cached dependencies correctly and passes the concurrent scenario tests. [Timing and concurrency checks](../tests/integration/test_concurrency_performance.py)
3. Generate a new dated sensitivity archive with [the runner](../scripts/thesis_sensitivity.py). Compare all 21 cases to the December 5 archive. Record changed admissible sets, exclusion reasons, top SAW and TOPSIS ranks, costs, evidence status and the cause of each material change. Recheck the manuscript’s workstation, fleet and seat-cutoff examples. Update figures and claims from the new archive and identify the engine and catalog snapshot used.

**Acceptance.** Each code fix has a regression, the verification record states the observed results, and every updated thesis figure is traceable to a preserved run.

### December 6 software results

The corrected hybrid example returns $320,652.55 across the candidate and month-60 timeline. It passes a $321,000 TCO budget when the other configured requirements are satisfied. New results capture effective engine parameters. Changing the running server's tokenizer assumption preserves the saved API audit, and a legacy result missing settings reports the gap when API reconstruction is requested.

Scenario input schema 2 remains supported. The generated result contract includes `engine_parameters`. Candidate and timeline costs can carry `null` when rates are unavailable, and `BaselineResult.pricing_issue` explains an unavailable baseline price. [Scenario result schema](../schemas/ScenarioResult.json) · [TCO projection schema](../schemas/TcoProjection.json)

At a modeled mean of 300,000 billable input tokens, standard GPT-6.1 Sol uses USD 4 / 0.20 / 15 and Gemini 3.1 Pro Preview uses USD 4 / 0.40 / 18 per million input, cached-input and output tokens. Unknown applicable rates prevent cost admission. The engine models token charges under the existing workload assumptions. Invoice reconciliation also needs the actual prompt distribution and any storage, write and service charges. [OpenAI model pricing](https://developers.openai.com/api/docs/models/gpt-6.1-sol) · [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-pro-preview)

The December 6 archive includes settings, catalog fingerprint, raw criteria and origins for all 21 cases. The ranked criteria, SAW ranks and TOPSIS ranks matched the December 5 results across all 21. Rejection reasons now expose workstation capacity limits and unavailable EU endpoint pricing. Strict calibration screened 12 decode observations and one prefill observation. None qualified for error estimation. [December 6 archive](evidence/thesis_sensitivity_2026-12-06.json.gz) · [December 5 archive](evidence/thesis_sensitivity_2026-12-05.json.gz)

Final verification recorded 1,064 Python passes, 13 skips and three historical expected failures. All 105 Chromium cases, 34 component tests and three launcher tests passed. The isolated warm recommendation median was 276 ms against the 500 ms target, and a concurrent run recorded 507 ms. Source, script and test Ruff checks passed. Repository-wide Ruff reports findings in three archived derivation scripts. [Progress record](../progress.md#current-status)

## 6. Close the empirical evidence gaps

The December 6 evidence screen left three inputs pending. The matched Spark and hosted API run bundles are missing, independent decode and prefill calibration has zero eligible observations, and the company case awaits a same-period workload export and provider invoices. Use the existing backlog and intake procedure to log new evidence, eligibility decisions and missing fields. [Evidence backlog](UNFINISHED_TASKS.md#core-unfinished-work-in-execution-order) · [Trace intake protocol](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

1. Start with one paired Spark and hosted API run on a common task mix and a documented load protocol. Pin local checkpoint, quantization and runtime. Record the endpoint revision, route and tier. Capture actual prompt and output lengths, cache state, arrivals, concurrent load, first-token timestamps, outcomes, retries and billed usage. Reconcile the client events with the existing trace tool. Compare successful output throughput, client p95 TTFT, task success and observed cost per successful task, with sample and failure counts. [Trace intake protocol](REMODELING_PHASE6_TRACES_2026-11-26.md)
2. Use eligible independent observations for decode and prefill calibration. Record exclusions and report coverage and errors by metric and operating point. Use separate fitting and evaluation samples if parameters are tuned. Keep offload, artifact-specific quality and failover claims conditional on evidence for those cases.
3. Extend the company case when matching invoices and the company-wide LiteLLM export arrive. Reconcile the same period and billing scope, distinguish avoidable spend from observed total spend, and record which inputs were measured or assumed. Obtain publication permission before including private figures in the thesis. [Company data intake](UNFINISHED_TASKS.md#company-data-intake)

**Acceptance.** A scoped empirical comparison is reproducible from eligible traces and reconciled usage. Predictive calibration and company claims each depend on their corresponding evidence. If access or data is unavailable, state the specific missing evidence in the manuscript and retain the modeled findings as conditional results.

### December 7 evidence intake

The local evidence archives, ignored reports and supplied files contained zero eligible Spark or hosted API runs. The benchmark JSONL files already in the archives were collected under other protocols. A local `trace.jsonl` was produced by the reconciler's synthetic CLI test. No primary run was converted or reconciled. The required bundle for each arm is a same-run manifest and a drained client event trace of five cold submissions within 10 ms, with 127,500 prompt tokens and a 500-token output budget. Each needs actual token counts, attempt totals, retries and final outcomes. Task-level success also needs a recorded success rule and per-task outcomes. Observed cost per successful task needs reconciled charges and usage across all attempts. [Trace intake protocol](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

| Public lead reviewed on 2026-12-07 | Eligibility decision |
|---|---|
| Atakann's single-Spark Tessera report | Uses `kindlingai/Qwen3.8-Flash-Next-exlr8@9eac06b3`, the `bit300` manifest, Tessera 0.4.18 build `0dc5a2dd` and a DFlash2 drafter. The long-context measurements are separate from the four-request sweep on 200-token prompts with 150 output tokens. It lacks the matched INT4 burst and drained client events. Its speculative configuration and TTFT-derived prefill summary also exclude it from the current independent formula comparison. [Operator report](https://github.com/kindlingai/tessera/issues/1565) |
| MiaAI Lab's one-Spark vLLM runs | The prose load sweep reports engine counters at 1, 2, 4 and 8 streams on short prompts with 600 generated tokens. Long-context prefill runs are separate. Mixed precision and speculative decode require separate treatment for model calibration. [Publisher results](https://github.com/MiaAI-Lab/Qwen3.8-Flash-Next-Single-DGX-Spark) |
| Bhimani et al.'s GB10 serving campaign | Provides detailed provenance and per-window summaries for sustained closed-loop runs with synthetic prompts up to 8,192 tokens. The public prefill rate is fitted from client TTFT over several prompt lengths, and the published decode latency pools requests across prompt buckets. Request-level telemetry is absent from the public archive. The campaign supports a separate short-context serving study. [Paper](https://arxiv.org/abs/2611.20289) · [Benchmark data and protocol](https://github.com/kevinhbhimani/dgx-spark-llm-serving-benchmark#paper-data) |
| Requesty's Sonnet 5.5 Vertex AI EU page | Documents an EU route through Requesty and reports traffic aggregates. The published results do not identify a same-run served revision, tier, cache preparation, declared burst or drained attempt log. The direct Google Cloud EU route remains a lead for collecting the hosted arm. [Gateway methodology](https://www.requesty.ai/models/vertex/claude-sonnet-5-5-eu#performance) · [Google model card](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/sonnet-5-5) |

An offline rerun of `uv run --offline --no-sync ai-tco-calibrate --output <temporary-csv>` reproduced the checked-in report byte for byte. Decode coverage was 0 of 12 and prefill coverage was 0 of 1. Mean absolute percentage error was unavailable for both. The excluded catalog rows have incomplete or unsupported conditions such as precision, speculation, prompt shape and offload. Independent calibration also excludes any observation used to supply a formula input. Collect timings for the individual phases. Client TTFT can include queuing and transport, and successful output throughput spans prefill, generation and drain. [Calibration report](../reports/calibration.csv) · [Matching policy](BENCHMARK_MATCHING_POLICY.md)

The company material still supports the existing provisional output-volume sensitivity. The company-wide LiteLLM export, matching provider invoice lines and publication permission were absent. Verify usage and charges for the same cohort, period, accounts, currency and tax basis before computing observed total spend. Identify the commitments and variable charges that a migration would actually eliminate before estimating avoidable spend. [Company data intake](UNFINISHED_TASKS.md#company-data-intake)

### December 7 continuation

Step 6 remains open. The follow-up screened additional Spark and hosted leads,
reproduced the strict metric exclusions and recorded separate public low-bit
task and 512 GB M5 serving cases. The matched primary comparison requires the
two operator run bundles. Independent calibration requires compatible
measurements, and the company case requires same-period usage and invoices
and publication permission. The evidence matrix gives the missing fields,
owners and next actions, including retained state, failover and procurement.
[Evidence continuation](BENCHMARK_EVIDENCE_MATRIX.md#step-6-continuation-2026-12-07)

## Start the next session

Copy the [Next Session Prompt](../progress.md#next-session-prompt). Start with the two operators' raw client events, original attempt totals and same-run manifests. Use the evidence matrix to track independent calibration, company billing, retained state, failover and quotes as their inputs arrive. [Latest evidence and owners](BENCHMARK_EVIDENCE_MATRIX.md#step-6-continuation-2026-12-07)
