# Phase 5 single-device joint memory planning

Engine/result 0.1.9 adds an opt-in joint-memory check to the memory and cost
simulators and to recommendation admission. Scenario schema remains 2. Enable
it in Expert mode under **Deployment & workload semantics**, or supply
`sizing.joint_memory` in a scenario. The only cataloged device eligible for
this increment is one DGX Spark. The NVIDIA spec identifies its 128 GB as
one coherent CPU/GPU pool. Catalog field `shared_host_device_memory` records
that physical fact separately from the legacy sizing-rule selector. The legacy
0.90 usable-memory assumption gives 115.2 GB for this case and reserves 12.8 GB
for the system. [NVIDIA specifications](https://www.nvidia.com/en-us/products/workstations/dgx-spark/#specifications)

## Inputs and admission

- Declare the overlapping retained and peak-active session count, occupied
  tokens per active request, and resident KV tokens per parked session. Occupied
  active tokens include any generated tokens the caller wants to reserve. Both
  declarations fit within the configured context. If an occupied prompt is
  explicitly supplied, the active allocation covers it.
- Count `retained - overlap` parked sessions. Each active or parked session gets
  its own KV allocation. At peak, an overlapping session has one active copy.
  A zero parked KV declaration means the parked state has no resident KV. It can
  be persisted elsewhere, with recovery requirements outside this check.
- Charge the configured repository workspace once per distinct session when
  workspace RAM is in the shared pool. With external placement, the shared pool
  charge is zero. Use the existing runtime-overhead input and declare any
  additional headroom separately from the modeled system reserve.
- Compare weights, runtime, active KV, parked KV, resident workspaces and extra
  headroom with the usable GB of the one pool. The result exposes each term, an
  independent weights-only fit, and the conditional joint fit. A modeled joint
  shortfall excludes the candidate before ranking. The usual configured-context
  and peak-slot filters still apply. Missing overlap and unsupported placements
  leave the joint check unknown with the usual provisional filters in effect.
  In View 1 the shared-pool chart plots the same components and budget used by
  the joint check. The configured-context figures remain available below it.

## Saved Spark comparison

The reproduced 25-seat Qwen3.8 Flash Next INT2 scenario has five active
requests, eight retained sessions and 128,000 configured context tokens. The
following sensitivity uses 128,000 occupied tokens per active and parked
session, 79.6 GB weights, 2 GB runtime overhead, 4 GB per resident workspace
and zero headroom beyond the existing 12.8 GB reserve. These are declared
modeling inputs. The workspace and overlap settings are representative cases.

| Overlap | Parked | Workspace | Required GB | Available GB | Joint planning check |
|---:|---:|---|---:|---:|---|
| 5 | 3 | External | 106.77 | 115.20 | Fits |
| 5 | 3 | Shared pool | 138.77 | 115.20 | Over budget by 23.57 GB |
| 0 | 8 | External | 122.49 | 115.20 | Over budget by 7.29 GB |

In the first case the candidate remains eligible under the modeled checks and
uses five formula streams at 65.4% modeled monthly token load. At four active
requests with overlap four, four separate active KV allocations and four parked
allocations are reserved. The tests also cover full overlap, shorter occupied
context, external parked KV, and missing overlap.

## Verification

Clean Python verification covered all 947 collected cases across unit, property,
calibration, integration and the isolated recommendation timing check. The
combined exit code was zero with 931 passes, 13 evidence skips, and 3 historical
expected failures. The contract ledger records all three additive fields.
The relocated source specs retain their pinned text.

All 87 browser cases are covered. The initial run passed 86 and captured a
native tooltip in one mobile ranking screenshot. The mobile reference passed
against its existing baseline in an isolated run. Five final browser checks
passed after changing the opt-in chart, including its shared-pool budget label.
All 34 frontend component tests, type checking, lint, OpenAPI drift and build
passed. Scoped Ruff, formatting, strict mypy and catalog validation passed.
The staged index matched its original SHA-256.
[Verification logs](verification/joint_memory_2026-11-26/)

## Remaining scope

Joint fits are conditional on the declared allocations. Exact runtime and pack
residency, tool success and service under load still need observations. The
check cannot use one device's headroom to satisfy another device's allocations.
Multi-node sharding, separate host/device placement, dedicated seats, shared
Macs and complete-replica fleets need explicit per-device or per-replica policies.
Swiss Safe's separate two-GPU case illustrates why slot capacity depends on
the combined context lengths and memory tiers. Its SSD-backed profile has
up to four slots and a reported 3.78M-token GPU KV pool, enough by token count
for three full 1,048,576-token contexts. Penkin's rental chart illustrates
the modeled cost of keeping contexts resident under different replica
layouts. [Evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md#swiss-safe-and-penkin-evidence-2026-11-26)

The Phase 6 loaded-service intake is ready for the saved Spark comparison.
Matching primary traces are still needed. [Trace intake checklist](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)
