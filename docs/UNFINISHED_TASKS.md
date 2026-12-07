# Unfinished calibration and recommendation work

**December 7 evidence continuation.** Step 6 and U-02 through U-08 remain open. Neither arm supplied an eligible primary trace, and strict calibration admitted 0 of 12 decode observations and 0 of 1 prefill observations. The manuscript now includes the scoped Strata task comparison and M5 Ultra serving measurements. The evidence matrix records who can supply the missing inputs for each follow-up. [Latest findings and next actions](BENCHMARK_EVIDENCE_MATRIX.md#step-6-continuation-2026-12-07) · [Startup prompt](../progress.md#next-session-prompt)

**Evidence intake.** The company scenario loader and GPU purchase comparison are
available for replay. Continue the matched company comparison when the invoice
and company-wide LiteLLM export arrive. For calibration, acquire the
source-linked run bundles below.
[Company data intake](#company-data-intake) · [Company frontend handoff](#company-frontend-handoff) · [UI bug triage](#ui-bug-triage) ·
[Enterprise acceptance cases](#enterprise-recommendations-in-normal-and-expert)
· [Thesis paper TODOs](#thesis-paper-todos)
· [Phase 6 trace intake](START_NEXT_SESSION_2026-11-26_PHASE6_TRACES.txt)

Phase 6 added local and commercial API operating-point matching in 0.1.11.
The [offline reconciler](REMODELING_PHASE6_TRACES_2026-11-26.md) is
verified with synthetic client events. The paired primary traces and manifests
remain open. The [local record](REMODELING_PHASE6_2026-11-26.md) specifies the Spark
run bundle needed for U-02/U-05. The
[API continuation](REMODELING_PHASE6_API_2026-11-26.md) records the endpoint
selection path and the client traces still needed for U-06.
The [Pi run audit](REMODELING_PHASE4_2026-11-17.md#pi-adapter-run-evidence-2026-11-26)
records the pending publisher linkage. U-02 through U-08 remain open under the
completion criteria below.

## Company data intake

The follow-up confirmed the ignore rule covers `reports/private/`. The
LiteLLM administrator can export company-wide metered attempts for the
confirmed reporting month. Finance or the billing administrator can supply
the exact same-period provider lines and identify commitments. The company
data owner can authorize publication of specific aggregates. Reconcile
observed usage and charges before running the hosted cache counterfactual.
[Inputs and reconciliation sequence](BENCHMARK_EVIDENCE_MATRIX.md#company-usage-invoice-and-hosted-cache-intake)

Daily and November Power BI aggregates were received on 2026-12-05. The
Git-ignored local file `reports/company_powerbi_intake_2026-12-05.txt` contains
the reported figures, calculated subtotals and reconciliation questions.
The private reconciliation and provisional November baseline are in
`reports/company_dss_baseline_2026-12-05.txt`. The schema-2 sensitivity file
and usage instructions are recorded there. The November reporting year and
billing setup were confirmed privately. Provider invoices, model-cost
coverage and the LiteLLM workload export are pending.

The December 7 check found the existing Power BI intake, baseline and sensitivity
scenario. The company-wide request and usage export and provider invoice line
items for the same reporting month were absent. The invoice-to-usage difference
and avoidable share remain unresolved. When both exports arrive, align the
included accounts and cohort, dates and time zone, currency and tax basis. Reconcile request or
usage IDs where available, model and token-class charges, gateway fees, credits
and invoice subtotals. Record unmatched charges and separate recurring
commitments from costs the proposed deployment could eliminate. Publication
permission remains pending.

Start with one representative period and one team or use case. A redacted
usage export and the matching invoice are ideal. Monthly totals, estimates or
ranges are enough to start. Record the dates, time zone, units and scope. Use a
company alias if preferred. Confirm what may be quoted or published in the
thesis before using company figures there.

| Input | What to provide |
|---|---|
| Decision and use case | The decision the company needs to make, the work being served and the current tool, harness or deployment. Include the comparison options if known. |
| Seats and workload | Number of employees in scope and how many used the tool in the period. Provide total model requests and working days or typical service hours. If request counts are unavailable, estimate requests per user per workday. Count model calls within an agent workflow where possible. |
| Peak and retained state | Peak simultaneous in-flight model requests and how that peak was measured. List parked or retained sessions separately if known. Timestamped request starts and finishes can reconstruct concurrency. A busiest-hour request count and typical duration can provide an approximate estimate. |
| Tokens and context | Total input and output tokens for the same dates, ideally by model. Include separately reported reasoning output, cache reads and cache writes and indicate whether they are already included in the totals. Useful extras are per-request medians and p90/p99, typical and required maximum context, and any batch traffic. |
| Current cost and budget | Actual spend for the same period, currency, dates and tax treatment if known. Split API, subscriptions, gateways, hosting and operations where figures exist. Provide the one-time purchase cap and any monthly or total limit, with its time horizon and whether the limit is firm or a target. |
| Serving requirements | Required hosting region, data residency and model or tool constraints. Include TTFT, minimum output speed, quality or uptime targets if defined, plus the percentile or measurement method where applicable. |

If self-hosting or renting is in scope, useful follow-up inputs include hardware
or rental quotes with quantities, power costs, operations staffing and
licensing. For a loaded-service comparison, use timestamped request events with
model and route, first token, completion or error, and token counts. A usage
export without prompts or employee names is sufficient.

First reconcile the usage and spend for the same cohort and period. Then map
usable inputs to the scenario and label estimates and unknowns. Keep company
inputs in a separate scenario. A documented business workload can improve the
scenario, while performance calibration still requires matched serving runs.

### Company frontend handoff

Start with the private baseline and schema-2 scenario in `reports/`. The
scenario uses the full developer population as modeled employee seats.
Monthly active developers, measured peak in-flight calls, retained
sessions, occupied context and the comparison horizon are still unknown.
The saved workload values for sizing and evaluating are labeled assumptions.
The reported spend, team budget and per-key caps have different meanings
and belong in the private company reference.

1. For a seat-only check, enter the population in Normal's **Employee seats**
   or Expert's **Active users**. Normal starts with the public workload defaults.
2. To replay the sensitivity, open the DSS on localhost and choose the
   private JSON under **Load local scenario** in the sidebar. The app sends it
   to its own `POST /api/v1/scenario/validate` endpoint, opens the validated
   inputs in Expert and evaluates them. Ranking displays the applied workload.
   **Enterprise fleet** uses the same scenario, including its demand assumptions.
3. Use **Apply scenario** after an Expert edit. Switching to Normal asks for
   confirmation before restoring defaults. Cancelling keeps the loaded scenario.
   Reloading the page starts a new session with the public defaults.

The private smoke check reproduced the saved output demand and the baseline's
three modeled monthly cost equivalents. Public browser tests use synthetic inputs.
Company figures remain in Git-ignored files until approved.

The private baseline documents the cost sensitivity. Observed concurrency
and occupied context require the matching company-wide LiteLLM workload.
Keep the evidence and thesis publication tasks open.

## Thesis paper TODOs

The [manuscript draft](../thesis/manuscript.md) incorporates the [December evidence review](BENCHMARK_EVIDENCE_MATRIX.md#quantized-checkpoints-cold-start-and-prompt-cache-expiry-2026-12-05) and cites its sources through [references.bib](../thesis/references.bib).

- [x] **Background and evaluation design.** Added the NVIDIA Qwen3.8-27B BF16/NVFP4 QAD comparison and specified a paired coding workload with matched context and concurrency.
- [x] **Evaluation methodology and limitations.** Added the dual-Blackwell GLM Flare case and distinguished package preparation, launch to readiness, cold first token and warm client p95 TTFT.
- [x] **TCO methodology.** Explained how idle gaps, reusable prefixes, retention and write charges affect hosted costs. Used the Requesty aggregates to motivate a cache sensitivity protocol.
- [x] **Modeled scenario sensitivity.** Replayed 21 Agentic Coding scenarios in 0.1.12. Admitted candidates, raw ranked values and both rankings matched the December 5 results. [Thesis results](../thesis/manuscript.md#53-scenario-sensitivity) · [December 6 archive](evidence/thesis_sensitivity_2026-12-06.json.gz) · [December 5 archive](evidence/thesis_sensitivity_2026-12-05.json.gz)
- [x] **Evaluation case studies.** Added the attributed Swiss Safe two-GPU serving case and Penkin's dated rental sensitivity to the manuscript. [Matched serving and task evidence](../thesis/manuscript.md#42-matched-serving-and-task-evidence)
- [ ] **Hosted cache sensitivity.** When a trace is available, reconcile its usage counters with dated rates and same-period charges.
- [ ] **Company evaluation case.** The protocol is drafted and the reporting year is confirmed privately. Verify the cohort and spend scope, reconcile the observed workload, and obtain permission for figures and identifying details before completing the comparison. [Company data intake](#company-data-intake)

Generate future modeled sensitivity results from the repository root with `uv run --offline --no-sync python scripts/thesis_sensitivity.py` and a new output path ending in `.json.gz`. The December 6 cases record the scenario, catalog fingerprint, engine version and effective settings. Use a new dated archive for a later replay.

## UI bug triage

For a selected on-premise candidate, Ranking compares the next larger matching
GPU purchase when its only failed filter is the upfront cap. Selecting a rental
keeps the highest-ranked purchase available for this comparison. **Preview higher
cap** runs a separate recommendation at the larger purchase price. **Plan separate
replicas** opens the smaller configuration in the planner with the applied workload.
To reproduce the comparison, set **Agentic Coding**, **Enterprise** and
**Best Fit**, then apply 200 employee seats and 35 peak requests. With the
$100,000 purchase cap, the eight-card RTX PRO 6000 running GLM 5.3 Flash INT2
is excluded. It requires $142,912 upfront and has a $402,640.41 modeled
five-year cost. The preview ranks it second, behind the four-card purchase
and ahead of both H100 rentals. The applied scenario and pending Expert
edits are preserved during preview. [Browser regression](../frontend/tests/purchase-comparison.spec.ts)

The four- and eight-card configurations model 162 and 402 resident request
slots respectively. Both estimate 1,267.2 output tokens/s at this workload
because the fallback model uses the same batch size and decode estimate.
The catalog uses an assumed per-card price. A complete server quote and
matched load measurements are still needed to substantiate the cost and performance comparison.

For follow-up UI reports, capture each bug's visible symptom, expected behavior, steps to reproduce, and any relevant mode, viewport or scenario. Reproduce it in Chromium and work through the reported issues one at a time. Add a focused regression before fixing each issue and report its result before moving to the next.

Use the December 5 implementation as the fleet baseline. For changes that touch Ranking or the planner, check Normal and Expert with equivalent inputs and verify that scenario edits never display obsolete fleet results. The 2,000-seat, 500-request GLM case still evaluates one, seven, and eight active Macs and shows the 512 GB memory comparison. Verify the 188/189-seat single-deployment boundary when the change affects the recommendation flow. [Fleet browser regressions](../frontend/tests/enterprise-fleet.spec.ts) · [Fleet calculation](#mac-studio-fleet-calculation)

The main candidate ranking aligns column headings with their values in SAW and
TOPSIS. The selected candidate contributions table still needs the alignment
fix documented below. Open **Selected candidate evidence** for the applied context, peak, GPU count,
modeled resident slots, KV cache, monthly output and loaded-service evidence.

At 500 seats and 84 simultaneous requests with Agentic Coding, Enterprise and
Best Fit, the four-GPU Blackwell has 83 modeled slots at 128,000 tokens. The
eight-GPU purchase and two four-GPU replicas each have a $142,912 catalog
hardware estimate, above the default $100,000 purchase cap. Ranking shows fleet
options alongside the qualifying H100 rentals. Two four-GPU Hetzner GEX430
packages have a $490,230.59 catalog rent and setup subtotal over 60 months at the
default FX rate. Full fleet prices and loaded serving remain unresolved.

## Enterprise fleet planning

The manual **Enterprise fleet** planner opens from the recommendation area for a selected configuration. It carries over the applied scenario
and calls `plan_fleet` and `cost_fleet` through `POST /api/v1/fleet`. The
single-deployment Agentic Coding result still admits one candidate at 188 seats
and none at 189 seats with five peak requests.
[Current enterprise reproduction](ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md#current-188-seat-cutoff-and-2000-seat-fleet-case)

- The 2,000-seat, 500-request case retains eight fleet-wide sessions and
  computes 6.6 billion output tokens/month. Four RTX PRO 6000 GPUs per
  Qwen3.8 Flash Next INT2 replica provide 83 modeled request slots at the
  configured context. The memory bound is seven active replicas and 28 GPUs
  with zero spares. Ideal balancing rounds peak load up to 72 requests per
  active replica.
- The cost form uses an explicit active count and budgets in USD. Purchase
  includes active and spare replicas. Active and spare monthly costs have
  distinct rates. Shared costs apply once, and only the seat fee scales with
  employee seats. A priced line retains its source, tier and date. If a
  complete replica price is missing, the catalog hardware-only estimate can
  still show that the scenario exceeds its budget under that assumption.
  With zero spares, that estimate is $500,192 against the default $100,000
  one-time budget. Totals with applicable missing prices remain unknown.
- Retained-state placement, matched loaded throughput and latency, task
  quality and failover remain open. The memory result assumes ideal balance
  and reserves the configured context per request. Production routing,
  autoscaling and evidence-backed fleet admission remain follow-ups.

Integration tests cover the 188/189 cutoff, per-replica sizing, spare accounting,
missing prices and budgets. Chromium covers both fleet entry points, changes
to spares and prices, and cost-table layout at four viewport widths.
[README workflow](../README.md#plan-an-enterprise-fleet) · [Cost and state scope](FLEET_COST_STATE_SCOPE_2026-11-17.md)

## Enterprise recommendations in Normal and Expert

### December 7 contributions and Memory fit follow-up

Completed in engine 0.1.13. The original screenshot is
`C:\Users\supra\OneDrive\Pictures\Screenshots 1\Screenshot 2026-12-07 103125.png`.
It shows Memory fit in Normal mode with Agentic Coding, 25 employee seats and
five peak requests. Select the RTX PRO 6000 Blackwell 96 GB, eight units,
Qwen3.8-27B INT4 and 1,000,000 context tokens, then run the memory simulation.
An offline replay of `POST /api/v1/size` reproduced the memory values below
using the default workload of eight retained agents fleet-wide.

| Selection | Usable VRAM | KV per request | Active KV shown | Modeled memory slots |
|---|---:|---:|---:|---:|
| 8 GPUs, 1,000,000 tokens | 691.2 GB | 65.536 GB | 327.68 GB for 5 requests | 10 |
| 1 GPU, 1,000,000 tokens | 86.4 GB | 65.536 GB | 65.536 GB for 1 of 5 requested | 1 |
| 1 GPU, 128,000 tokens | 86.4 GB | 8.389 GB | 41.943 GB for 5 requests | 7 |

Weights are 17.6 GB and runtime overhead is 2 GB in all three replays. The
one-GPU 128,000-token case uses about 61.54 GB of VRAM at the declared peak
under the model. That is a reasonable Memory fit example for this pairing.
Task quality, loaded performance and retained-state placement remain separate
evidence questions. Both 1,000,000-token rows exceed the model's 262,144-token catalog
limit. The legacy `is_feasible` flag is true in both replays. With one GPU it
finds room for one analytical KV slot even though the workload requests five.
The view needs distinct results for the context limit, single-request memory,
declared peak memory and retained state. [Sizing engine](../src/ai_tco_dss/engines/sizing.py) · [Qwen catalog record](../data/catalog/models/qwen-3-8-27b.json)

The eight-GPU chart draws a 980.368 GB stack against a 691.2 GB usable-VRAM
marker. The GPU allocation shown is 347.28 GB for weights, runtime and five
active KVs. The stack also adds 556.288 GB of modeled parked agent state and
76.8 GB of VRAM set aside by the 90% utilization setting. The parked figure is
eight times the full-context KV plus an assumed 4 GB workspace. The RTX row
has no installed host-RAM figure, so the legacy false eviction flag cannot
establish that the parked state fits. The graph uses the lesser of the declared
peak and available memory slots. It can therefore hide unmet demand. The 25
seats determine workload volume. They do not mean 25 allocated KV caches.
The legacy calculation charges KV per simultaneous request in a common memory
budget. The sizing calculation assumes independent per-request KV allocations.

#### Acceptance and implementation

- **Contribution columns.** Right-align the headers and body values of Raw
  value, Normalized, Weight and Contribution in the selected candidate table.
  Keep Criterion left-aligned. Test the actual selected-candidate table in SAW
  and TOPSIS at desktop and mobile widths, including a missing raw value. The
  existing main ranking alignment is covered separately. [Ranking component](../frontend/src/components/Ranking.tsx) · [Browser tests](../frontend/tests/ranking.spec.ts)
- **Memory budget and fit.** Give GPU VRAM, reserved capacity, host RAM or
  parked state separate visual treatments with the matching budget for each.
  Preserve the distinct joint-memory view when the scenario declares a single
  shared pool. Show configured context per request, the model's maximum context,
  KV per request, declared peak, plotted active requests, unmet demand, retained
  sessions and memory-only slots. Label missing host capacity as unknown.
  Reproduce all three cases above, including above-model-context and peak-over-slot
  handling. Check a discrete offload appliance and a supported unified shared
  pool before changing chart or engine semantics. Keep the 25-seat, five-peak
  example distinct from the number of people the system can actually support.
  [Memory view](../frontend/src/App.tsx) · [Memory chart](../frontend/src/components/MemoryFit.tsx)
- **Units and Mac override.** For this RTX hardware, eight “Cluster nodes”
  means eight GPU units in one modeled sharded deployment. Server placement
  and independent replicas need their own topology. Use hardware-appropriate
  unit labels and explain that multi-unit fit assumes a compatible topology
  and runtime. Only show or enable the wired-memory option when the selected Mac has
  a catalog tuning value. The checkbox changes a simulation assumption and
  leaves the host OS untouched. On the existing 256 GB M5 Ultra the offline
  API replay reports 206.08 GB by default and 240 GB with the assumption enabled.
  Changing hardware or pending inputs should never show the prior result as
  current or apply the Mac assumption to a non-Mac pairing.
- **Selectable M5 Ultra 512 GB.** Apple lists the configuration. The app
  currently stores it as `memory_alternative` inside the 256 GB catalog entry,
  so it can appear in the fleet comparison but has no hardware ID in the
  simulator dropdown. Make it selectable for modeled memory sizing with sourced
  specs and a labeled usable-memory basis. Verify market and date for any
  purchase offer and only include comparable pricing where it is supported.
  Mark missing tuned limits and matched loaded-service evidence as unknown.
  Check existing fleet comparisons and ranking admission if the catalog changes.
  Use the M5 Ultra and scope any published performance to its actual load,
  checkpoint and runtime. [Apple technical specifications](https://www.apple.com/mac-studio/specs/) · [512 GB catalog evidence](M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md)

#### Replay results and GPU count search

Chromium on `npm run dev` reproduced the mixed 980.368 GB bar before the fix.
The three replays now report independent checks and expose the seven memory-only
slots at 128,000 tokens. The declared peak is five and the retained workload is
eight fleet-wide sessions in each case.

| RTX PRO 6000 GPUs | Configured context | Model limit | Single request memory | Peak request memory | Active KV plotted | Active VRAM | Reserved VRAM |
|---:|---:|---|---|---|---|---:|---:|
| 8 | 1,000,000 | Exceeds | Fits | Fits | 5 of 5 | 347.28 GB | 76.8 GB |
| 1 | 1,000,000 | Exceeds | Fits | Four requests short | 1 of 5 | 85.136 GB | 9.6 GB |
| 1 | 128,000 | Within | Fits | Fits | 5 of 5 | 61.543 GB | 9.6 GB |

The model limit is 262,144 tokens. Both hypothetical million-token runs suppress
performance estimates. The RTX host RAM budget is unknown. The Strata control
assigns 63 GB of GPT-OSS-120B INT4 weights to host RAM and leaves 1 GB of that
installed RAM before host overhead. The Spark control uses one shared pool when
occupancy and overlap are declared. Its reported requirement changes from
138.77 GB to 106.77 GB when workspaces move outside the pool.

The M5 Ultra 256 GB control models 206.08 GB usable by default and 240 GB with the
wired-memory simulation enabled. The M5 Ultra 512 GB option models 412.16 GB usable
with the 19.5% reserve assumption carried over from the 256 GB entry. The 512 GB
configuration has a 36-core CPU, 80-core GPU and 1.2 TB/s rated bandwidth. Its
Memory fit option carries no purchase price, tuned limit or loaded-service value.
The fleet comparison retains the separately dated US offer for 1 TB storage from
November 12. [Apple technical specifications](https://www.apple.com/mac-studio/specs/) · [Archived US offer and evidence scope](M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md)

**RTX GPU count search** in the sidebar lets Normal and Expert evaluate each count
from one through the selected ceiling, up to eight. Memory fit, TCO and the fleet
planner accept any exact count in that range for the RTX PRO 6000. The catalog
search still defaults to one, four and eight. The expanded search evaluates costs
and filters at each count. Its shared-deployment calculations assume compatible
sharding, placement and runtime. **Plan independent replicas** under selected
candidate evidence opens the fleet planner for a separately sized replica count.
A direct projection for six GPUs shows 518.4 GB of usable VRAM and $107,184
upfront. Three six-GPU replicas produce an 18-GPU fleet estimate.

At 200 seats and 35 peak requests with the default Enterprise budget, four-GPU
GLM 5.3 Flash INT2 ranks first in the catalog search at $308,347 over five years.
Searching one through six ranks two GPUs first at $261,201 and admits three, four
and five GPUs for the same model and precision. Five GPUs cost $89,320 upfront.
Six GPUs cost $107,184 upfront and exceed the $100,000 cap. In this replay the
Nebius and Fireworks alternatives are $1.79M and $4.42M over five years. These are
scenario estimates. Complete server quotes and loaded service remain open.
[Browser regressions](../frontend/tests/memory-fit.spec.ts) · [API regressions](../tests/integration/test_web_api.py)

#### Verification

The Memory fit presentation follow-up restores a single large stacked bar
for active VRAM or the declared shared pool. The GB scale and dashed usable
limit remain visible at desktop and mobile widths. Retained state, offloaded
weights and reserved memory appear in their own rows when applicable.
The browser regression checks bar height and horizontal fit at 1,440 and
390 CSS pixels. All 29 targeted Chromium tests passed against `npm run dev`
with snapshot updates disabled after refreshing nine Memory fit references.
All 33 component tests, frontend types, lint and the production build passed.

Chromium on the React dev server reproduced the three RTX cases and the Mac,
Strata and Spark controls. The selected contributions table passed SAW and
TOPSIS alignment checks at 1,280 and 390 CSS pixels with missing raw values.
Fleet regressions covered Normal and Expert at 2,000 seats and the 188/189-seat
single-deployment boundary. The final Chromium run passed all 111 cases with
snapshot updates disabled after refreshing 48 affected references.

The full Python suite passed with 1,078 passes, 13 evidence skips and three
historical expected failures. All 33 frontend component tests, three launcher
tests, frontend type and lint checks, production build, OpenAPI type drift,
catalog validation, strict mypy and Ruff on `src`, `tests` and `scripts` passed.
Repository-wide Ruff also scans pre-existing archived evidence and scratch
scripts with lint violations. The staged index and both dated thesis sensitivity
archives matched their pre-session hashes. Thesis Step 6 remains open for new
matched evidence and company usage and invoices.

### Mac Studio fleet calculation

For GLM 5.3 Flash INT2 at 128,000 tokens, the FP16 latent component uses 1.441792 GB per request (11 sparse layers × 512 elements × 2 bytes × 128,000 tokens). The 256 GB Mac's 95.38 GB cache budget holds at most 66 such contexts before indexer, recurrent and allocator state, giving a memory lower bound of eight Macs for 500 independent contexts. The output formula also crosses demand at eight. An ideal 62/63 split models 11,476 output tokens/s against 10,417 required over the active hours. The formula assumes sustained batching at the declared peak. Matching successful-output measurements take priority at the measured replica count.

The 512 GB Mac comparison gives an advertised-memory upper bound of 279 latent caches or at least two machines for 500 requests under the same cache assumptions. Serving capacity requires a separate measurement. [512 GB evidence review](M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md) · [Cache correction C-100](../specs/07_DATA_CORRECTIONS.md)

The December 5 German retail offer is EUR 12,429 per 256 GB Mac. At the catalog exchange rate, the modeled hardware purchase for eight active machines and zero spares is USD 111,015.83, above the default USD 100,000 cap. [Price correction C-105](../specs/07_DATA_CORRECTIONS.md)

Both modes use the applied scenario and the same Python recommendation response. Normal exposes the peak beside employee seats and defaults to five requests. Expert can specify active and spare replicas. When a single shared purchase cannot meet the configured requirements, Ranking shows modeled fleet options alongside any eligible single deployments. Rental fleet estimates use whole catalog packages and show the known rent and setup subtotal. A selected purchased configuration opens in the planner for price and count changes.

Sizing compares peak-memory requirements with monthly output demand. A successful output measurement must match the complete replica at its assigned operating point. Spares contribute to purchase and operating costs. Joint retained-state placement, loaded latency, exact-artifact task quality and failover still need evidence. Fleet options with incomplete evidence stay outside the ranking.

### Browser acceptance

| Case | Expected result |
|---|---|
| Normal, 2,000 seats with default Agentic Coding | The recommendation area shows fleet options or their explicit blockers. It shows five peak requests and the monthly output demand. The workflow is usable without Expert. |
| Normal and Expert, 2,000 seats and 500 peak requests, equivalent inputs | Both show the same result. The four-GPU RTX PRO 6000 / Qwen3.8 Flash Next INT2 example derives 83 slots and a memory lower bound of seven active replicas or 28 GPUs with zero spares. It shows the default budget exceedance and unresolved throughput and service evidence. |
| Expert, explicit fleet topology and a changed budget or spare count | The result uses the applied values. Added spares change purchase, GPU count and applicable monthly costs without increasing active capacity. Missing applicable prices leave totals unknown. |
| Default Agentic Coding, 188 then 189 seats at five peak requests | The single-deployment ranking still admits one candidate at 188 seats and none at 189. Fleet results use their own counts, budget and evidence checks. |

[API coverage](../tests/integration/test_enterprise_fleet.py) · [Matched per-replica output tests](../tests/unit/test_fleet_output_evidence.py) · [Browser coverage](../frontend/tests/enterprise-fleet.spec.ts)

## Next evidence work

The follow-up archive and public-source screen found zero eligible runs on
either arm. A Spark operator and a Google Cloud EU endpoint operator can
collect the two same-run manifests, original attempt totals and drained client
events with the common task mix. Obtain these bundles before reconciliation.
[Trace intake and operator handoff](BENCHMARK_EVIDENCE_MATRIX.md#matched-spark-and-google-cloud-eu-trace-intake)

1. **Obtain the Spark and API trace pair.** Screen available exports from a
   Spark operator and a Google Cloud EU Sonnet 5.5 endpoint operator for the
   same declared workload. The saved case has 25 seats, eight
   retained sessions and a five-request cold burst within 10 ms, with a
   127,500-token prompt, a 500-token output budget and 128,000 occupied tokens.
   The comparison needs raw client events, original attempt totals and exact
   same-run manifests for both arms. [Trace intake checklist](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)
2. **Reconcile and verify the pair.** Run the offline command on each export,
   cross-check counts and workload conditions and record the two run summaries.
   Catalog admission requires eligible data for that operating point. Extend
   calibration or ranking only when the measurements support the change.
3. **Obtain exact-artifact evaluation evidence.** The thesis now includes the
   Swiss Safe and Penkin examples. For Swiss Safe, obtain the exact runtime and
   RAM/SSD benchmark events plus task IDs, repetitions and harness settings.
   For Pi, obtain the manifest linking the evaluated BF16 merge and harness to
   the archived runs. The December evidence review also records narrower public
   Spark and Mac measurements. [Evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md#public-evidence-follow-up-2026-12-05)
4. **Reconcile the company case when inputs arrive.** Match the LiteLLM export
   and provider invoices by cohort, period and currency before calculating
   observed or avoidable spend. [Company data intake](#company-data-intake)

**Historical Phase 3 verification:** full Python native exit 0, 906 passed / 13
skipped / 3 historical xfails; 34 component tests; all 86 browser cases covered
(74 other cases + 12 final no-update visual checks). Scoped lint/format, strict
mypy, catalog/API drift and frontend types/lint/build pass. Proof:
`docs/verification/workload_phase3_2026-11-17/`. Phase 4 followed this checkpoint.

**Phase 4 checkpoint:** engine/result 0.1.7 and scenario schema 2 added task
observation matching for selected local artifacts and declared evaluation
protocols. Matching production pack and task evidence remains open. The
small-Qwen4 identity remains unresolved. [Phase 4 record](REMODELING_PHASE4_2026-11-17.md)

**Historical conversation switch, 2026-11-17:** start with
[the latest checkpoint](SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md). Default:
phase 3 implementation, then phase 4. Optional author-selected research:
[identify and review the intended small Qwen4](QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md).
Identity/release state is unresolved; no Qwen4 model was added to the catalog and
no Max task scores were transferred to a local artifact. No U task is newly closed.
Reuse completed research and 0.1.5 proof; preserve all older checkpoints as history.


**Milestone A implementation, 2026-11-17:** phases 1–2 are implemented and verified
(full Python native exit 0: 886 passed / 13 skipped / 3 historical xfails; 34
component tests, 80 no-update browser checks + 8 final no-update chart checks). See [the implementation record](REMODELING_MILESTONE_A_2026-11-17.md).
Results now expose provisional status, workload assumptions, monthly output-token
load and separate evidence/planning checks. No exact-artifact task quality,
joint-state placement or loaded SLA is inferred. Current evidence-backed ranking
is empty; missing API timings remain unknown. This delivers the reporting subset
of U-05/U-06, not their empirical completion. Start phase 3 next, then phase 4 in
bounded increments. No U task is closed; preserve all historical evidence/proof. C-085 separately
corrects rounding at the exact 36-month resale anchor; the curve and 60-month totals
are unchanged. Proof: docs/verification/remodeling_a_2026-11-17/.

The following restart notes predate the implemented Milestone A checkpoint:

**Current implementation restart, 2026-11-17:** the author is switching conversations
to implement the remodeling plan. Read
[the current handoff](REMODELING_IMPLEMENTATION_HANDOFF_2026-11-17.md) and start
Milestone A, phases 1-2 (honest output labels, assumptions and evidence status).
This supersedes starting with more U-07 placement work or producing another plan.
The handoff preserves discussion conclusions, diagnostics, exact code boundary,
proof and later dependencies. Remodeling remains unimplemented; no U task closed.

**Proposed execution plan, 2026-11-17:** see
[recommendation remodeling](REMODELING_PLAN_2026-11-17.md). It orders the work
across U-02 through U-07 around the demonstrated 25-user Spark result: fix reporting
and evidence status first, then workload/artifact identity, joint memory and loaded
capacity, then fleet integration. This is a proposal, not an implemented policy or
completion of any empirical task.

**U-07 continuation, 2026-11-17:** see the
[current handoff](SESSION_HANDOFF_2026-11-17.md) and
[cost/state scope](FLEET_COST_STATE_SCOPE_2026-11-17.md). Added opt-in `cost_fleet`
for explicit caller-selected active/spare counts and sourced USD budgets, keeping
per-replica, shared and employee costs separate. Missing applicable prices remain
unknown. Retained-state placement semantics and missing fields are documented;
placement, failure behavior, load/SLA evidence and recommendation integration remain
unfinished. Fleet/purity: 52 passed; full Python native exit 0: 880 passed /
13 skipped / 3 historical xfails (proof in `docs/verification/fleet_cost_2026-11-17/`). Existing
catalog, planner, recommendation/API/UI and empirical coverage are unchanged.
No U task closed. Preserve original archives/logs; never commit or push.

**Week-break checkpoint, 2026-11-12:** resume from
[SESSION_HANDOFF_2026-11-12.md](SESSION_HANDOFF_2026-11-12.md) and progress.md's saved
prompt. The enterprise review and bounded planner are delivered; U-07's next phase
is explicit complete-replica deployment/cost/state placement before recommendation
integration. Core empirical U-02 through U-06 and remaining U-07/U-08 gaps stay open.
Do not repeat completed reviews or passed suites merely to restart after the break.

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

**Author's hardware scope, 2026-11-12: M5 Macs only.** The 512 GB target is
**Mac Studio M5 Ultra 512 GB**. Do not add or recommend M3 Macs, acquire more M3
purchase evidence, or substitute M3 Ultra 512 GB measurements for M5 performance.
Preserve M3 results inside original source archives as historical context. Existing
M5 catalog entries stay in scope. The latest 512 GB review verifies configuration,
two US offers and qualified performance; catalog/shared-serving implementation
and the requested concurrent workload remain unfinished.

**Latest checkpoint - supplied report reviewed:**
[YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md](YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md)
and its machine-readable audit assess all twelve headline rows. The user's input
and 23 new remote files are hashed in a separate archive. Primary sources confirm
M5 Max non-MTP rates, DGX serving/concurrency, separate Mac-mini workload summaries
and Requesty production API statistics. This materially improves external evidence
coverage, while C-061 through C-064 correct supplied-report interpretations. Exact
M5 Max 5 x 128K loaded performance and artifact-specific tool quality remain absent;
original raw run identities/logs are still required for strict calibration. Coverage
stays zero comparable observations / 13 exclusions / MAPE n/a. Engine 0.1.4,
coefficients, production data and capacity policy are unchanged; no U task closed.

**Latest resume checkpoint, 2026-11-12:** read
[the run-fact continuation](U02_RUN_FACTS_CONTINUATION_2026-11-12.md). A separate
34-file archive adds twelve Qwen 27B raw llama-bench rows (including isolated
prefill), two historical harness snapshots, dataset history and three Strata
operator reports/comments with partial same-run storage inputs. All 36 raw timing
records / 108 samples reconcile with the saved source summaries. The published
history does not recover `1025283-dirty` or live MLX cache dtype; dynamic GGUF
quantization prevents uniform-bit calibration. Offload summaries lack raw manifests
and transfer/compute overlap. Coverage remains zero, 13 exclusions, MAPE n/a.
No production code/data changed or task was marked complete. The simultaneous
capacity policy and passed engine 0.1.4 verification remain settled. The next step
is original run bundles or controlled measurements as specified in the new report;
do not reacquire the saved archives. The author confirmed **no benchmark machine
is available**. A supplemental seven-response API search archive retains six 404s
and a whole-task HolmesGPT report; no comparable raw API events were acquired.
No paid calls/inference performed. These are evidence blockers, not measured failures.

Updated 2026-11-11 after the author reported that the previous handoff caused a new session to stop with "everything done".

**Restart here:** [current handoff — 2026-11-11](SESSION_HANDOFF_2026-11-11.md).

Latest continuation: [U-02 acquired primary material and diagnostics](U02_PUBLIC_EVIDENCE_ACQUISITION.md)
retains 35 hashed source files. Original run metadata remains missing and strict
coverage remains zero. The author chose **Require simultaneous capacity**; the
[U-05 policy change](PEAK_CAPACITY_POLICY.md) implements `peak_capacity`, peak-aware
rental precision selection and engine 0.1.4. New sensitivity outputs are saved
separately from the original engine 0.1.3 evidence. Final combined verification of engine 0.1.4 passed with native exit 0: 836 Python
passed, 13 skips, 3 historical xfails; 31 frontend tests, 72 no-update browser checks,
3 launcher checks. Reuse `.u02-u05-final.log` / `.u02-u05-final-exit.json`. Earlier
U-09 verification remains complete for its snapshot. The author requested a saved
handoff; resume only on a new instruction.
U-05 still needs quantized quality and loaded-serving measurements. Do not repeat
the archived acquisition or original reports without new evidence or changed inputs.
U-01/C-058 corrections and U-09 verification are complete. Resume the remaining U-02
acquisition using the existing evidence matrix, then continue U-03 through U-06.
Their evidence/modeling gaps remain open even where an audit or sensitivity report
has already been delivered. U-07/U-08 are separate follow-ups. The older handoff is
historical; do not restart U-01 or repeat passed checks just to resume.

**The broader calibration task is NOT complete.** Cost-accounting fixes and evidence-eligibility safeguards are implemented. There are still **zero comparable calibration observations**, 13 excluded observations and three historical numerical xfails. Passing software tests does not establish accurate performance predictions or reliable deployment recommendations.

The author resumed implementation on 2026-11-11. U-01 policy, regression fixes and final full Python verification are complete (819 passed, 13 skipped, 3 historical xfails); see [matching policy](BENCHMARK_MATCHING_POLICY.md). U-02 has an initial [evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md) and [HTTP probe results](evidence/benchmark_metadata_probe_2026-11-11.json), but usable independent observations remain unavailable. Do not ask the author to restate the task or announce that calibration is done.

## Core unfinished work, in execution order

The follow-up review recovered independent Spark microbenchmark samples and
paired low-bit Qwen task outcomes on the RTX 3090. The strict replay still
admits 0/12 decode and 0/1 prefill rows. The new task evidence applies to
the two reported Strata packs. Exact Mac deployment quality and tool
reliability, tier-aware DeepSeek offload validation and matched hosted service
remain open. [U-02/U-03 intake](BENCHMARK_EVIDENCE_MATRIX.md#u-02-and-u-03-benchmark-recovery-and-strict-calibration) · [U-04–U-06 findings](BENCHMARK_EVIDENCE_MATRIX.md#u-04-offload-u-05-task-quality-and-tools-and-u-06-hosted-coverage)

2026-11-11 continuation: C-058 adds output-volume matching and local-formula
applicability guards (seven failing regressions corrected; engine 0.1.3).
The [one-user sensitivity/API coverage report](ONE_USER_SENSITIVITY_AND_API_COVERAGE.md)
and its saved 11 scenarios deliver the modeled U-05 comparison and U-06 coverage
audit. Quantization-specific quality, loaded-serving latency and API measurements
remain unresolved. In particular, monthly capacity is not a peak-concurrency SLA:
the current formulas can admit a configuration with fewer KV slots than requested
peak requests. Do not interpret invariant peak sensitivity as measured invariance.
Final combined verification is complete: native exit 0, 826 Python passed, 13 skipped,
3 historical xfails; 31 frontend tests, 71 browser checks without updates, 3 launcher
checks. Evidence: `.calibration-followup-final.log` / `.calibration-followup-final-exit.json`.

- [x] **U-01: Review the new matching/eligibility implementation against the original goal.** Inspect `domain/benchmark_conditions.py`, `engines/resolver.py`, `engines/performance.py` and `services/calibration_report.py`. Determine which conditions are actually necessary for each metric and deployment. In particular, assess the universal completeness requirement, the app-specific optimized-backend flag, concurrency semantics, and the relationship between actual prompt length, formula context and configured capacity. These are review questions, not already-proven defects. Completion: document a metric-specific matching policy and add regressions for any demonstrated errors, preserving meaningful exclusions. Do not simply relax requirements to make existing records pass.

- [ ] **U-02: Recover or acquire usable benchmark evidence.** Resolve the missing MacStories KV/runtime facts where primary evidence permits; investigate the linked model-revision 404 without claiming its contents were verified. Establish the Strata decode prompt, exact build, runtime, speculative mode and protocol independently of its separate prefill observations. Keep unknowns unknown. Completion: a source-backed evidence matrix showing measured, inferred and missing facts for each observation, with explicit eligibility decisions. If a source cannot resolve a fact, record that blocker and identify the controlled measurement required; do not invent a value.

- [ ] **U-03: Perform actual independent calibration.** Build comparable resident decode and prefill observations, including the Mac configurations relevant to the recommendation. Avoid calibrating prefill against the same catalog value used by the formula. Evaluate predictions by deployment and metric with sample counts, error distributions and validation evidence separate from fitting data. Completion: a reproducible report with genuinely comparable results, numerical failures and coverage gaps; explain remaining uncertainty. The current MAPE of n/a and removal of unsuitable comparisons from MAPE do not satisfy this task. Change coefficients only when supported by evidence; retain historical discrepancy records.

- [ ] **U-04: Address offload performance modeling.** The unsafe VRAM-only fallback was removed, but no validated replacement was implemented. Obtain a matched measured path or develop a tier-aware model using supported residency, execution placement and transfer inputs. Completion: compare its predictions against independent offload observations and report deployment limits. If evidence is unavailable, retain unavailable performance and mark this task unresolved; do not declare the offload model fixed merely because unsupported predictions are suppressed.

- [ ] **U-05: Validate the one-user recommendation beyond accounting.** C-060 introduced the peak-memory rule in 0.1.4 under the chosen **Require simultaneous capacity** policy. The historical $6,143.30 INT2 result used formula performance and a model-level quality fallback. Use the 0.1.12 replay for current modeled admission. Exact INT2/INT3 artifact quality, tool reliability and loaded TTFT and throughput still need measurements at the declared workload. [Peak capacity policy and historical sensitivities](PEAK_CAPACITY_POLICY.md) · [December 6 archive](evidence/thesis_sensitivity_2026-12-06.json.gz)

- [ ] **U-06: Improve comparison coverage for APIs.** Versioned matching
  resolves loaded data for explicitly selected endpoint revisions, routes,
  service tiers and client protocols. The shipping catalog still lacks the
  matched client traces and same-run outcomes needed to compare with local
  deployment. Completion requires source-backed coverage and a clear
  distinction between missing evidence and measured threshold failure.
  [API continuation](REMODELING_PHASE6_API_2026-11-26.md)

## Explicit follow-ups, separate from the core calibration correction

The M5 Ultra follow-up reproduced completion counts and client p95s from
TensorFold's public 512 GB receipts. The oMLX evidence documents same-machine
prefix reuse in a different workload. A fleet operator can supply joint
retained-state, target INT2 load and replica-loss traces. Procurement can
request like-for-like system and fabric quotes using the itemized scope.
[Shared-serving findings](BENCHMARK_EVIDENCE_MATRIX.md#u-07-m5-ultra-shared-serving-and-retained-state) · [RTX quote scope](BENCHMARK_EVIDENCE_MATRIX.md#u-08-complete-rtx-server-and-network-quote)

- [ ] **U-07: Shared Mac serving and catalog coverage.** The fleet planner handles complete M5 replicas and prices active and spare counts. The 256 GB entry has a sourced 512 GB memory comparison and dated retail offer. A standalone shared 512 GB option still needs operating-point evidence for joint state placement, loaded service, failure recovery and routing. The Sogni run establishes a narrower four-client GLM 5.3 Flash case with different checkpoint and timing conditions. The author restricted purchase options to M5. [Modeled fleet planning](#enterprise-fleet-planning) · [Public evidence follow-up](BENCHMARK_EVIDENCE_MATRIX.md#public-evidence-follow-up-2026-12-05)

- [ ] **U-08: Other known catalog/model limitations.** The catalog now names the Kimi and Qwen publisher licenses and uses the dated German retail price for the exact 256 GB Mac Studio. Quantity and networking quotes and applicability of publisher terms to specific external service offerings remain open. [Corrections C-104 and C-105](../specs/07_DATA_CORRECTIONS.md)
  Nelpx publishes a card-only Server Edition price and requests a quote for a fully configured system. The model's existing RTX PRO 6000 watts refer to the Workstation Edition. A complete quote must identify the card edition, host, networking, quantities, tax and support. [German server configuration and quote](https://www.nelpx.de/rtx-pro-6000-server-konfigurieren-kaufen)
- [x] **U-09: Final verification of the C-058 / engine 0.1.3 snapshot.** Focused regressions passed; affected schema/API types regenerated. A single final combined `scripts/verify.py` run returned captured native exit 0: 826 Python passed, 13 skipped, 3 historical xfails; 31 frontend tests; 71 no-update browser checks; 3 launcher checks; lint/format, strict mypy, catalog validation, types/lint/build/API drift pass. No screenshots changed. Re-run appropriate checks after future substantive changes. This completes software verification for this snapshot, not U-02 through U-06 empirical/modeling work. The later C-060 / engine 0.1.4 change also has a final combined native-exit-0 result: 836 Python passed, 13 skipped, 3 historical xfails; 31 frontend tests, 72 browser checks without updates, 3 launcher checks. Logs: `.u02-u05-final.log` and `.u02-u05-final-exit.json`.

### U-07 delivered subset and next boundary (2026-11-12)

The opt-in `domain/fleet.py` / `engines/fleet.py` primitive now computes independent
complete-replica resource lower bounds with caller-declared spares. It separates
peak requests, retained sessions and aggregate output demand, preserving unknowns
and impossible zero-capacity cases. See [the explicit scope](FLEET_PLANNING_SCOPE_2026-11-12.md)
and [the new report review](ENTERPRISE_REPORT_REVIEW_2026-11-12.md). This subset has
30 focused fleet/purity passes and full Python exit 0 (858 passed / 13 skips /
3 historical xfails); it does not integrate fleets into current recommendations.
Next: define deployment/cost/state-placement semantics and acquire matched load/SLA
evidence before candidate/API/UI integration. Adaptive routing still needs task-class
and load traces, cache/retry/classifier costs and task success. Published Jev policy
source is now pinned; Julien's extension identity remains unknown. Do not reuse
AgentX session-tree counts as simultaneous resident request slots. Shared 512 GB M5
catalog/serving, exact low-bit validity and EU request-event logs remain open.

## Already completed: do not redo

- Explained the old ~$300K result: hardware was charged once; five years of 0.5 operations FTE dominated costs.
- Added the author-approved Self-managed purchase-and-electricity option and literal cost-only Cheapest preset, retaining enterprise assumptions and hard filters.
- Added prompt/execution metadata, strict evidence matching, explicit exclusions, historical observation preservation and offload fallback suppression.
- Recorded corrections C-054 through C-056, regenerated schemas/types/bibliography and preserved three historical numerical xfails.
- Verified the saved implementation: 772 Python passed, 13 calibration skips, 3 expected historical xfails; 31 frontend unit tests; 3 launcher tests. Browser coverage passed across 70 tests in the final full run plus the reviewed OOM screenshot's targeted rerun. These are software checks, not empirical calibration.

## Cost-conscious resume procedure

Read `progress.md`, `SESSION_HANDOFF_2026-11-11.md` and this file, then the matching policy, evidence matrix and sensitivity report. U-01/C-058 and U-09 are complete; continue U-02 from its concrete acquisition requirements without repeating the saved review, reports or passing checks. Reuse saved findings and logs. Do not repeat the original cost investigation, redo the UI, or rerun expensive suites without changes. If external evidence blocks one item, report the precise missing information and continue independent authorized work. Preserve staged/unrelated files and never commit or push.
