# U-07: complete-replica cost and retained-state boundary

**Current status:** the modeled enterprise fleet path uses these U-07 primitives.
Retained-state placement, failover and matched loaded-service support remain
empirical gates. [Enterprise fleet planning](UNFINISHED_TASKS.md#enterprise-fleet-planning)


This continues the November 12 planner without changing its resource bounds or
existing recommendations. The author requested narrow changes after push trouble;
no refactor, history rewrite, commit or push is part of this work.

Task scope: modify `domain/fleet.py`, `engines/fleet.py`, `tests/unit/test_fleet.py`,
this document and continuity documents (`progress.md`, `docs/UNFINISHED_TASKS.md`,
`docs/SESSION_HANDOFF_2026-11-17.md`). Existing evidence archives, logs and the old
handoff remain unchanged. No new external price/performance claim is needed.
New verification logs and their byte-preserved copies under
`docs/verification/fleet_cost_2026-11-17/` are also in scope.

## Deployment semantics

`FleetDeployment` describes caller-selected counts of identical **complete**
replicas: active replicas, spare replicas, GPUs per replica, and employee seats.
Each replica contains the entire serving path, including any model-parallel GPUs.
Spare GPUs are purchased/allocated resources; they add no normal serving capacity.
No readiness, automatic failover or loss-of-one-replica SLA follows from a spare.
Seats scale only explicitly seat-priced costs; they do not establish request load.

The counts are an accounting scenario, not a sizing result or admission decision.
There is no automatic conversion from `FleetSizingResult`: a lower bound with
unknown constraints cannot become a feasible deployment through costing.
Heterogeneous pools, disaggregated prefill/decode, time-varying fleets and rental
minimum terms are outside this fixed-count helper.

## Cost semantics

`cost_fleet` reports six caller-supplied cost buckets and an undiscounted 60-month
sum. Every bucket must be explicitly supplied as sourced USD `Money` or `None`;
zero means explicitly excluded/not applicable and `None` means unknown. Quotes,
assumptions and derivations retain their existing provenance tier/date/source.
The caller must use non-overlapping amounts and disclose the accounting boundary.

The fleet panel pre-fills the modeled active lower bound when the applied
scenario does not declare a count. The caller can edit that count before
calculating cost. The panel accepts priced line items in USD and records their
user-entered source and date as assumptions. If the complete replica price is
missing, the service shows the catalog street price multiplied by hardware
nodes across active and spare replicas as a partial estimate. A one-time or
60-month budget can be exceeded by known costs before all prices are available.

| Bucket | Multiplier | Accounting meaning |
|---|---|---|
| Complete-replica purchase | active + spare replicas | All hardware/model-parallel nodes and replica-local interconnect; never multiply this price by GPUs again |
| Shared setup | once | Fleet-wide network/gateway/storage setup, excluding replica-local items |
| Active-replica monthly | active replicas | Energy, per-replica rental or licenses under the declared operating assumptions |
| Spare-replica monthly | spare replicas | Explicit spare power/rental/licenses; no assumed cold/warm/hot discount |
| Shared monthly | once | Fleet-wide operations FTE, shared services and any explicitly estimated wait/rebuild losses or capital opportunity cost |
| Employee monthly | employee seats | Only actual per-seat fees; excludes fleet-wide personnel and hardware |

`one_time = (active + spare) * purchase + shared_setup`.
`monthly = active * active_monthly + spare * spare_monthly + shared_monthly
+ employees * employee_monthly`.
`cost_60m = one_time + 60 * monthly`.

An unknown amount with a positive multiplier makes that subtotal and the 60-month
total unknown; known components remain visible. A zero multiplier yields zero even
when its unit price is unknown. Shared buckets have multiplier one, including an
empty fleet: explicitly use zero if they do not apply. No hidden zero defaults.
No resale credit, amortization, tax/FX conversion, future price change or discount
rate is assumed. This is a declared-budget projection, not a complete TCO estimate
unless the caller establishes coverage. Never multiply an existing full `TcoResult`
by replicas: its personnel, shared charges and workload-dependent losses have
different accounting bases. The existing enterprise/self-managed paths are unchanged.

## Retained-state placement and evidence gate

The current retention bound counts slots independently of active requests. It does
not establish where those states fit together. An active session may share its
retained allocation; summing both demands may double-count, while treating them as
disjoint independent ceilings may over-admit. Preserve that relationship as unknown
until the workload/runtime defines it.

Before implementing placement or claiming evidence-backed fleet admission, obtain:

- Exact artifact/runtime, occupied context and KV dtype; usable memory and joint
  request/retention capacity on each complete replica, including fragmentation.
- Session-to-replica assignments or a documented placement policy; overlapping
  active/retained session identities, affinity and uneven session-size distribution.
- Which state is resident, persisted externally or rebuilt; migration/rebuild
  bytes, cost and latency; durability and recovery after losing a replica.
- Spare readiness, state replication and capacity during failure/rebalancing.
- Matched arrivals, output demand, cache behavior, retries/errors and per-request
  loaded latency/task-success traces for the declared service targets.

External conversation storage alone does not prove resident KV continuity. No
placement strategy, migration speed or SLA is selected here. The saved M5 reviews
and enterprise report establish none of these missing joint-placement facts for
the target workload. U-07 and core empirical U-02 through U-06 remain open.

## Acceptance and verification

Test first: independently check per-replica versus per-GPU/per-seat scaling,
active/spare cost separation, shared costs counted once, unknown versus explicit
zero amounts, zero-quantity terms, mandatory fields, sourced USD validation,
immutability/serialization and deterministic operation with I/O blocked (Req 38.2).
Then run scoped Ruff/format, strict mypy, continuity checks and the required full
Python suite. Reuse unchanged recommendation/frontend/browser verification.
