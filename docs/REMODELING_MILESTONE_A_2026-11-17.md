# Milestone A implementation boundary

**Conversation-switch pointer:** this is the verified implementation record.
Resume through [the latest checkpoint](SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md);
do not redo Milestone A or its passed checks. The optional Qwen4 research request
is a separate identity/evidence task, not an additional result of this milestone.
Documentation-only checkpoint edits are preserved separately from the original
verification manifest; the original proof is not rewritten.


Task scope: phase 1–2 only. Modify result contracts, candidate workload metadata,
filter evidence reporting, recommendation orchestration, generated schemas/types,
KPI/ranking/accounting presentation, the TCO chart threshold label and their
focused tests. Update continuity and C-084. Refresh affected live visual baselines
after preserving the originals; extend the peak-capacity API oracle with the new
explicit `unmet` status.
Verification exposed C-085: include the narrow existing 36-month resale anchor
roundoff correction and its regression in `engines/tco.py` / `tests/unit/test_tco.py`.
Preserve numerical formulas, ranking order, hard-filter admission, precision choices,
catalog/evidence bytes, fleet primitives, staged work and historical proof.

Acceptance regressions:

- A1: the saved 25-seat Cheapest Spark INT2 comparison retains its 37.1% ratio,
  disclosed as monthly output demand / estimated capacity, with formula origin,
  active hours, formula streams versus declared peak and workload assumptions.
- A2: no viability badge or physical-utilization claim. Memory-only slots, joint
  state, loaded service and quantized task quality are distinct.
- A3: model-level quality remains a planning proxy; no current candidate earns
  an evidence-backed service recommendation. Exact artifact, joint-memory and
  matched loaded-service evidence cannot be inferred from current contracts.
- A4: configured checks report met/unmet/unknown with existing ValueOrigin where
  available. Missing API timing is unknown; known hard failures still exclude.
  Preserve provisional ranking and distinguish insufficient evidence from all
  candidates having a known filter failure.

Verification: observe failing Python/component regressions first; run focused
checks, full Python, scoped lint/format and strict mypy, generated contract drift,
frontend type/lint/unit/build and affected real-browser checks. Preserve logs under
docs/verification/remodeling_a_2026-11-17/. No research, measurements or precision
policy are introduced. Later phases 3–7 remain open.

## Delivered behavior

- `Recommendation.ranked` remains the existing provisional planning comparison.
  `evidence_backed_ranked` is empty: current contracts cannot establish the exact
  artifact/endpoint task evaluation, joint active/retained state or loaded SLA.
  No current candidate can be promoted merely because individual metrics have
  measured origins. Admission for future complete evidence is deferred to phases
  4–6, rather than inventing an artifact/load match from the current fields.
- `RequirementEvidence.status` reports support separately from `planning_status`.
  Analytical checks and model-level quality proxies stay unknown as evidence even
  when their planning check is met. Existing `ValueOrigin` and source IDs are reused.
  Missing metrics remain unknown filter exclusions; numeric/model hard failures
  retain their existing exclusions. An empty ranking distinguishes insufficient
  evidence from every candidate having a known configured failure.
- Candidate workload and TCO demand/stream metadata expose existing Python values.
  No frontend capacity arithmetic or coefficient fit was added. Hybrid token-load
  disclosure uses its local component's routed demand and capacity.
- Engine/result version 0.1.5 and regenerated JSON/OpenAPI types make the additive
  fields reviewable. Saved result imports have defaults for the new metadata.
  There is no precision gate, artifact score penalty, fixed users/machine rule,
  price correction or fleet recommendation integration.
- Identical immutable evidence records are shared only within each filter call,
  and the internal eligibility-only pass skips discarded presentation metadata.
  This addresses the reproduced timing regression without global mutable state,
  changing formulas or weakening the existing 500 ms gate.

## Visual review

Compared the new Chromium captures with the exported Stitch ranking reference
`design/stitch/8630bdf57aa340e0acb5765e9065c589.png` and the existing Task 11 review.
The rail, header, five-card grid, ranking card, horizontal table regions and theme
tokens are retained. Intentional differences: taller KPI cards disclose the token
denominator/origin; visible workload/evidence notices replace misleading success
claims. Complete evidence checks are expandable beside the selected candidate;
the three missing service requirements remain visible in the top card.

Reviewed desktop light and mobile dark captures; all eight light/dark captures at
1280/1440/768/390 px and affected keyboard/contrast/overflow checks pass in Chromium.
The original 58 screenshot baselines are preserved byte-for-byte with member hashes
in `visual-baselines-before.zip` / `.json` in the proof directory. The changed live
baselines are refreshed for the intentional disclosures, with the original canonical
Stitch exports retained. These captures are software proof, not evidence for numerical
engine accuracy.

The pre-existing development session on 5173/8000 was preserved. Browser checks use
an isolated production server on 8011 and stop it afterward. The old backend process
must be restarted before it serves the new contract; no live deployment is claimed.

## Additional verification correction: C-085

The existing Hypothesis resale property reproduced cancellation at month 36:
CapEx 7178533 and retention 1e-9 produced 0.00717853199999996 rather than
0.007178533 USD. A fixed regression failed before correction. At the specified
36-month anchor, evaluate `capex * retention_3yr` directly. The algebraic curve,
coefficients and 60-month totals are unchanged. No tolerance or property test was
weakened, no catalog value changed, and the original failure log is preserved.

## Final verification

Proof directory: `docs/verification/remodeling_a_2026-11-17/`.

- Full Python: **886 passed, 13 skipped, 3 historical xfails**, native exit 0 in
  `python-complete.log` / `python-complete-exit.json`. All 902 cases were collected
  across the four test directories; integration ran last to separate its timing
  gate from the browser refresh. Historical calibration skips/xfails are unchanged.
- Scoped Ruff/format, strict mypy (47 source files) and catalog validation pass:
  `backend-complete-checks.log` / `.json`. Root archive lint findings and raw
  proof-file line endings are preserved; scoped source diff checks pass.
- Frontend types, lint and **34 component tests** pass in `frontend-chart-final.*`;
  final build passes in `build-chart-final.*`. API drift passes in `checks-final.*`;
  the chart/resale corrections do not change the API contract.
- **80 full browser checks pass without updates** in `browser-all-final.*`.
  After the final TCO chart wording change, its **8 affected cases pass without
  updates** in `chart-verified.*`, following the bounded baseline refresh in
  `chart-update.*`. No launcher code changed; prior launcher proof is reused.
- Contract/continuity checks pass (67 cases before final continuity wording,
  repeated after it). Failure/interruption logs are retained separately, including
  the initial missing contract-ledger rows, C-085 reproduction and the API
  peak-capacity oracle's required additive `status: unmet` expectation.

The original 880-pass fleet proof, all evidence archives and prior root logs are
unchanged. Source/proof hashes and original visual member hashes are recorded in
the accompanying manifests. No commit, push, paid inference, rental or weight
download occurred. U-02 through U-07 and phases 3–7 remain unfinished; strict
calibration is still zero comparable observations / 13 exclusions / MAPE n/a.
