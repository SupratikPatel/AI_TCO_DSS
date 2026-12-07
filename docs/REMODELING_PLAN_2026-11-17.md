# Recommendation remodeling plan

**Current evaluation handoff, 2026-12-06.** Engine 0.1.12 completes the thesis software corrections. Use the [current prompt](../progress.md#next-session-prompt) for empirical evaluation and the [validation plan](THESIS_VALIDATION_PLAN_2026-12-06.md#6-close-the-empirical-evidence-gaps) for evidence requirements.

**November 26 checkpoint.** The modeled fleet workflow is implemented.
Engine/result 0.1.11 matches declared local and commercial API operating points.
The paired primary traces, multi-device state placement and evaluated Pi
serving manifest still need evidence. [Fleet workflow](UNFINISHED_TASKS.md#enterprise-fleet-planning)
· [Phase 6 trace intake](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

**Phase 3 verification complete:** full Python native exit 0, 906 passed / 13
skipped / 3 historical xfails; 34 component tests; all 86 browser cases covered
(74 other cases + 12 final no-update visual checks). Scoped lint/format, strict
mypy, catalog/API drift and frontend types/lint/build pass. Proof:
`docs/verification/workload_phase3_2026-11-17/`. Phase 4 followed this checkpoint.

**Phase 4 checkpoint:** phases 1–3 were delivered. Phase 4 added exact
local artifact and task protocol matching in engine/result 0.1.7. The shipped
catalog lacks matching task observations. The
[phase 4 record](REMODELING_PHASE4_2026-11-17.md) tracks the Pi adapter as a lead
and preserves the research scope and verification.

**Historical handoff:** [the Milestone A checkpoint](SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md)
records the delivered phases, proof and original Phase 3 implementation boundary.
It also links to the [small-Qwen4 research branch](QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md).
Earlier instructions below to start phases 1-2 describe the original proposal;
those phases are complete. No new precision policy or model import is authorized.


**Implementation status, 2026-11-17:** Milestone A phases 1–2 are implemented in
engine/result version 0.1.5; verification is complete and recorded in
[the implementation record](REMODELING_MILESTONE_A_2026-11-17.md). Conditional
planning outcomes remain distinct from evidence status. All current rankings are
provisional; no production-quality/load evidence or precision policy was invented.
Phases 3–7 remain open. The original proposal and diagnostic values below are
preserved, including the unchanged ten-stream formula deferred to phase 6.

Proposed 2026-11-17 after inspecting the 25-employee / single DGX Spark /
Flash-Next INT2 result. This is a plan, not authorization to silently change
quality thresholds, serving assumptions or existing deployment policy. No
implementation changes accompany this document. Preserve the staged U-07 cost
increment, archives, historical results and logs; never commit or push.

**Original implementation restart:** the author subsequently requested a new conversation
to implement this plan. Follow
[the current handoff](REMODELING_IMPLEMENTATION_HANDOFF_2026-11-17.md), starting
Milestone A, phases 1-2. This authorizes scoped implementation and verification;
the proposed minimum-precision policy still must not be silently enacted. No
remodeling code was implemented during the handoff preparation.

## Objective and demonstrated problem

Recommend a complete serving configuration that can meet a declared workload,
task-quality requirement and response-time target within its accounting boundary.
Keep model capability, artifact quality, memory fit, loaded performance and cost
as separate facts. Parameter count, precision labels and monthly token volume do
not establish enterprise suitability.

The reproduced Cheapest result assumes 25 employees, five peak requests, eight
retained agents and 128000-token capacity. The historical 37.1% used ten modeled
resident slots and 222.3M monthly capacity tokens. C-091 caps this case at five
streams, yielding 126.1M monthly capacity tokens and 65.4% modeled token load
for the same 82.5M monthly output demand.
Its quality score is model-level SWE-bench Pro 62.5, not measured INT2 task success.
Joint retained/request placement and loaded SLA remain unknown. There is no
validated conclusion that the machine serves 25 developers at 37% physical load.

Do not replace that claim with an invented fixed rule of one Spark per person or
four developers per Spark. Both are deployment hypotheses to evaluate. Four-bit
is a useful proposed baseline, not a universal quality guarantee. Different GGUF,
NVFP4 and mixed-precision packs are distinct artifacts with different footprints.

## Milestone A: make current outputs interpretable

### 1. Repair labels and expose assumptions

Scope: `frontend/src/components/KpiRibbon.tsx`, the startup KPI labels in
`frontend/src/App.tsx`, ranking explanations and focused frontend/browser tests.
Extend result presentation metadata in Python/API only where existing fields
cannot supply an accurate explanation; regenerate affected types if needed.

- Rename Cluster utilization to Modeled monthly token load. State output-token
  demand / estimated output capacity, active hours and measured/formula origin.
- Remove viability/idle badges that imply verified hardware load or service health.
  A budget-use classification may remain explicitly identified as such.
- Show employee count, peak simultaneous requests, retained sessions, target context
  capacity, actual modeled prompt and cache assumption beside the result.
- Keep memory headroom, request slots and task-quality evidence separate from token
  load. A slot count must say memory estimate; it is not a proven serving limit.
- Label an unsupported rank-one result as a provisional modeled candidate and list
  missing quality/load evidence prominently. A warning hidden in audit is insufficient.

Acceptance: the saved 25-user case cannot be read as 37% RAM/GPU occupancy or 63%
verified spare service capacity. Display targets and estimates are distinguishable.
No recalibration or hardware-price changes are required for this phase.

### 2. Add explicit evidence status without guessing confidence

Scope: `domain/results.py`, candidate/quality/filter orchestration, service/API
serialization, ranking UI and regression tests. Reuse existing origins and matching
rules rather than adding a second competing evidence system.

Represent each requirement as met under matched evidence, unmet, or unknown.
Separately identify analytical estimates and model-level proxy scores. Do not turn
unknown into measured failure or into a pass. Avoid arbitrary confidence percentages.

Maintain a provisional planning comparison for exploratory formulas. Provide an
evidence-backed recommendation only when its declared quality/memory/service
requirements have applicable support. If none qualifies, say no evidence-backed
recommendation and show the provisional candidates and exact missing fields.
Rank within the appropriate result group; preserve known hard failures and existing
literal Cheapest behavior within eligible candidates. An API with missing timings
is unknown, not measured slow and not proof the local option is superior.

Acceptance: INT2 cannot inherit an unqualified production recommendation from a
model-level score. A measured winner is explicitly bounded to tested conditions.
The output distinguishes no known feasible option from insufficient evidence.

## Milestone B: compare deployments on a consistent basis

### 3. Model workload and deployment independently

Scope: `domain/scenario.py`, deployment contracts and input controls, API/default
handling and generated types; preserve old scenario imports through explicit migration.

- Separate employee seats, peak inference requests, retained sessions and their
  relationship to active requests. State whether agent counts are fleet-wide or
  per employee; do not multiply or divide them silently.
- Separate occupied prompt/output distributions from configured context limits.
  Retain explicit arrival/burst information where available, cache conditions and
  latency percentile/target. Monthly requests alone cannot specify an arrival trace.
- Represent dedicated workstation, shared server and complete-replica fleet as
  deployment choices, independently of enterprise/self-managed operating costs.
- Preserve the settled simultaneous resident peak rule. Do not derive a fixed peak
  percentage from employee count without an explicit, labeled assumption or trace.

Acceptance: 25 employees/five peak requests differs from 25 simultaneous requests;
one dedicated machine per employee differs from one shared machine. A four-person
pilot can explicitly request four concurrent coding tasks and its retained state.

### 4. Identify the actual quantized artifact and its task evidence

Scope: catalog/domain artifact and benchmark contracts, `decision/quality.py`,
candidate resolution and narrowly selected catalog entries; reuse existing runtime,
revision, quantization and provenance fields in `BenchmarkConditions` where suitable.

Create distinct profiles for model revision + quantization pack/revision, weight
footprint, KV format and supported serving runtime. Keep generic precision labels
for summaries. Do not equate GGUF INT4 to NVIDIA QAD FP4 or transfer their measurements.
Quality matching needs artifact/evaluation identity; performance also needs hardware,
runtime, occupied context, cache and load. Do not apply every performance metadata
requirement indiscriminately to quality records.

Preserve published model-level scores as reference evidence. Attach task benchmark,
version, harness, sample counts, repetitions and success/error measures to quantized
artifact observations. Keep Terminal-Bench, SWE-bench Pro, DeepSWE, HumanEval, etc.
distinct; an AA-scaled or alternate-benchmark score remains a labeled proxy.
Token agreement and relative accuracy recovery are not task-success multipliers.
Closed APIs are evaluated by endpoint/model and task results; do not require their
undisclosed internal weight precision.

Proposed policy to review: enterprise comparisons start with a 4-bit-or-higher local
candidate set, while lower-bit artifacts remain available for explicitly requested
experiments or supported task-specific exceptions. This never makes 4-bit quality
known automatically and is not implemented by this plan.

Acceptance: Flash-Next INT2 and INT4 no longer receive an implicitly identical
artifact-quality verdict. The 27B/Flash-Next comparison identifies the actual packs
and can leave either quality unknown. Do not fabricate quantization penalties.

### 5. Make memory accounting joint and topology-aware

Delivered for one shared Spark pool in engine/result 0.1.9 under explicit
placement and peak occupancy. A modeled shortfall can exclude an opt-in
candidate. Missing placement and other device topologies retain unknown joint
fit. [Phase 5 implementation](REMODELING_PHASE5_2026-11-26.md)

Scope: `engines/sizing.py`, hardware memory representation, sizing results, focused
memory/peak regressions and catalog corrections supported by existing evidence.

Represent Spark's physical shared memory explicitly without counting host/device
memory twice. Account for weight residency, runtime buffers, active KV, distinct
parked state, workspace placement, OS reservation and declared safety headroom.
Deduplicate active sessions that are also retained. Identify externally stored state
and rebuild requirements rather than treating persistence as resident KV continuity.
Do not assume all configured context is occupied or all users share the same cache.

Provide conditional per-replica memory estimates under a stated placement policy.
Unknown joint placement stays unknown. Keep weights-only fit, joint-memory fit and
loaded-service fit separate. Shared/spare replica state and failover need their own
explicit policy before capacity claims are made.

Acceptance: four occupied 128K requests reserve four relevant KV allocations plus
the other applicable resources exactly once. Unknown spare readiness or missing
runtime reservation cannot produce a verified feasibility claim.

### 6. Replace optimistic service admission with a matched capacity envelope

The bounded increments match single-node local and versioned commercial API
operating points and verify exact, missing and mismatched evidence against the
saved Spark workload shape. The next pass reconciles same-run primary traces
for both arms before catalog admission.
[Local record](REMODELING_PHASE6_2026-11-26.md)
[API continuation](REMODELING_PHASE6_API_2026-11-26.md)

Scope: performance/TCO capacity calculation, performance benchmark resolution,
capacity results, filters and their regression/property tests.

The standalone correction (C-091) limits formula batching to declared
simultaneous workload, resident slots and the configured batching cap. The
saved Spark case now uses five streams at 65.4% modeled monthly token load.
The earlier capacity outputs are retained as historical evidence.

For evidence-backed admission, select measured operating points by actual artifact,
runtime, prompt/output/context/cache conditions and offered load. Track successful
aggregate output, per-request generation speed, p50/p95/p99 TTFT/latency, errors and
memory separately. An observed achieved rate is not automatically the maximum rate.
Prefill and decode compete for resources; do not infer acceptable loaded latency
from a single-stream speed or infer p95 latency from monthly averages.

Keep uncalibrated formulas as conditional planning estimates. Add only bounded,
validated interpolation later; no guessed queueing/scaling coefficients or unsupported
extrapolation. Use matched provider/client request traces for API comparisons too.

Acceptance: empty and occupied 128K contexts are distinguishable; five-request
performance cannot borrow a ten-stream throughput assumption; unknown loaded SLA
stays unknown. Report task throughput and cost per successful task only when the
task denominator, retries and measurement boundary support it.

### 7. Integrate complete-replica fleet planning

The first increment exposes sizing and cost through the React view and
`POST /api/v1/fleet`. The 2,000-seat, 500-peak-request case derives seven active
four-GPU replicas at zero spares from an 83-slot memory estimate. `plan_fleet`
and `cost_fleet` keep model-parallel GPUs, active replicas, spares, employee
seats and retained sessions distinct. Evidence-backed ranking still requires
joint state placement, matched operating capacity and cost coverage.
[Delivered workflow](UNFINISHED_TASKS.md#enterprise-fleet-planning)

Compare candidate hypotheses: a dedicated larger-model setup; a shared 27B four-person
pilot; a larger shared model; and a larger enterprise fleet. Never hardcode a hardware
purchase category or a fixed employees-per-machine ratio. Adaptive task/load routing
comes later, after per-path quality, capacity, cache/retry overhead and policy exist.
Static Hybrid Split remains explicitly static in the meantime.

Acceptance: replicas inferred from independent lower bounds are never automatically
admitted as an SLA-feasible fleet. Missing staff, spare or usage prices remain unknown.

## Evidence and implementation sequence

Reuse the saved archives and review only gaps against each proposed artifact/profile.
The first comparison set is Qwen 27B 4-bit and Flash-Next 4-bit on one Spark, at
matched occupied context, four/five concurrent tasks, cache state and task harness.
Evaluate them against the chosen frontier API on the same coding tasks and success
criteria; a published model-level score alone does not establish equivalence.
Retain useful external measurements as qualified evidence when exact matching fails.
No hardware is available: obtain primary run bundles where possible and specify the
controlled test still needed. No rentals, paid inference or weight downloads.

Implement phases 1-2 first, then workload/artifact/memory/service changes in small
reviewable increments, then fleet integration. Keep costs, filtering and assumptions
auditable throughout; regenerate schema/types only when contracts actually change.
Use failing regressions for demonstrated defects, focused tests for each increment,
required full Python verification for substantive backend changes and relevant browser
checks for changed presentation. Reuse passed unrelated checks; do not alter historical
xfails/exclusions just to obtain green calibration. Version behavior/schema changes
and preserve old scenario results and the latest 880-pass proof.

The initial deliverable succeeds when the 25-user Spark case clearly communicates
its evidence limits. The later deliverable succeeds when different model/quantization/
deployment choices are compared under the same explicit workload and quality/service
targets, with unsupported conclusions remaining unknown.
