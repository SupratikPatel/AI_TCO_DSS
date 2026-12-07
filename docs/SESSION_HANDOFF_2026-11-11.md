# Current restart handoff ? 2026-11-11

**Historical handoff:** the November 12 checkpoint continued this work. Read
`progress.md` for the current restart. The modeled fleet view and separate fleet
API were delivered on November 26. [November 12 checkpoint](SESSION_HANDOFF_2026-11-12.md)
· [Fleet workflow](UNFINISHED_TASKS.md#enterprise-fleet-planning)

**Latest enterprise report / implementation checkpoint, 2026-11-12:** read
[the new review](ENTERPRISE_REPORT_REVIEW_2026-11-12.md) and
[the bounded fleet scope](FLEET_PLANNING_SCOPE_2026-11-12.md).
The supplied evidence_report.md is preserved unchanged; named companion JSON files
are absent. Twenty-four new source/input/excerpt/member hashes and ten reused files
verify. C-076 through C-083 correct primary-source contradictions; earlier C-071/C-074
still apply. Implemented an opt-in complete-replica resource lower-bound planner,
with explicit spares and unknown/zero handling; it is not wired into recommendations
and does not prove SLA/placement feasibility. Focused fleet/purity: 30 passed.
Full Python: native exit 0, 858 passed, 13 skipped, 3 historical xfails.
Proof: .enterprise-report-python.log / .enterprise-report-python-exit.json.
No catalog, current engine 0.1.4 behavior, coefficients or capacity-policy change.
Strict coverage stays zero / 13 existing exclusions / MAPE n/a. U-02 through U-08
remain open; U-07 has a delivered planning primitive, not a deployed fleet/router.
Reuse prior browser/launcher checks. Preserve staging/unrelated work and logs;
never commit or push.

**Latest enterprise/router analysis, 2026-11-12:** read
[ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md](ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md)
for the author's 1050-user observation and two supplied posts. Reproduced no admission
at 1050 with enterprise defaults and the saved self-managed profile: last eligible
candidate has formula capacity 1010.5049 users, not a 1000-user input cap. The domain
and frontend accept 100000. The USD 100000 CapEx cap and missing API latency evidence
also constrain results; presets run after hard filters. Eight new scenarios and two
budget-only counterfactuals are saved separately. Revolut's shared fleet and Pi's
adaptive routing expose explicit replica/scheduler/router gaps beyond the existing
static Hybrid Split. Six primary responses are hashed; the report contains the
focused external-agent fetch request. No production changes or passed app/browser
reruns; capacity policy and strict calibration status remain unchanged. Continue the
latest 512 GB evidence review for core calibration. Preserve all staging/unrelated
files and logs; never commit or push.

**Latest 512 GB evidence checkpoint, 2026-11-12:** read
[M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md](M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md)
after the saved handoff/backlog. Official Apple specs and dated USD 22299 (1 TB) /
29799 (16 TB) offers now verify the 36-core CPU / 80-core GPU / 512 GB target.
Thirteen acquired oMLX records report 512 GB; Qwen Q6 at 131072 input reports
28.250 s TTFT / 102.3 TPS with fixed MTP depth 3. Apple supplies independent 512 GB
native-precision measurements. Four original quality logs reconcile 2647 questions.
A new archive preserves the input and 42 remote responses, including explicit blocked/
empty captures. C-070 through C-075 correct six report interpretations. Earlier
statements that no 512 GB measurements were acquired are historical and superseded.
Five simultaneous 128K requests, eight resident sessions and exact low-bit tool
validity remain missing in inspected evidence. No 512 GB catalog/shared-serving
implementation, production import, coefficient or capacity-policy change. Strict
coverage remains zero / 13 existing exclusions / MAPE n/a; no U task closed.
Reuse existing engine 0.1.4 verification and all archives. No benchmark machine;
preserve staging/unrelated files and logs; never commit or push.

**Latest v1.1 report checkpoint, 2026-11-12:** read
[YOUTUBE_EVIDENCE_REPORT_V11_REVIEW_2026-11-12.md](YOUTUBE_EVIDENCE_REPORT_V11_REVIEW_2026-11-12.md)
first after the saved handoff/backlog. A separate 34-file archive preserves the revised
input and 33 new primary remote files. Reconciled 60 Kapitsa coding responses,
12 cold prompt/TTFT records and 36 sweep requests; oMLX JSON is settings, not request
events. Added a conditional Heretik context-shape diagnostic (128K +16.5%, 256K
+51.4% overprediction after anchoring the baseline), not strict MAPE or fitting.
C-065 through C-069 correct M3-as-M5 attribution, loading-memory phase, unsupported
FP16 cache, forward-meter interpretation and integrated full-fill timing. No M5 Ultra
512 GB measurements or Max five-request / 128K logs acquired. Strict coverage remains
zero / 13 existing exclusions / MAPE n/a; no production data/code, coefficients,
capacity policy or task status changed. Reuse prior engine 0.1.4 verification and all
archives. No benchmark machine available; preserve staging/unrelated files, never
commit or push.

**Author's latest hardware scope:** M5 Macs only. The 512 GB target is M5 Ultra
512 GB; M3 benchmarks remain archived historical context and cannot validate that
configuration. Do not add M3 purchase options or repeat an M3 acquisition search.

**Latest supplied-report checkpoint:** read
[YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md](YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md)
before following the older acquisition resume points. The input and 23 new primary
remote files are preserved; all twelve report rows are assessed. C-061 through
C-064 record four interpretation corrections. Qualified Mac/DGX/API evidence grew;
strict calibration and the five-request / 128K Max validation remain unfinished.
No production changes, coefficient tuning or capacity-policy changes.

**Forward checkpoint, 2026-11-12:** the author resumed this work. Read
[U02_RUN_FACTS_CONTINUATION_2026-11-12.md](U02_RUN_FACTS_CONTINUATION_2026-11-12.md)
after this historical handoff and the unfinished backlog. A new 34-file archive
adds raw isolated-prefill evidence and partial same-run offload counters, but no
strict admissions or coefficient changes. Original dirty harness/live MLX dtype
and complete offload traces remain missing. Reuse both evidence archives and the
existing engine 0.1.4 verification. The pause described below was superseded by
the author's resume request; U-02 through U-06 remain open.

Read `progress.md` first, then this file and `docs/UNFINISHED_TASKS.md`.
This checkpoint supersedes the earlier documentation-only pause, U-01 starting
point and engine 0.1.3 restart instructions. The author asked to save progress and
hand off after the current verification. Do not begin more implementation in the
wrap-up turn. A new resume request should continue at the evidence gaps below.

## Exact resume point

**Calibration remains unfinished: zero strictly comparable observations, 13 existing
exclusions, MAPE n/a.** No production observations or formula coefficients changed.

Read [the new evidence acquisition report](U02_PUBLIC_EVIDENCE_ACQUISITION.md) and
[the simultaneous-capacity policy/results](PEAK_CAPACITY_POLICY.md) before acting.
The original [matching policy](BENCHMARK_MATCHING_POLICY.md) and
[evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md) remain applicable.

1. **U-02 ? acquire the missing run facts.** Thirty-five primary source files have
   been acquired with URLs, retrieval times, sizes and SHA-256 hashes under
   `docs/evidence/public_benchmarks_2026-11-11/manifest.json`. Do not download them
   again without a new reason. The Jundot commit-history API exposes only the later
   re-quantized revision; it does not recover the article-linked revision or explain
   its absence. Original MacStories artifact/KV/kernel settings and the original
   Strata DeepSeek decode prompt/build/artifact/drafter/KV/cache/load/timing remain
   unresolved. Do not repeat the saved HTTP probes without new information.
2. **U-03 ? establish genuinely comparable independent resident observations.**
   The new tristanbes dataset has repeated Qwen 27B Mac measurements and raw samples.
   Six source `f16` MLX rows have saved conditional diagnostics in
   `public_benchmarks_2026-11-11/resident_diagnostics.json`. Their source rates,
   127/128 interval-count normalization, exact inputs and formula traces are retained.
   The historical dirty harness and live FP16/BF16 cache dtype remain unresolved.
   The diagnostic mean error is conditional; it is not strict calibration MAPE or
   blind held-out validation. Do not admit rows by inventing facts or tune coefficients
   to these diagnostics. MLX's first-token-inclusive prompt rate is not isolated prefill.
3. **U-04 ? obtain matched offload observations or supported same-run tier inputs.**
   The acquired RTX 5070 request logs concern Qwen IQ3_XXS with speculation, not the
   original DeepSeek row. Actual prompt/output counts are available for those new
   requests, but no complete per-tier execution/residency/transfer/overlap trace.
   Keep offload performance unavailable where unsupported. Do not invent efficiency
   factors or transplant metadata between runs. C-059 records the README/requested
   output count versus actual 94?132 output-token discrepancy.
4. **U-05 ? policy is now specified; empirical validation remains open.** The author
   selected **Require simultaneous capacity**. C-060 implements `peak_capacity`:
   each evaluated local deployment/component must have resident KV slots >= the full
   scenario peak at target context. Equality passes; missing sizing cannot pass.
   Monthly utilization remains separate. There is no queueing allowance, pooling of
   per-seat Macs, division by user count or fractional peak inferred from hybrid cost
   share. Rentals prefer the highest precision that covers the peak when possible.
   Exact INT2/INT3 quality, agent/tool validity and loaded TTFT/rates remain unmeasured.
   Memory capacity does not prove loaded latency. Preserve workload defaults.
5. **U-06 ? comparable API performance remains absent.** All four API alternatives
   still lack endpoint/region/model-version, cache, prompt/output, load and client
   timing evidence. Missing evidence is not measured failure or proof of local
   superiority. No paid API calls or inference runs were performed.

If one source is blocked, continue independent authorized work. Do not ask the author
to restate the task or re-decide simultaneous capacity. Ask only for an actual missing
measurement or an unavoidable new policy decision. U-07 shared Mac serving/512 GB
and U-08 quotes/custom-license representation remain separately scoped follow-ups.

## Completed work and saved results

- U-01/C-058 correctness and matching fixes remain complete. Do not repeat that review.
- Engine is now **0.1.4** for C-060; affected schema/API metadata was regenerated.
  No performance, sizing, cost or quality coefficient was tuned.
- Seven new regressions failed before implementation. Ten new unit cases now cover
  boundaries, missing sizing, monthly/peak separation, local/rental/hybrid/API rules,
  the actual Max INT3 gap and peak-aware rental precision selection. Focused coverage:
  52 passed. The default admission-count oracle is now 35 admitted / 638 rejected;
  its 500 ms timing requirement was retained.
- New browser coverage checks the real rejected Max INT3 and its paginated visible
  reason. Twenty targeted browser tests passed while updating 22 visually reviewed
  Expert/ranking/self-managed baselines. No frontend layout code changed.
- The original engine 0.1.3 sensitivity JSON and report are preserved as historical.
  New `docs/evidence/peak_capacity_sensitivity_2026-11-11.json` saves the same 11 inputs,
  current engine parameters/catalog fingerprint, winners, Mac rows and peak rejections.
  Baseline INT2 Max still has six modeled slots and costs $6,143.30; three-slot INT3
  is rejected for peak five. At context 256K or peak ten, DGX Spark wins at $8,330.83.
  These are modeled decisions, not measured equivalence or quantized-quality proof.

## Verification checkpoint

Final combined verification passed with native exit 0: 836 Python passed, 13 skipped, 3 historical xfails; 31 frontend tests, 72 browser checks without snapshot updates, 3 launcher checks. Lint/format, strict mypy, catalog validation, frontend types/lint/build and API drift pass. Proof: `.u02-u05-final.log` and `.u02-u05-final-exit.json`.

The initial diagnostics remain in `.u02-u05-verify.log` / `.u02-u05-verify-exit.json`,
targeted snapshot verification in `.u02-u05-browser-update.log`, and reviewed QA
sheets in `.u02-u05-qa/`. The initial full Python run had 835 passes and one obsolete
count expectation; that assertion was corrected before the final passing run.
The new browser check's pagination was corrected and passes in the final run.
No test threshold was loosened. The author requested this saved handoff after
verification; no additional calibration implementation was started in the wrap-up.
After saving the final checkpoint, all 33 session-continuity checks passed.

Historical U-09 / engine 0.1.3 proof remains `.calibration-followup-final.log` and
`.calibration-followup-final-exit.json`: native exit 0, 826 Python passed, 13 skipped,
3 historical xfails, 31 frontend tests, 71 no-update browser checks, 3 launcher checks.
It verifies that earlier snapshot; empirical calibration was not completed by it.

Do not rerun expensive passed suites to resume. New substantive changes require
appropriate focused and required full checks. Documentation-only handoff updates
do not need another numerical/browser suite.

## Working tree and operating state

Preserve all staged and unrelated files, earlier `.calibration-*` / `.u01-*` logs,
new `.u02-u05-*` logs and QA artifacts. Never commit or push. External source code
is archived as `.py.txt` for inspection and was not executed. No current Jundot
weights were substituted for the unavailable historical artifact.
No listeners were found at 5173/8000 before this session's checks. Verification
cleaned up its own services; reinspect current ports before any demo.
No user browser tab was controlled. Old PIDs/tool session IDs are not restart commands.

## Prompt for the next conversation

```text
Resume unfinished calibration in C:\TUM\Thesis\AI_TCO_DSS.
Read progress.md first, then docs/SESSION_HANDOFF_2026-11-11.md
and docs/UNFINISHED_TASKS.md. Read docs/U02_PUBLIC_EVIDENCE_ACQUISITION.md
and docs/PEAK_CAPACITY_POLICY.md before acting.
Engine 0.1.4 adds the author-approved simultaneous resident peak-capacity rule.
Do not ask again about queueing or repeat U-01/C-058, acquired sources,
old revision probes, saved sensitivity reports or passed suites without new changes.
Continue remaining U-02 run facts, then genuinely comparable U-03/U-04 evidence.
Six new resident diagnostics remain conditional; strict coverage is zero, MAPE n/a.
U-05 still needs quantized quality and loaded latency; U-06 lacks API measurements.
If a source is blocked, continue independent authorized backlog work.
Preserve unknowns, staged/unrelated work and diagnostic artifacts.
Never commit or push. Final combined verifier passed; reuse .u02-u05-final.log
and .u02-u05-final-exit.json. Do not repeat passed checks merely to resume.
```
