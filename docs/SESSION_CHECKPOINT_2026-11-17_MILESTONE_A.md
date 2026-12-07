# Conversation-switch checkpoint after Milestone A

This checkpoint records the Milestone A handoff on 2026-11-17. For the current
restart, read [progress.md](../progress.md) and the
[unfinished backlog](UNFINISHED_TASKS.md). Modeled fleet planning was delivered
after this checkpoint.

The author is switching conversations and requested complete continuity plus an
option to research "Qwen 4, the new small model" next. This checkpoint does not
start another implementation phase, benchmark campaign or background task.

Documentation scope: `progress.md`, `README.md`, the current remodeling handoff,
Milestone A record, remodeling plan, U-07 handoff/cost-state scope, unfinished
backlog, mirrored restart text, specs 08/09, and the MVP task-list status notice.
Add this checkpoint, a bounded Qwen identity/research note and checkpoint proof.
Preserve original documents in the checkpoint archive before updating them.
No application, catalog, schema, coefficient or precision-policy changes here.

## Delivered and verified

- Milestone A phases 1–2 are implemented, engine/result version **0.1.5**.
  KPI, startup, ranking, accounting and TCO chart labels distinguish modeled token
  load from physical utilization or viability. Visible assumptions include seats,
  peak requests, fleet-wide retained agents, occupied prompt, context and cache.
- `CandidateEvaluation.workload` and `requirements` expose the facts.
  `RequirementEvidence.status` is separate from conditional `planning_status`;
  analytical passes and model-level quality proxies are not matched service proof.
  Existing ValueOrigin is reused. Missing API timing stays unknown and excluded
  under existing filters. Known failures and Cheapest ordering are preserved.
- `Recommendation.ranked` is the provisional comparison;
  `evidence_backed_ranked` is currently empty. No exact artifact/endpoint task
  evaluation, joint-memory placement or loaded SLA can be inferred from today's
  contracts. Phase 4–6 evidence/identity work must precede future admission.
- TCO disclosure fields: `capacity_formula_streams` and
  `output_demand_tokens_month`. Hybrid disclosure uses local routed demand.
  Additive schema/OpenAPI types were regenerated. Old result metadata has defaults.
- C-084 records these presentation/evidence corrections. C-085 fixes a reproduced
  cancellation error at the exact 36-month resale anchor with direct
  `CapEx * retention`; the algebraic curve and 60-month totals are unchanged.
- To preserve the existing 500 ms warm-recommendation gate, identical immutable
  disclosures are shared within one filter call, and an eligibility-only internal
  pass skips discarded metadata. There is no global cache or weakened test.
- `plan_fleet` / `cost_fleet` remain opt-in pure primitives, outside recommendations.

Verification is complete, not pending:

| Check | Saved result |
|---|---|
| Full Python, all four test suites | Native exit 0; 886 passed, 13 evidence skips, 3 historical xfails |
| Frontend component tests | 34 passed |
| Full browser run, no snapshot updates | 80 passed |
| Final chart-label delta, no updates | 8 passed after the final bounded refresh |
| Scoped Ruff/format, strict mypy, catalog validation, API drift | Passed |
| Frontend types/lint/build | Passed |
| Final contract/continuity checks | 67 passed |

Proof is in `docs/verification/remodeling_a_2026-11-17/`; authoritative final files:
`python-complete*`, `backend-complete-checks*`, `frontend-chart-final*`,
`build-chart-final*`, `browser-all-final*`, `chart-verified*`,
`continuity-complete.log`, and `manifest.json`. The 80-case run preceded the last
chart wording change; its eight affected cases were rerun afterward. Do not claim
a new single combined verifier/launcher run. Unchanged launcher proof is reused.

All 58 original visual baselines are byte-preserved in
`visual-baselines-before.zip` with member hashes; 57 live baselines changed.
Original Stitch exports and all earlier evidence/proof/logs remain intact.
Failed/interrupted runs are retained and are not the final green proof.

## Interpretation boundary to preserve

The reproduced 25-user Cheapest Spark INT2 case still has five peak requests and
eight retained agents fleet-wide. Its 37.10598% is 82.5M monthly output demand /
222.336M formula capacity at 176 hours. The formula uses ten streams despite five
declared peak requests. Phase 6 must address that optimistic batching assumption;
it was disclosed, not silently recalibrated in Milestone A. The saved five-stream
65.4% calculation is only a diagnostic. Never call the 37% physical load or 63%
verified spare service capacity. Exact live user settings were not captured.

Model-level SWE-bench Pro 62.5 is a reference/proxy, not proven INT2 task success.
Generic INT2/INT3/INT4 footprints may represent mixed-precision GGUF packs;
NVIDIA QAD FP4 is a distinct artifact. There is no authorized minimum-precision
policy, quantization-quality multiplier or fixed developers-per-machine rule.
Four-bit and four-developer pilot ideas remain hypotheses, not service guarantees.

Strict calibration remains zero comparable observations / 13 exclusions / MAPE n/a.
Passing software tests does not complete empirical U-02 through U-06. Shared/fleet
U-07 and catalog U-08 remain open. Original MVP Tasks 1–13, U-01 and the historical
U-09 verification are complete; do not reopen them merely to resume.

## Next conversation

Default: continue the saved plan at **phase 3**, explicit workload/deployment
semantics, then phase 4 artifact identity/task evidence in bounded increments.
Separate employee seats, peak inference requests and retained sessions/overlap;
separate occupied prompts from context limits, and deployment topology from cost
model. Preserve old input imports with explicit migration. Add regressions, implement
and run affected checks; do not respond with another broad plan or redo research.
Joint memory, matched loaded capacity and recommendation-level fleet integration
are later phases 5–7. Reuse the existing fleet primitives and archived evidence.

Optional author-selected alternative: research the intended small Qwen4 model
first using [the saved identity/research note](QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md).
The exact small model is unresolved; do not silently substitute Qwen4-Max,
Qwen3-4B, Qwen3.5-4B or a 4-bit artifact. If it is still only announced, preserve
unknowns and continue independent phase 3 work. Do not automatically add a catalog
entry, transfer Max results or interrupt implementation for repeated release probes.

## Workspace and constraints

All relevant implementation/source/tests/docs/proof and prior fleet work are staged;
the user will review them. Inspect the index first. Preserve staged/unrelated files,
untracked logs, QA directories, placeholders, evidence archives and unknowns.
Never commit or push, unstage previous work, rewrite history or erase failed logs.
The prior secret/push alert remains unidentified; print/test no secrets and do not
rewrite evidence to bypass protection.

No benchmark machine is available. No paid inference, hardware rental or model-weight
downloads. Mac purchase options remain M5 only; M3 stays historical evidence.
Keep simultaneous resident peak capacity and measured-first matching policies.

The pre-existing development session on 5173/8000 was left untouched; its backend
needs restarting to serve the new contract. All isolated 8011 test servers stopped.
Reinspect processes/listeners before reuse; no new background work or scheduling is
arranged. Stop here until the next resume instruction.

Checkpoint proof: `docs/verification/session_checkpoint_2026-11-17_milestone_a/`.
`continuity-before.zip` preserves pre-update documents, including the exact bytes
referenced by the older implementation-proof manifest. New continuity hashes live
in the new checkpoint manifest; the old verification manifest is not rewritten.
