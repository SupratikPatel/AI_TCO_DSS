# U-07 continuation after the break

**Superseded restart priority:** this file preserves the delivered U-07 subset.
The latest code is engine/result 0.1.5 with verified Milestone A phases 1-2. Resume
from [the current conversation checkpoint](SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md)
and [the remodeling handoff](REMODELING_IMPLEMENTATION_HANDOFF_2026-11-17.md).
Phase 3 is next by default; optional small-Qwen4 research is saved separately.
U-07 costing is still outside recommendations, and joint placement/load evidence
remains open. Earlier statements below that no remodeling behavior is implemented
are historical, superseded by Milestone A; its original U-07 proof stays preserved.


Read `progress.md` first. The November 12 handoff and original evidence/reviews
remain historical records; do not repeat completed acquisition or reviews.

The subsequent [remodeling plan](REMODELING_PLAN_2026-11-17.md) records the author's
25-user/37%-utilization and quantization-quality concerns. It proposes presentation
and evidence-status corrections before workload/artifact/memory/loaded-capacity
changes, then fleet integration. No proposed quality policy or new behavior has
been implemented. Preserve this distinction when resuming.

## Delivered increment

The [cost/state scope](FLEET_COST_STATE_SCOPE_2026-11-17.md) defines complete-replica
deployment accounting and the retained-state evidence gate. `domain/fleet.py` adds
immutable `FleetDeployment`, `FleetCostInput`, `FleetCostComponent` and
`FleetCostResult`; `engines/fleet.py` adds pure opt-in `cost_fleet`.

Caller-selected active/spare counts are separate from employees and GPUs per
complete replica. The six non-overlapping cost buckets distinguish complete-replica
purchase, shared setup, active/spare monthly, shared monthly and employee monthly.
Inputs require sourced USD Money or explicit None. Unknown applicable costs yield
unknown subtotals/60-month total; zero-quantity items cost zero. Each result retains
unit-price provenance and quantities. All figures are caller-declared budgets,
not acquired prices or a complete TCO claim. No automatic sizing-to-deployment
conversion, resale, discounting or price default was added.

The existing `plan_fleet` function is unchanged. No recommendation, catalog,
coefficient, engine 0.1.4 decision, filter, API, schema export or UI path changed.
There was no demonstrated external data contradiction, so no new correction-ledger
entry is warranted. This is a separately scoped U-07 subset, not completion of U-07.

## Next boundary

Before placement implementation or fleet admission, obtain the exact joint
request/retention capacity, active/retained identity overlap, occupied context and
KV/runtime identity, session assignments/affinity, storage/rebuild behavior, spare
readiness/failure behavior and matched load/latency/task-success traces described
in the scope. Independent slot ceilings do not prove that retained and active
state fit together. A budget or cited source cannot establish placement or an SLA.

Continue supported independent work when any evidence dependency is unavailable;
do not guess a placement policy, import package thresholds, convert session trees
to resident request slots or force a fleet into recommendations. Adaptive routing,
shared M5 512 GB serving/catalog coverage, exact low-bit task validity and matched
EU API request-event evidence remain open. Mac options stay M5 only. No benchmark
machine is available; no paid inference, rental or weight download is authorized.
Strict calibration remains zero comparable observations / 13 exclusions / MAPE n/a.

## Verification

Tests first failed importing the absent cost contracts. After implementation and
correction of a temporary function-insertion mistake, fleet/purity checks passed:
**52 passed** (22 additional cost cases). Scoped Ruff/format (`src tests scripts`)
and strict mypy (47 source files) pass. Full Python: **880 passed, 13 skipped,
3 historical xfails**, native exit 0 in 249.09 seconds (pytest reports 247.83 s).
The suite emitted one dependency deprecation warning about Starlette/httpx.
Proof: `.fleet-cost-python-2026-11-17.log` and
`.fleet-cost-python-exit-2026-11-17.json`. Byte-preserved copies, completed-check
metadata and SHA-256 hashes are in
`docs/verification/fleet_cost_2026-11-17/`; original logs remain in place.
After final result-document updates, all 33 continuity checks and the scoped
whitespace check pass. Verification attributes preserve the proof bytes in Git.
Reuse `.u02-u05-final.log` / `.u02-u05-final-exit.json` for unchanged frontend,
browser, launcher and recommendation behavior. No new combined-verifier claim.
The known root-wide archive-lint limitation from November 12 is not repaired.

## Repository and push context

At resume, HEAD was `59ea874`; the accumulated November 12 checkpoint was already
committed before this session. There were no tracked changes or staged entries;
untracked old logs, QA directories and placeholder files were preserved. No Python
development server/listeners on 5173/8000 were observed; no server was started.

The user mentioned a prior secret/push problem and requested no unnecessary major
changes. A filename-only working-tree pattern scan found Google-key-shaped strings
in three archived public HTML captures: enterprise `google-gemini31.html`, enterprise
`google-locations.html`, and M5 `youtube-lead.html`. No values were printed, tested
or used. This limited scan does not establish the identity of the original GitHub
alert, key ownership, validity or resolution. No credentials/configuration or
byte-preserved evidence were changed; no history rewrite, commit or push occurred.
Stage only this session's relevant source/tests/docs/proof. Preserve all unknowns,
old staging if any appears, unrelated files and logs. Never commit or push.
