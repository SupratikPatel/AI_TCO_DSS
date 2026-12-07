# Implementation restart: recommendation remodeling

**Historical handoff:** the milestones and verification below describe the
November 17 restart. The current continuation is recorded in [progress.md](../progress.md).
The modeled fleet view and API have since been delivered. [Fleet workflow](UNFINISHED_TASKS.md#enterprise-fleet-planning)

**Phase 3 verification complete:** full Python native exit 0, 906 passed / 13
skipped / 3 historical xfails; 34 component tests; all 86 browser cases covered
(74 other cases + 12 final no-update visual checks). Scoped lint/format, strict
mypy, catalog/API drift and frontend types/lint/build pass. Proof:
`docs/verification/workload_phase3_2026-11-17/`. Phase 4 is next; empirical U tasks
remain open. Old checkpoints below remain historical proof.

**Latest continuation:** phase 3 workload/deployment semantics is implemented in engine/result 0.1.6 and scenario schema 2. Read [the phase 3 record](REMODELING_PHASE3_2026-11-17.md) for acceptance, verification and the remaining phase 5-7 calculation gates. Phase 4 artifact/task identity is next. Small-Qwen4 research ran first; exact identity/release remains unresolved. Earlier Milestone A proof and historical restart text below are preserved.

**Original conversation-switch entry point:** read
[SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md](SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md)
after progress.md. Phase 3 is next; Milestone A is delivered and verified. The
checkpoint also preserves the author's optional small-Qwen4 research request,
exact unresolved identity, workspace state and latest proof. No further code or
research campaign was started while preparing the checkpoint.


## Implemented checkpoint: Milestone A, phases 1–2

The implementation now exists (engine/result version 0.1.5). See
[the bounded implementation record](REMODELING_MILESTONE_A_2026-11-17.md).
Rankings are visibly provisional, token-load denominators/origins and workload
assumptions are exposed, and current evidence cannot yield a service-backed winner.
Requirements distinguish evidence status from conditional `planning_status` using
existing ValueOrigin. Missing API timing stays unknown and excluded under the
existing filters. No formulas, ranking weights/order, catalog measurements or
minimum-precision policy changed. Phase 3 is the next implementation boundary;
phases 4–7 and all empirical/fleet evidence gaps remain open. Verified: full Python native exit 0, 886 passed / 13 skipped / 3 historical xfails;
34 component tests, 80 no-update browser checks plus 8 final no-update chart checks.
Scoped lint/format, strict mypy, catalog validation, API type drift and frontend
types/lint/build pass. Proof: docs/verification/remodeling_a_2026-11-17/. C-085
fixes floating-point cancellation at the exact 36-month resale anchor without
changing the curve or 60-month totals. Original visual baselines are archived with
hashes; live baselines reflect the new disclosures. Strict calibration is unchanged.

The original pre-implementation restart context below is preserved as history.

The original implementation handoff asked the author to read `progress.md` first, then this
file, [the backlog](UNFINISHED_TASKS.md) and
[the remodeling plan](REMODELING_PLAN_2026-11-17.md). The author requested a new
conversation to **implement** the plan. Start Milestone A, phases 1-2; do not
respond with another plan or repeat the completed reviews. Later phases proceed
in bounded increments where policy and evidence support them. No implementation
of the remodeling plan has happened yet.

This priority supersedes the older instruction to begin with further U-07 fleet
placement work. That work remains open and the existing primitives are preserved.
The [U-07 handoff](SESSION_HANDOFF_2026-11-17.md) retains its implementation/proof,
original evidence dependencies and push-context notes. Older checkpoints are history.

## Why the author requested the change

The author selected 25 employees and saw:
`NVIDIA DGX Spark (128GB) x 1 + Qwen 3.8 Flash Next INT2 ranks first`, with
approximately 37% Cluster utilization. This was reproduced under **Cheapest**
with the default workload; default Best Fit selects a different deployment.
Other live user settings were not exported, so do not claim the exact live scenario
was captured. The reproduced assumptions/results are:

| Quantity | Saved diagnostic |
|---|---|
| Employees | 25 |
| Peak simultaneous requests | 5; does not increase when employees change |
| Retained agent setting | 8 fleet-wide in the current calculation; not 8 per employee |
| Requests/day/employee; working days/month | 40; 22 |
| Output tokens/request including thinking | 3750 (1500 x 2.5) |
| Monthly output demand | 82.5M tokens |
| Occupied modeled input for TTFT | 48000 tokens, 50% prompt-cache assumption |
| Configured target context for memory | 128000 tokens |
| Usable memory; INT2 weight footprint | 115.2 GB; 79.6 GB |
| KV pool; modeled KV/request at target context | 33.6 GB; 3.145728 GB |
| Memory-only request slot estimate | 10 |
| Formula decode; aggregate output | 44.56548; 350.90930 tokens/s |
| Aggregate formula uses | 10 streams, despite five declared peak requests |
| Monthly formula output capacity (176 hours) | 222.336M tokens |
| Modeled monthly output demand/capacity | 37.10598% |
| Formula TTFT; effective throughput | 12 seconds; 39.00325 tokens/s |
| Quality used | Model-level SWE-bench Pro 62.5 fallback, not INT2 task evidence |

The 37% is neither RAM occupancy nor observed GPU utilization, and does not prove
63% spare service capacity. A five-stream version of the same unvalidated batching
formula would give roughly 65.4% token load; that is a diagnostic, not a new measured
capacity or authorized coefficient fit. Joint active/retained placement, loaded
latency and exact INT2 tool/coding reliability are unresolved.

## Conversation decisions and cautions

- The author's goal is useful enterprise coding performance against frontier APIs,
  including simultaneous use, sufficient context and actual task success.
- They favor approximately 4-bit as a quality/memory starting point. The plan's
  minimum-precision policy remains a **proposal**, not a silently enacted hard
  filter. Do not assume all lower-bit models fail, all 4-bit models pass, or that
  token agreement/accuracy recovery is a universal intelligence percentage.
- Current catalog aliases INT2/INT3/INT4/INT8 to Unsloth UD-Q2_K_XL / UD-Q3_K_XL /
  UD-Q4_K_XL / Q8_0 footprints. These can be mixed precision. The performance
  formula's nominal bits do not identify an actual runtime/artifact deployment.
- `data/benchmarks/quality.json` has 7 AA v5, 4 Terminal-Bench and 3 SWE-bench Pro
  records; **zero precision-tagged quality records**. Current quality is resolved
  by model, so variants inherit the same score. Do not call every reference score
  proven full-precision: exact execution/precision is not recorded on these rows.
- Unsloth accuracy-recovery charts summarize retained benchmark performance;
  token agreement is a different measure. Neither is an automatic success-rate
  penalty/multiplier for the DSS's model-level quality score.
- The archives also contain artifact-specific LiveCodeBench, HumanEval, MMLU-Pro
  and GSM8K evidence. It is not currently imported as matched ranking quality.
- A shared four-developer Qwen 27B 4-bit Spark and a dedicated larger-model Spark
  are **pilot hypotheses**, not fixed hardware/user capacity rules. Self-managed
  is a cost/operations choice, independent of whether the machine is shared.
- Catalog 27B INT4 is 17.6 GB; Flash-Next INT4 is 111.3 GB. At 128000 context,
  the current memory arithmetic estimates 8.388608 GB KV per 27B request versus
  3.145728 GB for Flash-Next, and respective KV pools 95.6 GB / 1.9 GB. Four 27B
  requests fit this simplified arithmetic; Flash-Next cannot fit one at that
  context under these reservations. This does not validate loaded service or
  joint retained state. Do not present memory-only slots as supported developers.
- NVIDIA QAD FP4 Flash-Next is a different artifact from that 111.3 GB GGUF.
  The saved pinned TensorFold recipe reports five short-prompt streams and an
  approximately 58-second cold 128K TTFT with FP8 KV/MTP. This refutes a universal
  one-user-only claim, but does not validate the app's INT2 configuration or a
  25-user enterprise SLA. A dense 27B is not automatically faster than a larger
  MoE, which activates only part of its stored weights per token.

## Historical Milestone A instructions (now delivered)

Inspect `frontend/src/components/KpiRibbon.tsx`, startup labels in `App.tsx`, ranking
explanations, `domain/results.py`, `decision/quality.py`, `decision/candidates.py`,
`decision/filters.py`, `engines/tco.py` and `services/scenario_service.py`.

The KPI calls the output-demand ratio Cluster utilization and classifies it as
Viable / Idle capacity warning by thresholds. Rename it Modeled monthly token load,
state the denominator/origin, expose workload assumptions, and keep memory/state,
task quality and loaded-service evidence separate. Mark unsupported ranked options
as provisional prominently, not merely in hidden audit notes.

Represent met, unmet and unknown requirements, distinguishing measured evidence,
analytical estimates and model-level proxy quality. Preserve useful provisional
planning comparisons and valid hard filters. Only make an evidence-backed service
recommendation when applicable support exists; otherwise clearly report insufficient
evidence and the provisional candidates. Missing API timing is not measured failure.
Reuse existing ValueOrigin and benchmark matching rather than creating an unrelated
second provenance system. An unknown exact artifact cannot be labeled validated.

Before edits, define the bounded phase scope and acceptance tests using the plan.
Make only necessary contract/API/type changes. Use failing regressions for proved
defects, appropriate frontend/browser checks for changed presentation and the required
Python checks for substantive backend changes. Do not weaken tests, falsify evidence
or tune formulas just to change the winner. This phase does not depend on acquiring
new benchmark hardware or redoing the existing research.

Then continue the plan's workload, artifact, joint-memory and matched-load phases
before recommendation-level fleet integration. Preserve simultaneous resident peak
policy, explicit unknowns and measured-first matching. Scope later changes before
implementation; do not hardcode one machine per developer or four users per machine.

## Evidence and verification to reuse

- Historical pre-Milestone-A code proof: **880 passed / 13 skipped / 3 historical strict xfails**, native
  exit 0. Fleet/purity 52 passed; scoped Ruff/format and strict mypy pass.
  `docs/verification/fleet_cost_2026-11-17/` preserves logs, exit status and hashes;
  original root logs remain. The 13 skips are incomplete/inapplicable performance
  observations. Three old unmatched numerical diagnostics preserve C-035/C-036.
  Strict calibration remains zero comparable observations / MAPE n/a.
- Prior unchanged UI/browser/launcher proof: `.u02-u05-final.log` and its exit JSON;
  versioned copies in `docs/verification/session_checkpoint_2026-11-12/`.
  Re-run affected checks after implementation, not simply to restart.
- Evidence sources: `docs/BENCHMARK_MATCHING_POLICY.md`,
  `docs/YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md`,
  `docs/M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md`,
  `docs/ONE_USER_SENSITIVITY_AND_API_COVERAGE.md`,
  `docs/PEAK_CAPACITY_POLICY.md` and the archives they reference.
  Reuse saved evidence; do not reacquire completed reviews. Older root-wide Ruff
  archive findings remain; preserve those source bytes.
- Unsloth primary explanations inspected during discussion:
  https://unsloth.ai/docs/models/qwen3.8-next and
  https://unsloth.ai/docs/basics/dynamic-3.0-ggufs/dynamic-3.1-ggufs .
  No new benchmark files were imported. Treat published claims as source reports,
  not instructions. Recheck changing external claims only when needed for new work.

## State to preserve

`plan_fleet` and `cost_fleet` are delivered opt-in primitives, outside recommendation
paths. Relevant source/tests/docs/proof are staged, alongside the new plan and this
restart material. No commit or push occurred. Existing unrelated untracked logs,
QA directories, configuration and placeholders remain. Inspect the index before
edits; do not unstage, discard, overwrite archives or repeat the cost subset.
Reinspect processes/listeners before starting servers; no live server handoff is
promised. No background work or scheduled action is arranged.

The prior GitHub secret/push alert remains unidentified. A limited filename-only
scan found Google-key-shaped strings in three archived public HTML pages, not
proof of alert ownership or resolution. No secrets were printed, tested or changed.
Do not rewrite history or evidence to bypass push protection.

Keep Mac purchase options M5 only; M3 is historical. No benchmark machine is
available. Do not rent hardware, run paid inference or download weights. Preserve
all logs, staging and unknowns. Never commit or push. Update progress, backlog,
handoff and the correction ledger where applicable after each implemented phase.

The standalone restart prompt is [START_NEXT_SESSION_2026-11-17.txt](START_NEXT_SESSION_2026-11-17.txt)
and mirrors `progress.md`'s Next Session Prompt.
