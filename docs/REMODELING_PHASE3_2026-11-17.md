# Phase 3: workload and deployment semantics

This record describes the phase 3 implementation boundary. The subsequent
enterprise fleet workflow uses the same schema 2 scenario for modeled replica
bounds and declared costs. [Fleet workflow](UNFINISHED_TASKS.md#enterprise-fleet-planning)

## Task scope and acceptance

This bounded phase implements workload/deployment contracts, legacy migration,
API/default handling, generated schemas/types and Expert controls/disclosures.
Modify domain/scenario.py, domain/inputs.py, domain/results.py, domain/__init__.py,
decision/candidates.py, decision/filters.py, engines/performance.py, engines/tco.py,
services/scenario_service.py, api/app.py, affected frontend components/tests,
focused Python tests, schemas and continuity/correction documents. Preserve earlier
staging, archives, unknowns and verification bytes in before.zip.

- P3-1: seats and peak requests are independent; retained sessions are explicitly
  fleet-wide, overlap with active requests is nullable and bounded by both counts.
- P3-2: occupied effective prompt, optional input/output quantiles, context capacity,
  cache, arrival rate/burst/trace and TTFT statistic are distinct. Unknown arrival
  information stays unknown. Descriptive quantiles do not generate an arrival trace
  or replace means. Scalar TTFT cannot satisfy a percentile target.
- P3-3: legacy unversioned scenarios migrate to schema 2 with an explicit legacy
  deployment choice and a migration note; re-import is idempotent. Existing numerical
  defaults/rank order remain. Cost model does not select deployment topology.
- P3-4: a shared server uses one selected deployment even on hardware historically
  labeled per-seat. Dedicated-per-employee and complete-replica-fleet intentions
  round-trip, but calculation explicitly rejects them pending later joint placement,
  workload allocation and cost integration. No fleet SLA is inferred.
- P3-5: Expert controls send and validate these facts; Normal mode resets them to
  Python defaults. Results disclose the completed scenario rather than unsent edits.

Write and observe failing regressions before implementation. Run focused backend,
full Python, scoped lint/format, strict mypy, schema/API drift, frontend checks and
affected browser flows. Preserve failed logs and original screenshot baselines;
review affected visual differences before any updates. Phases 4–7 remain separate.

## Delivered behavior

Engine/result version **0.1.6**, scenario schema **2**. API `/v1` routes remain;
the additive scenario schema is independently versioned. New Python defaults retain
`legacy-catalog` explicitly so old scenarios, catalog-driven ownership, ranking and
the 25-seat Spark diagnostic remain reproducible. An unversioned import gains the
schema version and a migration note without changing declared workload numbers;
subsequent imports do not append another note. Unsupported future versions and
malformed notes reject. `active_users` remains the employee-seat wire field;
`concurrent_agent_instances` remains the retained-session count, now labeled
Retained sessions (fleet-wide). No automatic per-employee expansion occurs.

`DeploymentIntent` is separate from `financials.cost_model` and catalog hardware
`deployment_mode`. Explicit shared-server mode uses the selected deployment's node
count for purchase/power/licenses and avoids historical per-seat capacity scaling.
Its candidate archetype says Shared Server. A workstation can be selected as shared
without changing its catalog item. Dedicated-per-employee and replica-fleet are
representable intentions; explicit active/spare replica counts apply only to the
fleet choice. The pure TCO entry point, candidate enumeration and service sizing
path reject unsupported calculations instead of falling back to a shared scenario.
This is an intentional phase boundary, not delivered dedicated/fleet feasibility.

Retained/active overlap defaults to unknown and is bounded by both counts when
known. It is retained through API/export and displayed, but does not yet reduce
legacy parked-state memory. Joint state placement/deduplication remains phase 5.
Optional token quantiles are descriptive, allow unknown individual quantiles and
validate the order of known values. Input quantiles mean effective occupied input
including scaffolding/tokenizer effects; output quantiles include generated thinking.
They do not replace workload means or invent output/arrival distributions.

`occupied_prompt_tokens` is an effective TTFT/performance-evidence anchor, bounded
by configured target context when supplied. Blank retains the legacy workload
`t_in_hat` TTFT anchor and existing explicit benchmark hint behavior. It does not
change monthly input/output demand, target-context KV reservation or the legacy
decode degradation/batching formulas. Supplied occupied prompts are used in
decode/prefill/aggregate benchmark queries and TTFT lookup/formula, preserving the
existing measured-first resolver and eviction rebuild term.

Arrival rate, paired burst requests/window and a trace reference default to unknown;
monthly volume is never converted into a trace. These descriptors are retained for
later matched-load work, not used to infer queueing/capacity. TTFT target statistic
can be unspecified, p50, p95 or p99. Existing scalar evidence/formulas cannot satisfy
percentile targets; their configured TTFT checks reject with **unknown** support,
including hybrid components. No measured failure is invented.

Expert controls edit all fields, including partial descriptive quantiles; Normal
mode resets them to Python defaults. Completed-result disclosures use the returned
scenario. Default and selected topology, unknown overlap/arrivals, and descriptive
quantiles are inspectable beside the existing workload disclosure. Invalid inputs
retain the previous valid results under the existing application flow.

## Evidence and deferred work

The author's selected priority was checked first; see
[the Qwen4 note](QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md). They clarified that they
saw official website benchmarks only and expect the small model's number/name on
release. Exact small-model identity, release artifact, revision, license and specs
remain unknown. No catalog/benchmark import or Max-to-small transfer occurred.

Phase 4 exact artifact/task evidence is next. Phases 5–7 retain joint placement,
workload allocation, loaded SLA/percentiles, declared-peak batching correction and
dedicated/fleet cost integration. `plan_fleet` and `cost_fleet` are unchanged opt-in
primitives. The 25-user Spark case remains 37.1% monthly modeled output load with
ten formula streams and five declared peak requests. No minimum precision,
quantization penalty or fixed users/machine policy was introduced. Strict calibration
remains zero comparable observations / 13 exclusions / MAPE n/a; no U task is closed.

## Verification

Final verification is in progress. Reuse Milestone A's proof for unchanged behavior;
new proof is isolated in `docs/verification/workload_phase3_2026-11-17/`.

Failing-first proof includes unsupported/missing contracts, browser controls,
occupied-prompt measured-prefill selection and malformed legacy notes. The initial
full Python run used old generators unable to construct cross-field-valid scenarios;
it was stopped after diagnosis and retained with its native exit status. Updated
generators exercise every contract, including factory defaults, without weakening
invalid-input tests; focused round trips: 86 passed. Focused performance/TCO/evidence
checks: 123 passed; final workload/migration cases: 17 passed.

All 58 prior visual baselines are byte-preserved with member hashes before updates.
The first no-update browser run found expected disclosure/screenshot differences
(44 screenshot cases; 38 passed). Reviewed representative desktop/mobile accounting,
ranking and Expert images: disclosure increases panel height; accounting values and
existing design tokens are preserved. Full update and final no-update proof are
recorded separately; an update run alone is not a final verification claim.
Original Stitch exports and earlier proof/manifests are unchanged. Failed logs and
browser artifacts are retained, including the wrapper's Unicode-print error after
the first browser exit had already been recorded.

The update run recorded 85 passes and one stale-selector timeout: the application
was rebuilt after renaming the retained-session label while that run still held
the old test module. The fresh-server no-update run passed 81 cases and exposed four old-label
baselines plus one native-select hover difference. Moving the pointer away before
ranking captures stabilizes that test interaction without weakening tolerances.
The affected 12 cases were refreshed and all 12 then passed without updates.
Final coverage is 74 other cases from the full run plus these 12 final cases.
All 58 pre-change baseline bytes verify against the new archive; 55 live baselines
changed. The original staged index also verified unchanged before staging this
increment (`preservation.json`). `controls-*-top.png` / `controls-*-bottom.png` show
the actual new Expert controls at 1280 and 390 in both themes. Reviewed desktop
and mobile fields, wrapping, contrast and scroll access; no horizontal overflow
was observed. New control styling reuses the existing Stitch-derived fields and
sidebar; canonical exports are preserved.

Existing development processes on 5173/8000 are preserved. The old backend must be
restarted before serving the new contract. Browser verification uses isolated 8011
servers and stops them afterward; no background research or scheduled work is added.
No inference, hardware rental, model-weight download, commit or push occurred.

## Verification record

- Full Python native exit 0: **906 passed / 13 evidence skips / 3 historical xfails**.
  `python-final.log` and `python-final-exit.json` are the authoritative full run.
  The superseded `python-full*` run was stopped after diagnosed generator failures;
  it is preserved with native termination status, not reported as a passing run.
- New unit/API semantics: 17 passed; expanded workload/performance/TCO/evidence
  checks: 123 passed before adding the final three malformed-import regressions.
  Synthetic measured-prefill regression proves the occupied anchor still selects
  applicable measured values ahead of formulas. No real observation is imported.
- Contract JSON round trips: 86 passed in a focused run. Generators now respect
  overlap, ordered partial quantiles, paired burst windows, topology-specific counts
  and occupied-context bounds, including Pydantic default factories. Rejection
  regressions retain invalid inputs; no production validator or assertion was weakened.
- Scoped Ruff/format, strict mypy, catalog validation and API type drift pass.
  Frontend types/lint/build and **34 component tests** pass (`checks-final*`).
- **All 86 browser cases covered**: 74 unaffected cases from `browser-final*` plus
  **12 final no-update passes** in `visual-correction-verified*`. The latter covers
  all eight ranking reference states and the four Expert tablet/mobile references.
  `browser-final*` has 81 passes / five superseded baseline mismatches; it is not a
  standalone green full-suite claim. The final affected run has native exit 0 and
  no snapshot updates. The intervening `visual-correction-update*` run also passes.
  All six new semantics/pilot/intent/control-visual cases pass in the full run.
- Final continuity/contracts/layout checks pass after handoff updates; see
  `continuity-final*`. Source/schema/proof hashes and preservation checks are in
  `manifest.json`; all historical archives and failed artifacts remain intact.
- Strict empirical calibration remains **zero comparable observations / 13 exclusions /
  MAPE n/a**. No U task is closed. Joint memory, exact artifact task quality, loaded
  service, fixed users-per-machine and dedicated/fleet admission remain unsupported.

The prior Milestone A and fleet proofs are reused for unchanged boundaries. There
is no new single combined verifier or launcher claim. No launcher source changed;
prior launcher proof remains applicable.

The source/docs staged whitespace check passes. Whole-index checks flag CRLF in
byte-preserved `-text` proof files and original trailing spaces in raw failed logs;
both check logs are retained. These evidence bytes were not reformatted to make a
generic whitespace check green (`final-review.json`).
