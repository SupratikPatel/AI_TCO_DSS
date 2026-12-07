# Progress — AI TCO DSS MVP

## Current Status

**Memory fit chart, 2026-12-07.** Restored one large stacked memory bar
with a GB scale and dashed usable limit. Retained state, offloaded weights
and reserved memory remain visible in their own rows when applicable.
Reviewed desktop light and mobile dark on the React dev server.
[Memory fit verification](docs/UNFINISHED_TASKS.md#verification)

**Shared M5 and RTX procurement evidence, 2026-12-07.** Recomputed the
512 GB TensorFold study's completion counts and client p95s under its short
and roughly 8K loads. Verified a separate oMLX warm-prefix observation and
recorded the retained-state, exact INT2 operating point and failover
measurements still needed. Added an itemized server and network quote scope
for the RTX purchase and fleet cases.
[M5 evidence](docs/BENCHMARK_EVIDENCE_MATRIX.md#u-07-m5-ultra-shared-serving-and-retained-state) · [RTX quote scope](docs/BENCHMARK_EVIDENCE_MATRIX.md#u-08-complete-rtx-server-and-network-quote)

Evidence verification reproduced the strict calibration CSV. Pandoc rendered
the manuscript with MathML and citeproc, including both new citations.
Checked 73 local file and section links and verified the starting SHA-256
hashes of the staged index and both dated thesis sensitivity archives.

**Company and hosted cache intake, 2026-12-07.** Confirmed the repository
ignores proposed private intake paths. The original Power BI material and
modeled output-volume scenario remain the available inputs. The LiteLLM
administrator, finance and company data owner can supply the usage export,
matched invoices and written publication scope, respectively.
[Inputs and next actions](docs/BENCHMARK_EVIDENCE_MATRIX.md#company-usage-invoice-and-hosted-cache-intake)

**Calibration and exact-pack follow-up, 2026-12-07.** Recomputed the
independent short Spark prefill and decode samples and reproduced the strict
CSV with 0/12 decode and 0/1 prefill rows eligible. The MacStories-linked
revision still returns 404. Reconciled two low-bit Strata runs on the same
50 coding tasks and documented their distinct task, tool and offload
measurements. The Mac artifact result and matched hosted coverage remain
open. [Calibration decisions](docs/BENCHMARK_EVIDENCE_MATRIX.md#u-02-and-u-03-benchmark-recovery-and-strict-calibration) · [Offload, task and hosted findings](docs/BENCHMARK_EVIDENCE_MATRIX.md#u-04-offload-u-05-task-quality-and-tools-and-u-06-hosted-coverage)

**Matched trace follow-up, 2026-12-07.** Screened the local archives first,
then separate Spark concurrency and hosted endpoint-monitoring leads. Neither
arm supplied an eligible run. The Spark operator and Google Cloud EU endpoint
operator each need to supply a manifest, original harness attempt totals and
drained events for the shared cold-burst protocol.
[Eligibility and collection inputs](docs/BENCHMARK_EVIDENCE_MATRIX.md#matched-spark-and-google-cloud-eu-trace-intake)

**Contributions, Memory fit and GPU count search, 2026-12-07.** Engine 0.1.13 separates active, reserved and retained memory budgets and reports context, single-request and peak checks independently. The contributions table aligns numeric columns in SAW and TOPSIS. Memory fit includes the modeled 512 GB M5 Ultra. The RTX PRO 6000 selectors accept exact counts from one to eight, and Ranking can search each count up to a selected ceiling. The 200-seat replay finds a two-GPU option at about $261K over five years and excludes six GPUs under the default upfront cap. [Reproduction and acceptance](docs/UNFINISHED_TASKS.md#december-7-contributions-and-memory-fit-follow-up)

Verification passed with 1,078 Python tests, 13 evidence skips and three historical expected failures. All 111 Chromium tests passed with snapshot updates disabled. The 33 frontend component tests, three launcher tests, build, frontend lint and types, scoped Ruff, strict mypy, catalog and API drift checks passed. The staged index and both dated sensitivity archives matched their original hashes. [Verification details](docs/UNFINISHED_TASKS.md#verification)

**Step 6 evidence intake, 2026-12-07.** Screened the local archives and new public Spark and hosted API leads. The public runs used different request shapes, load protocols or measurement boundaries. Zero primary Spark or API runs qualified for reconciliation. The strict offline report reproduced zero comparable decode observations out of 12 and zero prefill observations out of one. The company baseline still awaits the same-period LiteLLM export, provider invoice lines and publication permission. [Eligibility decisions](docs/THESIS_VALIDATION_PLAN_2026-12-06.md#december-7-evidence-intake) · [Thesis results](thesis/manuscript.md#51-verification) · [Company intake](docs/UNFINISHED_TASKS.md#company-data-intake)

**Landing page, 2026-12-07.** The five executive metric icons open short explanations. The info icon on the provisional candidate card holds the evidence warning and applied workload, deployment, overlap and arrival assumptions. Hovering away dismisses the popups. Keyboard activation and touch taps also open them. The React and TypeScript frontend uses `npm run dev`. The user-level Streamlit skill was removed and the repo instructions point to the active launcher.

The KPI ribbon loads after a scenario is applied. The production startup JavaScript measured 492,309 gzipped bytes against the 512,000-byte budget. Reviewed the popups in Vite at 1,440 and 390 CSS pixels. All 107 Chromium cases passed on the final build with snapshot updates disabled after refreshing 55 affected references. All 34 component tests, three launcher tests, frontend type and lint checks and OpenAPI drift passed.

The final Python run passed with 1,064 passes, 13 evidence skips and three historical expected failures. The first run's warm recommendation median was 657 ms while frontend checks were active. The rerun passed the 500 ms check before Chromium started. The staged index and both dated sensitivity archives matched their original hashes.

**Thesis software corrections, 2026-12-06.** Engine 0.1.12 includes the resale credit in hybrid budget checks, ranking and projection. Saved results carry the effective engine parameters used for audit. Hosted API estimates select the applicable prompt tier or report unknown cost when evidence is missing. The 21-case replay preserved the admitted alternatives, raw ranked criteria and the SAW and TOPSIS rankings. All cases still lack an evidence-backed recommendation. [December 6 sensitivity archive](docs/evidence/thesis_sensitivity_2026-12-06.json.gz) · [Validation plan](docs/THESIS_VALIDATION_PLAN_2026-12-06.md)

Final verification recorded 1,064 Python passes, 13 evidence skips and three historical expected failures. All 105 Chromium cases passed in a single run after refreshing the eight audit images for the workstation formula. The 34 component tests, three launcher tests, production build, frontend lint and types, OpenAPI drift, catalog validation and strict mypy passed. The five-sample isolated warm recommendation median was 276 ms. A concurrent verification run recorded 507 ms against the 500 ms target. Ruff checks and formatting pass for source, scripts and tests. Repository-wide Ruff still reports 41 lint findings in the three archived November 12 derivation scripts for enterprise routing, the 512 GB Mac and the v1.1 user report.

**Workstation output capacity, 2026-12-06.** The TCO engine now bounds per-seat workstation output by the team-wide peak and models an even spread of requests across purchased machines. The 25-seat, one-request Mac Studio case fell from 2,505.79 to 100.23 tok/s. At 40 calls per seat per day it fails monthly output capacity. At 20 calls it still fits. Across the 21 archived thesis scenarios, admissions and ranks matched the archive. Some rejected candidates gained a monthly capacity failure, and three cases reordered existing fleet options. [Peak capacity policy](docs/PEAK_CAPACITY_POLICY.md#legacy-workstation-monthly-output-correction) · [Thesis validation plan](docs/THESIS_VALIDATION_PLAN_2026-12-06.md)

Step 1 verification passed with 1,054 Python passes, 13 skips and three expected failures using a fresh `--basetemp`. All 74 focused TCO tests and all 33 handoff checks passed. The isolated 500 ms warm recommendation test passed before and after the change. Scoped Ruff, formatting and mypy checks passed. The staged index and the December 5 archive retained their original hashes.

**Review baseline, before the December 6 corrections.** The 21 saved cases reproduced exactly on the reviewed checkout. The review identified the workstation output, hybrid resale, saved settings and long-prompt pricing defects addressed in 0.1.12. Two review runs exceeded the 500 ms warm recommendation target. [Validation results](docs/THESIS_VALIDATION_PLAN_2026-12-06.md#december-6-software-results)

**GPU purchase comparison, 2026-12-06.** Ranking shows the upfront price, five-year cost, usable memory, modeled request slots and estimated output rate for a larger matching GPU purchase excluded solely by the CapEx cap. Its preview reruns the applied workload with only that cap raised. A second action opens the fleet planner for independent replicas. At 200 seats and 35 peak requests, the eight-card GLM INT2 configuration ranks second at a $142,912 cap. [Ranking workflow](docs/UNFINISHED_TASKS.md#ui-bug-triage)

All 105 Chromium tests passed with the configured single worker and screenshot updates disabled. The 34 frontend component tests, production build, type checks and lint passed. The Python suite reported 1,051 passes, 13 skips and three expected failures. The staged-index checksum matched the starting value.

**Local scenario loading, 2026-12-05.** **Load local scenario** validates the selected JSON and applies the returned scenario in Expert mode. Ranking and the fleet planner show modeled employee seats independently of peak requests and retained sessions. Switching to Normal asks for confirmation before replacing the imported assumptions with defaults. The [company frontend handoff](docs/UNFINISHED_TASKS.md#company-frontend-handoff) describes the workflow.

The local browser reproduced both seat controls and the private output-volume sensitivity, including the modeled monthly output, three cost equivalents and the applied fleet request. Public fixtures use synthetic inputs. The company-wide LiteLLM export, matched invoices and publication permission are still pending.

Verification on 2026-12-06 passed with 1,051 Python tests, 13 skips and three expected failures. All 103 Chromium cases passed with snapshot updates disabled. The 34 frontend component tests, three launcher tests, frontend build, lint, type checks, OpenAPI type check and catalog validation passed. The staged-index checksum matched the starting value.

**Company billing follow-up, 2026-12-05.** Confirmed the November reporting year, corrected the private spend reference and reconciled updated tier and model views. The private baseline records the provider billing and individual key-cap setup, the model-cost gap and refreshed break-even thresholds. The LiteLLM workload export, invoice details and publication permission are pending. See C-106.

**Backlog continuation, 2026-12-05.** Completed the 21-case [thesis sensitivity study](thesis/manuscript.md#53-scenario-sensitivity) with both SAW and TOPSIS. Preserved the [case inputs, rankings and evidence status](docs/evidence/thesis_sensitivity_2026-12-05.json.gz). Added the Swiss Safe and Penkin examples to the manuscript and reviewed narrower public Spark, Mac and cache observations. Strict calibration screened all 13 existing observations and found zero comparable rows. [Public evidence follow-up](docs/BENCHMARK_EVIDENCE_MATRIX.md#public-evidence-follow-up-2026-12-05)

Corrected the Kimi K3.1-Pro and Qwen3.8 Flash Next license labels. Apple's German offer for the exact 256 GB Mac Studio is EUR 12,429. At the catalog exchange rate the eight-Mac hardware subtotal is USD 111,015.83, above the default purchase cap. The private company comparison uses the refreshed catalog price. See C-104 and C-105. Full Python verification passed with 1,051 passes, 13 skips and three expected failures. Chromium covered 99 passes in the full replay and one passing targeted replay after updating two desktop screenshots. Catalog validation, API type drift and manuscript rendering passed. The [pending tasks](docs/UNFINISHED_TASKS.md) record the remaining measurement, billing and supplier inputs.

**Company and manuscript review, 2026-12-05.** Recomputed the private Power BI reconciliation and verified the saved schema-2 scenario through validation, sizing and evaluation. Updated the manuscript's company evaluation protocol and recorded the remaining work in the [thesis paper TODOs](docs/UNFINISHED_TASKS.md#thesis-paper-todos). Reproduced the draft's Spark memory and enterprise fleet results and verified 19 rendered bibliography entries and 34 repository links. The independent Python run passed with 1,047 passes, 13 skips and three expected failures. The later private follow-up confirmed the reporting year. The matching invoice, LiteLLM export and thesis publication permission remain open.

**Company baseline, 2026-12-05.** The private reconciliation and provisional November spend reference are in `reports/company_dss_baseline_2026-12-05.txt`. The separate `reports/company_dss_scenario_2026-12-05.json` is a schema-2 output-volume sensitivity. The local validate, size and evaluate endpoints accepted it. See C-103 and the [company data intake](docs/UNFINISHED_TASKS.md#company-data-intake). The matching spend scope, LiteLLM workload and publication permission are pending.

The private baseline also records conditional deployment costs and break-even thresholds against avoidable spend. The DSS returned no evidence-backed recommendation for the provisional scenario.

Verification covered the reconciliation arithmetic, scenario endpoints and staged-index checksum. The full Python suite passed with 1,047 passes, 13 skips and three expected failures.

**Thesis evidence, 2026-12-05.** Reviewed the supplied posts on Qwen3.8-27B NVFP4 QAD, GLM-5.3-Flash Flare cold start and Requesty prompt-cache reads. Checked exact checkpoint file sizes and provider documentation, regenerated the thesis bibliography and recorded C-101/C-102. The [manuscript draft](thesis/manuscript.md) incorporates the three cases. [Evidence review](docs/BENCHMARK_EVIDENCE_MATRIX.md#quantized-checkpoints-cold-start-and-prompt-cache-expiry-2026-12-05)

Verification covered 1,047 Python passes, 13 skips and three expected failures. Bibliography and citation checks, schema export and catalog validation passed.

**Ranking and fleet triage, 2026-12-05.** Aligned numeric headings with their values in SAW and TOPSIS and exposed the applied context, cache and monthly output assumptions in the selected candidate evidence. Reproduced the 500-seat Agentic Coding cutoff at 83/84 peak requests. Ranking now shows modeled fleets when a single purchased deployment fails even if a rental remains in the table. The 84-request comparison includes one eight-GPU Blackwell or two four-GPU replicas at $142,912 in hardware, and two Hetzner GEX430 packages at $490,230.59 in catalog rent and setup over 60 months. Full fleet prices and loaded serving remain unresolved. [UI bug triage](docs/UNFINISHED_TASKS.md#ui-bug-triage)

Verification passed with 1,047 Python tests, 13 skips and three expected failures, 100 Chromium cases and 34 frontend component tests. The fleet checks include Normal and Expert parity, stale responses, the 1/7/8 Mac cases, the 512 GB comparison and the 188/189-seat cutoff. Catalog validation, mypy, scoped Ruff, frontend lint, types, build and generated API checks passed. Scenario schema 2 and the starting staged-index hash were verified.

**Fleet capacity correction, 2026-12-05.** The GLM 5.3 Flash FP16 latent cache component uses 1.441792 GB per full 128,000-token request. On the 256 GB Mac Studio, the modeled 95.38 GB cache pool gives an upper bound of 66 such contexts per replica. Ranking and the planner now distribute the declared peak across replicas, check monthly output, and price the count being evaluated. At 2,000 seats and 500 simultaneous requests, eight 256 GB Macs are the first fleet to meet both modeled constraints. The original hardware estimate was $84,845.07 using the seed price, since replaced by C-105. The 512 GB option has a sourced memory comparison and still needs matching serving evidence. [Fleet calculation](docs/UNFINISHED_TASKS.md#mac-studio-fleet-calculation)

Verification covered 1,045 passing Python cases across the full run and its documentation recheck, with 13 skips and three expected failures. Chromium covered 95 passing cases across the full replay and an isolated audit retry. All 34 component tests, three launcher tests, source lint, mypy, catalog validation and schema checks passed. The audit and self-managed screenshots were refreshed after reviewing the formula label and GLM capacity changes.

**Enterprise recommendations, 2026-11-27.** Ranking in Normal and Expert evaluates complete local replicas against the applied workload. The peak is editable in both modes and defaults to five. For the 2,000-seat, 500-request reference case, seven active four-GPU replicas are the memory lower bound. The $500,192 hardware estimate exceeds the $100,000 one-time budget. Monthly output sizing requires matched successful throughput at the proposed replica load. The current catalog leaves that bound unresolved. [Workflow and acceptance](docs/UNFINISHED_TASKS.md#enterprise-recommendations-in-normal-and-expert)

The full Python run passed with 1,025 passes, 13 evidence skips and three historical expected failures. Frontend verification covered 34 component tests and all 94 Chromium cases, including the two 2,000-seat workflows, mode switches, delayed responses, spare counts and the 188/189-seat cutoff. Visual checks covered both themes and mobile and desktop widths. Schema exports, generated API types, strict mypy, source lint and catalog validation passed.

The replay with snapshot updates disabled passed 93 cases on its first run. The remaining mobile accounting screenshot passed with all nine accounting cases after its test waited for scenario evaluation before scrolling. The accounting baselines were preserved. Repository-wide Ruff includes pre-existing findings in archived evidence scripts.

**Modeled enterprise fleet planning, 2026-11-26:** the React view carries the
applied scenario from an empty recommendation into `POST /api/v1/fleet`.
For 2,000 employee seats, 500 peak requests and eight retained sessions,
Qwen3.8 Flash Next INT2 on four RTX PRO 6000 GPUs gives 83 modeled request
slots per replica. The memory bound is seven active replicas and 28 GPUs
with zero spares. Ideal balance rounds up to 72 peak requests per replica.
The cost form prices an explicit active count and spares. A catalog hardware
estimate can flag a budget exceedance while complete totals remain unknown.
Retained-state placement, loaded service, task quality and failover still
need evidence. Agentic Coding retains the 188/189-seat cutoff. See the
[fleet workflow and limits](docs/UNFINISHED_TASKS.md#enterprise-fleet-planning).

Verification passed with 1,010 Python tests, 13 evidence skips and three
historical expected failures. All 34 frontend component tests passed. Browser
coverage includes 87 passes in the full run and two passing rechecks on the
final build after the mobile layout fix. No snapshots were updated. Strict
mypy, scoped Ruff, catalog validation, frontend lint, types and build, and
OpenAPI drift checks passed. The staged index and evidence archive hashes
matched their starting values.

**Enterprise capacity reproduction, 2026-11-26:** engine 0.1.11 admits one
default Agentic Coding candidate at 188 seats and none at 189. The default
peak stays at five requests. The last candidate crosses its modeled monthly
token limit. Before the fleet panel was added, a standalone calculation gave
a memory-only bound of seven four-GPU replicas for 2,000 seats and 500 peak
requests. Loaded capacity remained unresolved.
[Reproduction and scope](docs/ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md#current-188-seat-cutoff-and-2000-seat-fleet-case)

**Thesis evidence, 2026-11-26:** ingested the Swiss Safe two-GPU DeepSeek case
and Penkin's resident-agent rental sensitivity in the thesis references. The
pinned Swiss Safe cards clarify active generation throughput and the revised
quality count. Silicon Data's dated rates reproduce all five server rents.
See [thesis evaluation notes](thesis/thesis_notes.md#case-studies-for-the-evaluation-design)
and C-098/C-099. The [evidence matrix](docs/BENCHMARK_EVIDENCE_MATRIX.md#swiss-safe-and-penkin-evidence-2026-11-26)
records the scope and remaining run facts. The Phase 6 trace pair is still open.

**Phase 6 trace intake, 2026-11-26:** the offline JSONL reconciler derives
successful output throughput, client p95 TTFT and attempt outcomes from a
drained run. Synthetic Spark and API traces verify the denominator, timing
cohort, retry and timeout accounting. Google documents the Sonnet 5.5 EU
multi-region route. Eligible paired primary traces are still missing.
See the [trace format and evidence review](docs/REMODELING_PHASE6_TRACES_2026-11-26.md)
and the [intake restart](docs/START_NEXT_SESSION_2026-11-26_PHASE6_TRACES.txt).
The full Python suite passed with 1,003 passes, 13 skips and three historical
expected failures. Ruff, strict mypy and catalog validation passed. The staged
index and all 265 archived evidence files matched their starting checksums.

**Phase 6 versioned API evidence, 2026-11-26:** engine/result 0.1.11 and
scenario schema 2 match a commercial endpoint to its declared revision,
provider, region, service tier, route, gateway and offered load. A matched
run supplies successful throughput, client p95 and terminal counts.
Public sources establish API endpoint leads and narrower Spark observations.
The paired same-run traces remain missing. See C-097, the
[API record](docs/REMODELING_PHASE6_API_2026-11-26.md) and the
[trace restart](docs/START_NEXT_SESSION_2026-11-26_PHASE6_TRACES.txt).
Python verification across passing groups totals 977 passes, 13 evidence
skips and three historical expected failures. The 500 ms timing check passed
in isolation after an initial 539 ms median. All 34 frontend component tests
and the catalog and type checks passed. The staged index checksum matched.

**Phase 6 loaded service, 2026-11-26:** engine/result 0.1.10 matches an exact
single-node artifact and runtime to a declared offered load. Scenario schema
remains 2. The matched run tracks successful output throughput, per-request
decode, p95 TTFT and terminal outcomes separately. A matched p95 can answer the
declared latency threshold. Overall loaded service remains unknown. Synthetic
regressions reuse the five-request Spark case. The primary run facts are still
missing. See C-096, the [Phase 6 record](docs/REMODELING_PHASE6_2026-11-26.md)
and the [evidence restart](docs/START_NEXT_SESSION_2026-11-26_PHASE6_EVIDENCE.txt).
Full Python verification reports 959 passes, 13 evidence skips and three
historical expected failures. All 34 frontend component tests, catalog
validation, OpenAPI type drift, frontend type checking, strict mypy and scoped
Ruff checks passed. The staged index matched its original SHA-256.

**Phase 5 single-device joint memory, 2026-11-26:** engine/result 0.1.9 and
scenario schema 2 add an opt-in planning check for one DGX Spark. It counts
peak-active and parked KV and workspaces once per distinct session in one pool.
The saved 25-seat case models 106.77 GB of 115.2 GB with overlap five and
external workspaces, or 138.77 GB with those workspaces in the pool. The latter
excludes the Spark INT2 candidate under the declared assumptions. Joint
residency and loaded-service evidence remain unknown. See C-095 and the
[Phase 5 record](docs/REMODELING_PHASE5_2026-11-26.md).
Clean verification covers 931 Python passes, 13 evidence skips, 3 historical
expected failures, 34 component passes and all 87 browser cases without snapshot
updates. Resume with the [Phase 6 prompt](docs/START_NEXT_SESSION_2026-11-26_PHASE6.txt).

**Phase 4 Pi evidence pass, 2026-11-26:** reconciled 560 task rows from eight
published Pi runs. The paired thinking-off results are 20/51 to 33/51 on
SWE-bench Pro hard-51 and 34/86 to 48/86 on Terminal-Bench 2.1. The four-way
Terminal-Bench comparison uses 83 tasks. The publisher confirms BF16 vLLM
serving and attributes the earlier SWE-bench scores to a tunnel outage and
subsequent reruns. Trials with version metadata identify Pi 1.5.2. A serving
manifest linking the published runs to exact input revisions and the deployed
merge remains the catalog blocker. See C-094 and the
[run audit](docs/REMODELING_PHASE4_2026-11-17.md#pi-adapter-run-evidence-2026-11-26).

**Analytical batching correction, 2026-11-26:** engine/result 0.1.8 uses
the minimum of declared peak requests, resident memory slots and the existing
batch cap across nodes. Scenario schema remains 2. The saved 25-seat Spark INT2
case uses five streams and reports 65.4% modeled monthly token load, with
198.953 aggregate TPS and 126,056,646 modeled monthly capacity tokens. Its eight
retained sessions, 82.5M demand and deployment costs are unchanged. Matched
measurements still take precedence. The default recommendation now admits
26 candidates instead of 35 because nine fall below its modeled users-served
threshold. See C-091 and the [batching checkpoint](docs/START_NEXT_SESSION_2026-11-26.txt).

The browser verification covers all 86 cases across the initial run and
no-update rechecks of the affected cases, including the eight Spark layouts.
All 34 frontend component tests pass. Scoped Ruff and formatting, mypy,
catalog validation, OpenAPI type drift, and frontend types, lint and build pass.
The refreshed live snapshots retain the previous versions in the staged index.
Python coverage totals 920 passes across the full run and two targeted reruns,
with 13 evidence skips and 3 historical xfails. The full run measured a 538 ms
median during browser verification and had collected the earlier evidence
digest before the final source update. Both affected tests passed in the
isolated rerun with the original 500 ms threshold and final evidence digest.

**Video evidence, 2026-11-26:** YT-23 and YT-24 are recorded in specs 01, 03,
04 and 06 with pinned publisher cards and separate demo leads. C-092/C-093
record the scope of the published comparisons and corrections to the proposed
memory rung. The new seed entries and schema values are research candidates.

**Evidence and thesis references, 2026-11-26:** reviewed the Qwen3.8-27B Pi
adapter and Taalas HC1 posts against primary sources. The Pi adapter is a lead
for a pinned, harness-specific Phase 4 case. HC1 illustrates a fixed-model
deployment class for future evaluation. The earlier Surogate case and both
new leads are cited in `thesis/literature.bib` and `thesis/thesis_notes.md`.
The generated catalog bibliography is sourced from `data/sources.json`.
The three internal bibliography links resolve, and 78 thesis, continuity and
contract checks pass, including the previously failing bibliography check.
See the [phase 4 evidence review](docs/REMODELING_PHASE4_2026-11-17.md)
and C-089/C-090.

**Phase 4 continuation, 2026-11-22:** engine/result 0.1.7 attaches task
observations when a selected local catalog artifact and a declared task evaluation
match exactly. Fixed the first increment's regression for legacy performance
observations with omitted artifact fields. Current planning and task verdicts
retain their evidence boundaries. The 8× RTX 5090 LinkedIn post matches the
archived Surogate case and is relevant to joint memory and loaded service.
Verification across Python groups: 917 passes, 13 evidence skips, 3 historical
xfails and one unrelated, pre-existing bibliography validation failure. Five
browser behavior checks pass against a fresh backend.
See [the phase 4 record](docs/REMODELING_PHASE4_2026-11-17.md) and C-088.

**Phase 4 bounded increment, 2026-11-17:** benchmark conditions can now carry
distinct artifact and pack revisions; task evaluation records retain evaluation
version, harness, sample/repetition counts and success/error counts. Validation
requires run-linked task evidence to name an exact artifact revision, and model-level
reference quality resolution skips these artifact task records. Existing catalog
rows remain unchanged because none has run-linked artifact identity/count evidence.
No exact-artifact verdict, new catalog observation or ranking/calibration policy was
added. Focused affected verification: 70 tests, strict mypy, API type drift, catalog
validation, and scoped lint/format pass. See
[the phase 4 record](docs/REMODELING_PHASE4_2026-11-17.md) and C-087. Phase 4
continues with sourced artifact profiles and exact-match quality resolution.

**Phase 3 continuation, 2026-11-17:** researched the intended small Qwen4 first;
its exact identity/release is still unresolved, so no catalog specifications were
invented. Implemented explicit workload/deployment semantics, scenario schema 2
and engine/result 0.1.6. Legacy imports preserve prior behavior; shared-server
ownership is independent of enterprise/self-managed costs. Retained overlap,
occupied prompt, token quantiles, arrival descriptors and TTFT statistic are explicit.
Dedicated and fleet calculations were gated at this checkpoint. Scalar timing
cannot satisfy a percentile target. See
[the phase 3 record](docs/REMODELING_PHASE3_2026-11-17.md) for scope, proof and limits.
Full Python native exit 0: 906 passed / 13 evidence skips / 3 historical xfails.
Static/type/build checks and 34 component tests pass. All 86 browser cases are
covered: 74 unchanged cases from the full run plus 12 final no-update visual
checks after reviewed baseline/hover corrections. Proof is in
`docs/verification/workload_phase3_2026-11-17/`. Phase 4 continues; see the bounded
artifact/task-evidence contract increment below.
Preserve all earlier Milestone A/evidence proof,
staging, logs and unknowns. No paid inference, rentals, weights, commit or push.


**Conversation-switch checkpoint, 2026-11-17:** the author requested saved context
and a restart prompt after the verified Milestone A implementation. Read
[the latest checkpoint](docs/SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md), which
supersedes historical instructions to start phases 1-2. Default next work is phase 3;
optional author-selected research is the intended small Qwen4 model, whose identity
is unresolved. A bounded primary-source identity check is saved in
[the Qwen note](docs/QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md); this is not a full
research review or catalog import. Current code/proof is unchanged. The checkpoint
updates active continuity documents only, preserving their prior bytes in
`docs/verification/session_checkpoint_2026-11-17_milestone_a/`. Reuse the 886-pass
proof and 34 component / 80 browser + 8 final chart checks; rerun affected checks
only after new implementation. Existing staging, archives, logs and unknowns remain.
No commit, push, background research, paid inference, rental or weight download.


**Milestone A verified, 2026-11-17:** implemented
remodeling phases 1–2, engine/result version 0.1.5. The rank-one card now says
Provisional modeled candidate; Modeled monthly token load discloses output demand,
capacity, active hours and measured/formula origin. Workload assumptions and the
ten-formula-stream/five-declared-peak mismatch are visible. Requirement evidence
separates conditional planning checks from met/unmet/unknown support; model-level
quality cannot validate quantized task success. Current service evidence remains
insufficient, with no evidence-backed ranking. Missing API timing is unknown while
existing exclusions, costs, formulas, precision choices and rank order are preserved.
See docs/REMODELING_MILESTONE_A_2026-11-17.md and C-084. Verification also exposed
C-085, corrected by directly evaluating the specified 36-month resale anchor to
avoid floating-point cancellation; the curve and 60-month totals are unchanged.
Full Python native exit 0: 886 passed / 13 skipped / 3 historical xfails.
Scoped Ruff/format, strict mypy, catalog validation and API type drift pass; frontend
types/lint/build and 34 component tests pass. Full browser: 80 no-update passes,
plus 8 final no-update chart checks after the last label correction. The original
58 visual baselines are archived with hashes; affected live baselines are updated.
Proof: docs/verification/remodeling_a_2026-11-17/. Strict calibration stays zero
comparable observations / 13 exclusions / MAPE n/a. Existing staging, fleet work,
archives and unknowns are preserved; no empirical task closed, commit or push.

**New-conversation implementation handoff, 2026-11-17:** the author requested saved
context and a prompt to implement the remodeling plan in a new conversation.
Read [the current implementation handoff](docs/REMODELING_IMPLEMENTATION_HANDOFF_2026-11-17.md)
and follow the Next Session Prompt below. Start Milestone A, phases 1-2; do not
produce another plan or restart completed fleet/evidence work. The full discussion,
25-user/37% diagnostic, quantization-quality limitations and verified code boundary
are saved. Handoff preparation changes documentation only; no remodeling code,
new quality threshold, commit or push. The existing 880-pass proof is reused.

**Proposed remodeling plan, 2026-11-17:** the author's follow-up questions exposed
misleading utilization/quality interpretation in the 25-user Spark INT2 result.
[The saved plan](docs/REMODELING_PLAN_2026-11-17.md) prioritizes honest labels and
evidence status, then explicit workload/artifacts, joint memory, matched loaded
capacity and finally fleet integration. This is planning only; no new policy,
production behavior or test result changes. The U-07 implementation below remains
the latest verified code boundary.

**U-07 continuation, 2026-11-17:** resumed from the saved boundary; see
[the current handoff](docs/SESSION_HANDOFF_2026-11-17.md) and
[cost/state scope](docs/FLEET_COST_STATE_SCOPE_2026-11-17.md). Added opt-in pure
`cost_fleet` for caller-selected complete active/spare replicas and sourced USD
budgets, separating replica, shared and employee costs. Applicable missing prices
stay unknown. State-placement semantics and evidence requirements are documented;
joint placement, failure recovery, loaded SLA and recommendation integration remain
unfinished. Fleet/purity: 52 passed; scoped Ruff/format and strict mypy pass.
Full Python: native exit 0, 880 passed / 13 skipped / 3 historical xfails;
proof: docs/verification/fleet_cost_2026-11-17/. Original planner, catalog, coefficients,
recommendation/API/UI and engine 0.1.4 policy are unchanged. Strict coverage remains
zero / 13 exclusions / MAPE n/a. No U task closed. Old evidence/logs are preserved;
no refactor, history rewrite, commit or push. The prior push-alert identity is unknown.

**Week-break checkpoint, 2026-11-12:** the author requested a clean restart point
before a week away. Read [the current handoff](docs/SESSION_HANDOFF_2026-11-12.md)
on return and follow the updated Next Session Prompt below. Substantive work stops
here until resumed. The detailed suggested commit message and standalone restart
prompt are saved in docs/COMMIT_MESSAGE_2026-11-12.txt and
docs/START_NEXT_SESSION_2026-11-12.txt. Verification proof has versioned byte-preserved
copies in docs/verification/session_checkpoint_2026-11-12/; original logs remain.
Existing staging and unrelated files are preserved. No commit, push or scheduled
background work. The checkpoint updates documentation and proof only.

**Latest enterprise report / implementation checkpoint, 2026-11-12:** read
[the new review](docs/ENTERPRISE_REPORT_REVIEW_2026-11-12.md) and
[the bounded fleet scope](docs/FLEET_PLANNING_SCOPE_2026-11-12.md).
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
[enterprise scale and routing analysis](docs/ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md)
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
[M5 Ultra 512 GB evidence review](docs/M5_ULTRA_512GB_EVIDENCE_REVIEW_2026-11-12.md)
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
[v1.1 evidence review](docs/YOUTUBE_EVIDENCE_REPORT_V11_REVIEW_2026-11-12.md)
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


**Author's Mac scope - 2026-11-12:** M5 Macs only. The 512 GB target is Mac Studio M5 Ultra 512 GB; M3 stays historical source context and cannot validate M5 performance. Existing Mac catalog entries already use M5. The 512 GB M5 configuration, price and relevant measurements remain to be verified; shared-serving implementation remains separately scoped. This records the author's generation choice without changing production data, capacity policy or coefficients.

**Current restart checkpoint - supplied report review, 2026-11-12:** read **docs/YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md** after the saved handoff/backlog. Preserved the supplied ai_deployment_benchmark_evidence_report.md byte-for-byte and acquired 23 primary remote files in docs/evidence/user_report_review_2026-11-12/. All twelve headline rows are assessed in review_audit.json. Confirmed M5 Max non-MTP rates, DGX concurrency and serving results, distinct Mac-mini workload summaries and Requesty production API statistics. C-061 through C-064 correct supplied-report timing, memory, repetition and KV-pool attributions. These findings improve qualified external evidence; they do not establish exact Max five-request / 128K latency or INT2/INT3 tool quality. Original execution identities/raw logs remain missing, strict coverage stays zero / 13 exclusions / MAPE n/a. No production data, coefficients, code or capacity policy changed; engine 0.1.4 verification is reused. The author confirmed no benchmark machine is available. Preserve all staged/unrelated files, prior archives and logs; never commit or push.

**Earlier 2026-11-12 acquisition checkpoint:** resumed U-02 from the saved evidence gaps; see **docs/U02_RUN_FACTS_CONTINUATION_2026-11-12.md** after the 2026-11-11 handoff and unfinished backlog. Added 34 newly acquired hashed primary files in a separate archive: 24 Qwen 27B raw llama-bench logs, published dataset history/two earlier harness snapshots, exact-tag timer source and three Strata operator issue/comment bundles. Twelve source rows / 36 raw timing records / 108 samples reconcile. Independent cold-prefill timing is now established for these dynamic-GGUF runs, but uniform-bit calibration remains unsupported. Published history does not recover the dirty harness/live MLX dtype. Same-run offload bytes/waits provide component evidence, not a validated end-to-end model. Strict coverage remains zero, 13 exclusions, MAPE n/a; no coefficients or production observations changed. Simultaneous capacity remains settled; engine 0.1.4 and its final verification are reused. Original manifests/raw traces or controlled measurements are the next dependency; the author confirmed no benchmark machine is available. A supplemental seven-response API search archive adds no comparable request-event logs. No paid calls or inference run. Preserve both archives, all staged/unrelated work and logs; never commit or push.

**Historical 2026-11-11 restart checkpoint:** read **docs/SESSION_HANDOFF_2026-11-11.md** and **docs/UNFINISHED_TASKS.md**, then **docs/U02_PUBLIC_EVIDENCE_ACQUISITION.md** and **docs/PEAK_CAPACITY_POLICY.md**. U-02 now has 35 archived primary files and six conditional resident diagnostics, but no newly admitted strict observations. Do not repeat acquisition of those files or the old revision probes without new information. The author chose simultaneous resident peak capacity; C-060 implements the new filter and rental precision selection, engine **0.1.4**. Final combined verification passed with native exit 0: 836 Python passed, 13 skips, 3 historical xfails; 31 frontend tests, 72 no-update browser checks, 3 launcher checks. Reuse `.u02-u05-final.log` / `.u02-u05-final-exit.json`. The author requested this saved handoff; stop work until a new resume instruction. U-01/C-058 and the earlier engine 0.1.3 U-09 result remain complete historical work. Empirical U-02 through U-06 gaps remain open. Preserve staged/unrelated work; never commit or push.

**2026-11-11 resumed U-02 and author-approved U-05 policy:** archived new independent operator data, model configuration/header and runtime source, plus Strata raw request logs, with retrieval metadata and hashes. Original MacStories/DeepSeek unknowns remain unresolved; strict coverage is still zero comparable observations, 13 exclusions, MAPE n/a. Six Qwen 27B diagnostics are conditional, not strict admission or coefficient fitting. C-059 records actual Strata output counts differing from its headline. Author selected **Require simultaneous capacity**; new peak_capacity filter rejects insufficient resident slots independently of monthly utilization, applies through hybrid components, and rental selection retains a peak-fitting precision. Seven regressions failed before correction; focused decision/review checks: 52 passed. New 11-case results preserve the historical engine 0.1.3 report separately. Baseline INT2 Max remains $6,143.30; context 256K / peak ten switches to DGX Spark, $8,330.83. Loaded latency and INT2/INT3 quality remain unknown. Final combined verification passed with native exit 0: 836 Python passed, 13 skipped, 3 historical xfails; 31 frontend tests, 72 browser checks without snapshot updates, 3 launcher checks. Lint/format, strict mypy, catalog validation, frontend types/lint/build and API drift pass. Proof: `.u02-u05-final.log` and `.u02-u05-final-exit.json`. Relevant work is staged; unrelated files and earlier staging are preserved. No commit or push.

**2026-11-11 C-058 fixes and U-09 verification complete; empirical calibration remains UNFINISHED.** Seven new regressions reproduced contradictory output hints and unsupported local calibration predictions before correction. Decode/aggregate matching now uses workload-generated output tokens, including thinking/tokenizer effects. Calibration explicitly reports API-only models, prompts beyond model limits and configurations the current sizing model cannot represent. A sizing exclusion is a model limitation, not measured failure. Engine version is 0.1.3; affected schema/API types regenerated. Focus: 226 passed, 13 skips, 3 xfails. Final single combined `scripts/verify.py` run: **native exit 0; 826 Python passed, 13 skipped, 3 historical xfailed; 31 frontend tests; 71 browser checks without snapshot updates; 3 launcher checks**. Lint/format, strict mypy, catalog validation, frontend types/lint/build and API drift all pass. Logs: .calibration-followup-final.log and .calibration-followup-final-exit.json. The preceding combined run also passed all checks, but PowerShell's stderr redirection reported a shell error; the final subprocess capture records native exit 0 explicitly. No coefficients or empirical records changed.

**U-05/U-06 analysis delivered:** docs/ONE_USER_SENSITIVITY_AND_API_COVERAGE.md and its machine-readable evidence preserve 11 complete scenarios, engine parameters and catalog fingerprint. All 11 reproduce their winner, exact cost and admissible count. The $6,143.30 Max INT2 option has an equally priced INT3 alternative; tighter latency or more retained agents changes the modeled winner. Quality remains model-level; the peak-load/queueing gap is explicit (some admitted configurations have fewer KV slots than requested peak requests). All four API models lack performance evidence; missing evidence is distinguished from measured failure. U-02/U-03/U-04/U-05/U-06 remain open for their unresolved evidence/modeling work. U-09 is complete for this software snapshot. Development server restored with direct node scripts/dev.mjs (tool session 26682, observed API PID 10320); API health ok and frontend HTTP 200 at 5173/8000. Reinspect processes on resume. Earlier background-launch request was policy-rejected; the direct supervised launcher succeeded. No browser tab control. Relevant changes staged, unrelated work preserved; no commit or push.

**2026-11-11 U-01 complete; independent calibration remains UNFINISHED.** See docs/BENCHMARK_MATCHING_POLICY.md and C-057. Implemented metric-specific matching; removed the app-only backend evidence gate and disabled-drafter configuration requirement; corrected duplicate measured-prefill backend penalties in TTFT/TCO eviction wait, wrong-prompt TTFT selection, ordinary TTFT reuse during eviction and contradictory prompt/capacity acceptance. Regressions reproduced errors before fixes. Focused checks: **220 passed, 13 evidence skips, 3 historical xfails**. Final full Python: **819 passed, 13 skipped, 3 xfailed, zero failures/errors**, exit 0 in 244.43 s (.u01-python.log). An earlier run had three continuity-document gate failures (816 passed); wording/file-order fixes passed all 33 continuity checks before this successful full rerun. Tests were not weakened. Ruff/format, strict mypy, catalog validation, API type drift and diff checks pass. No contracts, schemas, empirical observations, coefficients or frontend code changed. Browser/combined verification was not rerun; U-09 remains open.

**U-02 evidence audit started:** docs/BENCHMARK_EVIDENCE_MATRIX.md covers all 13 observations and concrete acquisition requirements. Model repository/API return 200 while the article-linked exact revision API returns 404; unauthenticated probe results are saved under docs/evidence/. Current revision was not substituted. Original KV/runtime manifests and Strata decode-specific settings remain unavailable. Coverage stays zero comparable rows, 13 exclusions and MAPE n/a. U-02 through U-09 remain open; software correctness is not empirical validation. New .u01-python*.log diagnostics are retained alongside prior artifacts. Relevant changes staged; existing staged/unrelated work preserved. No commit or push.

**2026-11-11 clarification: substantive work is UNFINISHED.** The cost fixes and benchmark-eligibility safeguards are implemented, but independent calibration, validated offload performance and evidence-backed recommendation validation are not complete. There are zero comparable calibration observations; passing software tests does not resolve that gap. Read **docs/UNFINISHED_TASKS.md**, which is the authoritative actionable backlog (U-01 through U-09). The current request updates documentation only. When the author resumes, start U-01 and continue the original calibration task rather than announcing everything is done. The previous handoff's "housekeeping only" wording is superseded.

**Paused at the author's request (2026-11-10):** one-user cost/ranking fixes and benchmark eligibility implementation are saved. Read **docs/SESSION_HANDOFF_2026-11-10.md** first on resume, then docs/CALIBRATION_AND_COST_REVIEW.md. Do not repeat the investigation or rerun passed checks without new changes. Self-managed purchase-plus-power option is implemented and authorized; Cheapest is cost-only after filters. One-user modeled Mac result: $6,143.30 over five years. Benchmark evidence is preserved with explicit exclusions; no coefficients tuned. Final full Python: **772 passed, 13 calibration eligibility skips, 3 historical diagnostic xfails, zero failures/errors**. Frontend: 31 unit tests; all 71 browser cases passed across the final 70-pass full run plus reviewed OOM-baseline targeted rerun; 3 launcher checks. Lint/types/build/catalog checks pass. No claim of a single subsequent combined verifier exit-0 run. Development server restored on 5173/8000; Comet control denied, so live user tab was not set. Relevant changes staged; prior staged/unrelated untracked work preserved. No commit or push. Temporary logs and QA sheets retained; exact restart point is in the handoff.


**Benchmark evidence review (2026-11-10):** reviewed the author-supplied inference_benchmark_verification.md and preserved it under docs/evidence/. Direct YouTube fetching was throttled; checked the original MacStories benchmark and Strata maintainer documentation instead. C-051-C-053 record contradictions in hardware attribution, exact context/protocol and disk-size interpretation. See docs/BENCHMARK_VERIFICATION_REVIEW.md. This is an evidence review only: benchmark data, formulas and existing xfails remain unchanged pending metadata/protocol matching; no implementation tests rerun.


**Revolut bibliography update (2026-11-10):** registered the primary conference talk as REVOLUT-AIE-2026 and the supplied LinkedIn post as REVOLUT-LINKEDIN-DEVO in data/sources.json, regenerated thesis/references.bib (77 entries), and added citation keys to docs/REVOLUT_CASE_STUDY.md. Access dates and evidence limits are recorded; the rental estimate remains unverified commentary. Catalog validation passes; full pytest: 750 passed, 3 existing calibration xfailed. Reference files staged; no commit or push.


**Post-MVP code review follow-up complete (2026-11-10):** author authorized fixes and recommendation UX review. Scope: domain inputs/results/scenario, decision filters/ranking/candidates, performance/TCO engines, scenario/audit services, React controls/hooks/ranking/KPIs, regression tests/generated schemas/types, documentation and browser baselines. Fixes include explicit first submission, performance scoring capped at targets with Expert override, 60-month budget, context limits, reference-latency parity, active-hours/backend corrections, eligible hybrid anchor, formula provenance and catalog fingerprint checks. No new empirical benchmark or price claims are introduced. Verification: 750 Python passed / 3 existing calibration xfailed; 31 frontend tests; 70 Chromium checks against reviewed snapshots without updates; 3 launcher/production checks. Ruff/format, mypy, catalog validation, typecheck/lint/build/type drift pass. The combined run initially caught one test-format issue and a transient Plotly annotation screenshot mismatch; formatting was corrected, the targeted screenshot passed unchanged, and a complete browser rerun passed all 70. No claim of a subsequent combined exit-0 run. See docs/RECOMMENDATION_REVIEW.md, docs/REVOLUT_CASE_STUDY.md and frontend/REVIEW_FIXES.md. Relevant files staged; no commit/push. Independent calibration, API measurements, verified networking quotes and custom-license representation remain open evidence/model work. Historical MVP status below remains the baseline.


**TCO accounting follow-up complete (2026-11-09):** fixed the author-reported cost-matrix explanation gaps. Each Calculated button opens the simulator anchor's equation, substituted USD inputs, result and source provenance/access dates, with explicit assumption labels. Cash/economic monthly subtotals, zero-cost reasons, resale deduction and accurate before/after labeling, Baseline C definition/60-month cost, savings, existing break-even and original FX now accompany the table. The low-utilization warning is neutral and percentage-formatted (C-044); 4.7% utilization is no longer presented as proof that APIs are cheaper. No numerical formula, catalog, domain contract, ranking or export change. The typed TCO API adds explanation metadata while every original projection field remains equal to the Python service output.

Final combined `uv run python scripts/verify.py` exits **0**: **739 Python passed, 3 calibration xfailed; 30 frontend tests; 69 Chromium checks; 3 separate launcher/production checks**. Ruff/format, strict mypy, catalog validation, typecheck/lint/build/types:check pass. Both themes at 1280/1440/768/390 CSS px are browser-verified: eight new calculation captures plus eight deliberately refreshed TCO captures are reviewed; the final full browser run passes without further updates. Numerical, currency/FX retention, selection/audit/export and simulator-independence regressions pass. See `frontend/ACCOUNTING_REVIEW.md`. Relevant changes are staged; unrelated staged/untracked work is preserved. No commit or push; calibration refinement and .kiro relocation remain deferred.

**Task 13 complete (2026-11-09):** React/FastAPI is the sole product UI. Same-origin production serves the built Vite app and API, validates missing builds, preserves API/asset 404s and applies explicit cache headers. Both checkout launchers start the web stack. Streamlit adapter/session-state/config/dependency and four AppTest cases are retired after first separating the mixed TCO test; 105 TCO/performance/UI checks passed before retirement. Pure chart/theme/formatting references and every numerical regression remain. No numerical engine, contract, catalog, React component/style or screenshot baseline changed.

One combined `uv run python scripts/verify.py` now runs all Python/API/frontend/browser checks, continues to report all failed stages and runs launcher tests after browser servers stop. Final combined result: **733 passed, 3 calibration xfailed; 28 frontend tests; 60 Chromium checks; 3 launcher/production-process checks; ruff/format, strict mypy, catalog validation, typecheck/lint/build/types:check all pass**. Browser acceptance runs the actual production build in both themes at 1280/1440/768/390 CSS px against reviewed baselines without updates. Ten concurrent real scenarios and API clients equal sequential results exactly, shared catalog is unchanged, 100 generated recommendation determinism cases pass, and five warm recommendations meet median <500 ms. Two browser contexts preserve independent scenario/currency state and initial ranking meets the local <5 s budget. Initial JavaScript is 1.46 MB raw /480 KB gzip; explicit growth budgets retain and quantify Vite's size advisory.

A fresh export of the staged Git index, with no .venv/node_modules/dist, passes locked uv/npm installation, build, type drift and all launcher/production-process tests. CI installs locked dependencies on Windows/Python 3.12/Node 22 and runs the combined verifier; remote Actions execution awaits the author's commit/push. See `frontend/TASK13_REVIEW.md`, README and the eight extension seams in spec 00. No commit or push. All relevant Task 13 files are staged; unrelated untracked work remains untouched.

During this session separate author work restored/staged the thesis notes and literature bibliography and marked Tasks 8-12 done. Those files/status changes are preserved; the current full suite confirms the earlier missing-document gate is resolved. This session did not create or modify those thesis files or weaken their tests. Numerical calibration refinement (C-035-C-040) and .kiro relocation remain deferred.

**Thesis notes and completion gate:** At the author's request, created `thesis/thesis_notes.md` as a sourced working draft and `thesis/literature.bib` with linked academic references. The notes distinguish verified implementation, historical test results, assumptions and proposed research/evaluation; they are not a finished thesis. The existing generated `thesis/references.bib` and unrelated untracked work were preserved. `uv run python scripts/verify.py` now passes: **731 passed, 3 calibration xfailed**, with ruff/format, strict mypy and catalog validation passing. All 11 thesis-specific checks pass. The missing-file completion gate is resolved; Tasks 8-12 and their final verification subtasks can now be marked done. No commit or push. Task 13 is next.

**Task 12 is functionally implemented:** the collapsed selected-candidate audit drawer shares ranking selection and resets to rank one for each successful scenario result. It displays actual Python sizing/performance/TCO traces, input units, all five performance value origins, deduplicated source references with field provenance/access dates and assumption badges, and six-decimal FX metadata. Rental/hybrid accounting is traced separately from retained local TCO, including rental RAM per node and hybrid component results. The Python engines, domain contracts, catalog and Streamlit remain unchanged.

JSON downloads validate and serialize the exact displayed `ScenarioResult` in USD. One deterministic CSV ZIP contains all ranking rows/six criteria/method score/paired ranks plus exactly 60 timeline rows and all seven series, converted in Python with the result's original FX rate and active display currency in monetary headers. The scenario timeline anchor is identified separately from independent simulator projections. Pending, failed or ranking-error scenarios cannot export retained results; valid empty JSON remains exportable, and CSV requires a complete timeline. Audit requests and downloads cancel on obsolete results; a test-first regression also fixes busy controls after currency cancellation.

Task 12 final verification: **59 Chromium checks**, **28 frontend tests**, typecheck/lint/build/types:check and separate launcher startup/proxy/cleanup all pass. Browser acceptance covers both themes at 1280/1440/768/390 CSS px, actual JSON/ZIP downloads, reciprocal selection, empty/error states, delayed audit responses and cancellation of obsolete downloads. All eight new audit screenshots and the affected shared footer screenshots are reviewed; the final browser run passes without updating snapshots. Eleven new Python audit/export tests include exact engine-trace/API parity, all deployment accounting types, USD/EUR CSV values, TOPSIS scores and a generated real-service JSON round-trip property. `uv run python scripts/verify.py` passes ruff/format, strict mypy and catalog validation; full suite: **728 passed, 3 calibration xfailed, 3 failures solely from missing thesis/thesis_notes.md and thesis/literature.bib**. Test-first failures were observed before implementation. See `frontend/TASK12_REVIEW.md` and `frontend/audit-comparison.html`.

The user explicitly authorized Task 12 despite the unrelated completion gate. Tasks 8-12 and their final gate subtasks remain administratively in progress under Project Rule 8. The missing thesis files were not fabricated, and their tests were left unchanged. Next implementation is Task 13, requiring author authorization while that gate remains unresolved. No commit or push. Relevant Task 12 changes are staged alongside the preserved earlier work; unrelated untracked work remains untouched. The Task 8-11 summaries below are retained as historical context.

**Task 11 is functionally implemented:** a shared five-card rank-one KPI ribbon, two-decimal USD/EUR presentation, complete C-004 chart semantics, explicit compliance/OOM/eviction and missing-data states, keyboard navigation and responsive light/dark layouts. No financial, sizing or ranking calculations moved out of Python; no API/domain/catalog or Streamlit code changed. Independent memory/TCO panels retain their inputs/results and original projection FX rates.

Task 11 verification: **48 Chromium checks**, **25 frontend tests**, typecheck/lint/build/types:check and separate launcher startup/proxy/cleanup all pass. Python/API presentation parity focus: **13 passed**. `uv run python scripts/verify.py` passes ruff/format, strict mypy and catalog validation; full suite: **717 passed, 3 calibration xfailed, 3 failures solely from missing thesis/thesis_notes.md and thesis/literature.bib**. The new test-first suite covers KPI states, monetary precision, chart series/palette/thresholds, keyboard/contrast at all target widths and reciprocal simulator independence. See `frontend/TASK11_REVIEW.md` and `frontend/presentation-comparison.html`. All 37 shared screenshot baselines are refreshed and reviewed; prior Task 8-10 behavior remains covered. A first relocation-test failure caused by concurrent snapshot writes disappears with files held steady; its tests and the original missing-thesis tests are unchanged.

The user explicitly authorized Task 11 despite the unrelated completion gate. Tasks 8-11 remain administratively in progress under Project Rule 8; do not invent thesis files or weaken tests. Next implementation: Task 12, audit and JSON/CSV ZIP export, subject to author authorization while the gate remains unresolved. No commit or push. Only relevant changes are staged; unrelated untracked work is preserved.

**Task 10 is functionally implemented and verified:** Python TOPSIS vector normalization, worst-observed missing-value imputation, distances/closeness, deterministic ties and paired SAW/TOPSIS ranks; complete Expert controls with catalog preset initialization, validated raw weights, method selection and FX overrides. Normal mode preserves use case/users/preset and ignores all Expert inputs. Validation and calculation responses cannot overwrite newer edits or mode transitions. No Streamlit code, catalog data or domain contracts changed.

Default TOPSIS uses the same **36 admissible / 637 rejected** candidates as SAW. RTX Pro 6000 Blackwell 96 GB x1 + Qwen 3.8 Flash Next INT2 leads with closeness **0.758** (SAW rank 9); the existing SAW leader remains unchanged. The API exposes preset weights through `/options`; TypeScript types are regenerated. Display currency never submits calculations or changes USD ranking/break-even. A valid FX override legitimately recalculates EUR-derived USD costs; retained TCO projections keep the rate associated with their successful request.

Task 10 validation: **38 Chromium checks**, including both themes at 1280/1440/768/390 CSS px and inline validation, plus nine frontend component/helper checks, typecheck/lint/build/types:check and separate launcher startup/proxy/cleanup pass. Independent NumPy reference and dominance properties pass. Focused TOPSIS/property/service/API checks: **34 passed**. `uv run python scripts/verify.py tests/unit/test_topsis.py` passes its focus, ruff/format, strict mypy and catalog validation; full suite: **713 passed, 3 calibration xfailed, 3 failures solely from the same missing thesis/thesis_notes.md and thesis/literature.bib**. See `frontend/TASK10_REVIEW.md`, `frontend/expert-comparison.html` and ten new browser screenshots. The existing Normal/memory/TCO screenshot baselines are unchanged.

The user explicitly authorized Task 10 implementation despite the unrelated completion gate, superseding the old Task 9 stopping point. Tasks 8-10 stay administratively in progress under Project Rule 8; Task 10.1-10.4 are done and 10.5 retains only that gate. **Task 11 presentation implementation follows below in the current session summary.** Audit/export remains Task 12. No commit or push was made; relevant changes are staged and unrelated untracked files are preserved.

Task 9 implementation is complete: deterministic candidates, all nine hard filters with complete rejection reasons, measured-first quality/fallback ratios, six-criterion SAW, explanations, recommend/evaluate services and FastAPI routes, and the actual Stitch Ranking screen with working Normal-mode controls. Python remains the numerical authority. Default inputs yield 36 admissible / 637 rejected candidates; the leading option is RTX Pro 6000 Blackwell 96 GB x4 + DeepSeek V4.1 Flash INT4 (SAW 0.817 rounded). TOPSIS is now implemented by Task 10 above.

The hybrid contract gap is resolved with explicit context/endpoint facts and component evaluations, with local utilization recomputed at the local demand share (C-042). Rental host RAM is divided per node only when constructing the sizing input, preserving the server total and keeping hardware configurations distinct in the local cache (C-043). The request explicitly authorizes the necessary extension to `domain/results.py` and three generated result schemas.

Task 9 validation: focused Python/API tests, SAW property tests, recursive contract round trips, strict mypy, ruff/format, catalog validation, frontend type/lint/build, seven component tests, OpenAPI drift and launcher startup/proxy/cleanup pass. Browser evidence covers both themes at 1280/1440/768/390 CSS px, real controls, all rejection reasons, empty/server/loading states, delayed stale responses and independent memory inputs. See `frontend/TASK9_REVIEW.md` and `frontend/ranking-comparison.html`. **Final verification:** `uv run python scripts/verify.py tests/unit/test_decision.py tests/integration/test_service_end_to_end.py` passes all 49 focused tests, ruff/format, strict mypy and catalog validation; its full suite reports **703 passed, 3 calibration xfailed, 3 failures solely from missing thesis/thesis_notes.md and thesis/literature.bib**. All **23 Chromium flows/screenshots**, seven component tests, frontend type/lint/build, OpenAPI drift and launcher checks pass. Five warm recommend calls have median **0.247 s**. The unrelated missing-thesis gate is retained without changing its tests.

Windows shortcut: double-click `run.bat` to sync Python dependencies, install web dependencies on first use, start the React UI/API and open the browser. Keep its console open; Ctrl+C stops both services. Updated at the author's request on 2026-11-08; launcher startup/proxy/cleanup verification passes.

Tasks 1–7 remain complete. **Task 8's React/TypeScript + Vite/Tailwind/shadcn foundation and FastAPI size/TCO vertical slice are implemented and visually verified.** Root `npm run dev` starts Vite at 127.0.0.1:5173 and Python at 127.0.0.1:8000, proxies API calls and terminates both children. Python remains the numerical authority; the existing rental/hybrid/timeline implementation is reused unchanged.

All twelve canonical Stitch screens have local HTML and screenshot exports, design-system JSON, a resource/dimension manifest and implementation tokens under `design/stitch/`. Real Chromium screenshots cover ranking/memory/TCO in both themes at 1280/1440/768/390 CSS px, plus loading/catalog-error/OOM states. See `design/stitch/REVIEW.md`, `comparison.html` and the Task 9 frontend review. The UI includes separate memory/TCO controls, real charts/tables, display-only EUR, validated scenario edits, stale-request protection, retained last-valid simulator results and explicit loading/error/infeasible states. Final chart/KPI polish and audit/downloads remain Tasks 11–12; production serving/CI and Streamlit retirement remain Task 13.

Task 8 verification: API/service parity and errors pass; frontend type/lint/build, generated-type drift, five component/state tests, browser flows/screenshots and launcher startup/proxy/cleanup pass. Python ruff/format, strict mypy and catalog validation pass. The required verification helper reaches the full suite: **652 passed, 3 calibration xfailed, 3 failed solely because thesis/thesis_notes.md and thesis/literature.bib are missing**. The three historical relocation failures caused by the already-approved web notices were resolved with an exact amendment whitelist that still compares the remaining original content. Unrelated thesis files/tests are preserved and not newly staged.

**Historical administrative completion gate (resolved in Task 13):** Tasks 8/9/10/11 and subtasks 8.6/9.6/10.5/11.5 remain `in-progress` under CLAUDE.md Project Rule 8 (full pytest must have zero failures). No functional acceptance work remains for these implemented slices. Do not invent thesis documents or weaken their tests to satisfy the gate. Once the author restores those documents or explicitly changes that gate, rerun verification and close their administrative gates; the next implementation task is Task 12. Numerical-calibration issues and .kiro relocation remain deferred.

Open points for the author from Task 7: Req 22.3 limits H_active to 730 h while the Workload_Profile allows 744 h, so profiles above 730 h get no on-premise TCO (C-038, requirement change proposal). `TcoInput` lacks `SizingOptions`, so the target context is derived from the sizing result and the eviction wait time ignores β_backend (C-039); Baseline C does not list the gateway-fee source id because the baseline inputs carry the fee as a float (C-040); both have contract change proposals. No hardware item has a cabling kit, so multi-node CapEx has no switch cost. Task 9 now resolves quality, risk and popularity for generated `project_tco` candidates. During the demo one cold server start logged a plotly/pandas "partially initialized module" error in the unchanged View 1 chart; it did not reproduce on a second cold start or in three fresh sessions.

Task 6 summary: Task 6 added the measured-first resolver (`engines/resolver.py`, `select_benchmark`), the Performance_Engine (`engines/performance.py`: `compute_performance`, `compute_api_performance`, `delta_ctx`), a δ_ctx breakpoint check in `settings.py`, the Calibration_Report CLI (`services/calibration_report.py`, console script `ai-tco-calibrate`, writes `reports/calibration.csv`), the first decode and prefill Benchmark_Records (`data/benchmarks/decode.json` with 6 records, `prefill.json` with 1 record, all from the spec 06 YouTube summaries, tier `community`) and the performance table of the View 1 card. `size` now returns `PerformanceResult` for feasible pairings and the AA v5 `QualityScore`. Demo checked with a headless app through the agent API: Mac mini M5 Pro 64GB + Qwen 3.8-27B INT4 at 8 192 tokens shows decode 14.7 tok/s `measured (YT-18)`, prefill 1,200 tok/s, TTFT 20.0 s and effective TPS 13.6 tok/s `formula`, and the bar label "AA v5 20.1". `uv run ai-tco-calibrate` prints decode: 6 records, MAPE 252.0 % (dominated by the offload record C-036; the other five are 5.1 % to 59.3 %), prefill: 1 record, MAPE 0.0 % (circular, C-037). Three calibration cases are expected failures with ledger ids C-035 (Flash Next on M5 Ultra, 2 records) and C-036 (DeepSeek INT2 on Strata). After Task 6 the full suite had 512 passing tests and 3 xfailed.

Open points for the author from Task 6: the benchmark values come from the spec 06 summaries of the videos (not re-watched); unstated contexts are stored as 8,192 tokens and unstated precisions as INT4 (C-037, Assumptions). The gpt-oss-120b Strix Halo records (YT-02 46 TPS, YT-06 51.1 TPS) are not stored because an out-of-scope MVP test deletes that model from a data copy (C-037). Multi-node and speculative-decoding measurements cannot be stored until `BenchmarkRecord` gets `nodes` and `speculative_mode` fields (contract change proposal in C-037).

Task 5 summary: Task 5 added the Workload_Engine (`engines/workload.py`), the Sizing_Engine (`engines/sizing.py`), workload loading for other files (`load_workload(path)` in both repositories and as a Service_Layer function), the `size` service, and the View 1 tab with the memory-fit Simulator_Card (`ui/cards.py`, `@st.fragment`), the pure chart factory `memory_fit_figure` (`ui/charts.py`) and the Okabe-Ito constants (`ui/theme.py`). Demo checked with AppTest and a headless app through the agent API: Mac Studio M5 Max 128GB + Qwen 3.8 Flash Next INT4 at 8 192 tokens is infeasible against 103.04 GB usable (shortfall 10.3 GB) and shows `sudo sysctl iogpu.wired_limit_mb=117760`; with the Mac override the usable line moves to 115.00 GB and the pairing fits (U_max 7). Req 16.6 deviations are 0.04 GB and 0.00 GB (below 1.0 GB, no ledger entry). The design's tiered-offload pool formula contradicted Req 18.6 and was replaced (ledger C-034). After Task 5 the full suite had 424 passing tests.

Task 4 summary: Task 4 replaced the seed subset with the curated MVP catalog: 9 hardware files, 12 model files (8 open-weights, 4 commercial API), 14 quality Benchmark_Records, 6 EU rentals and updated reference data. Values were fetched on 2026-11-07 from vendor pages (NVIDIA, Apple, AMD, Anthropic, OpenAI, Google), Hugging Face model cards and `config.json`, Unsloth GGUF file sizes, the OpenRouter models API and rankings, Artificial Analysis (AA v5.0.1), Hetzner, Nebius, Fireworks, ECB and PwC tax summaries; `data/sources.json` now has 75 entries. Values without a web source (most hardware street prices, Apple configured prices, salaries, recruiting delays, some idle watts) stay `SPEC-03` / `assumption` and are listed in ledger C-032. The Validate_CLI has new MVP completeness rules (on by default only for the repository `data/` root, `--mvp` / `--no-mvp` to force), quality-score range checks, preset rules and popularity rules. At the user's request the rentals include other EU providers (Hetzner GEX131, Nebius RTX PRO 6000 and 8× H100, Fireworks 8× H100 Frankfurt); Deutsche Telekom, OVHcloud and Scaleway were researched but not added (ledger C-031). The start page therefore shows "Catalog: 9 hardware, 12 models, 6 rentals" instead of the "2 rentals" of the tasks.md demo. Open points for the author: the German employer tax ignores contribution ceilings (C-019), and Gemma 4 12B, gpt-oss-120b and Gemini 3.1 Pro have no quality score, so they fail every Quality_Floor (C-025). After Task 4 the full suite had 324 passing tests.

## Task Status
| Task | Title | Status | Completed |
|---|---|---|---|
| 1 | Bootstrap toolchain and session artefacts | done | 2026-11-07 |
| 1.1 | Write failing tests for repository layout and toolchain | done | 2026-11-07 |
| 1.2 | Write failing tests for session artefacts | done | 2026-11-07 |
| 1.3 | Write failing tests for the spec relocation script | done | 2026-11-07 |
| 1.4 | Write the offline guard, hypothesis profile and placeholder smoke test | done | 2026-11-07 |
| 1.5 | Create `pyproject.toml` and `uv.lock` with uv | done | 2026-11-07 |
| 1.6 | Create the package skeleton and placeholder Dashboard | done | 2026-11-07 |
| 1.7 | Create `scripts/verify.py`, `scripts/relocate_specs.py` and README commands | done | 2026-11-07 |
| 1.8 | Append Project Rules to `CLAUDE.md` and create the steering file | done | 2026-11-07 |
| 1.9 | Create the Corrections_Ledger `specs/07_DATA_CORRECTIONS.md` | done | 2026-11-07 |
| 1.10 | Create `progress.md` | done | 2026-11-07 |
| 1.11 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 2 | Domain contracts and schema export | done | 2026-11-07 |
| 2.1 | Write failing unit tests for the contracts | done | 2026-11-07 |
| 2.2 | Write failing tests for the schema export | done | 2026-11-07 |
| 2.3 | Write property test for contract JSON round trip | done | 2026-11-07 |
| 2.4 | Write property test for FX round trip | done | 2026-11-07 |
| 2.5 | Implement domain base, enums, errors and money helpers | done | 2026-11-07 |
| 2.6 | Implement catalog and scenario contracts and `EngineParameters` | done | 2026-11-07 |
| 2.7 | Implement result, input and request contracts | done | 2026-11-07 |
| 2.8 | Implement the schema export command | done | 2026-11-07 |
| 2.9 | Record contract deviations in the ledger | done | 2026-11-07 |
| 2.10 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 3 | Catalog repository, Validate_CLI, seed subset and Dashboard skeleton | done | 2026-11-07 |
| 3.1 | Create the minimal fixture catalog and write failing Validate_CLI tests | done | 2026-11-07 |
| 3.2 | Write failing repository tests | done | 2026-11-07 |
| 3.3 | Write failing import-boundary tests | done | 2026-11-07 |
| 3.4 | Extend the smoke and layout tests | done | 2026-11-07 |
| 3.5 | Write property test for provenance coverage | done | 2026-11-07 |
| 3.6 | Write property test for validator fault reporting | done | 2026-11-07 |
| 3.7 | Write property test for repository FX conversion | done | 2026-11-07 |
| 3.8 | Implement catalog loading and FX conversion | done | 2026-11-07 |
| 3.9 | Implement the Validate_CLI | done | 2026-11-07 |
| 3.10 | Implement the repositories | done | 2026-11-07 |
| 3.11 | Write the seed data subset | done | 2026-11-07 |
| 3.12 | Implement `catalog_overview` and the Dashboard skeleton | done | 2026-11-07 |
| 3.13 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 4 | Curated MVP catalog with web-verified values | done | 2026-11-07 |
| 4.1 | Write failing MVP catalog tests | done | 2026-11-07 |
| 4.2 | Write failing reference data tests | done | 2026-11-07 |
| 4.3 | Write property test for preset and popularity validation | done | 2026-11-07 |
| 4.4 | Add MVP completeness, preset and popularity rules to the Validate_CLI | done | 2026-11-07 |
| 4.5 | Web-verify and write the nine hardware files | done | 2026-11-07 |
| 4.6 | Web-verify and write the eight open-weights model files and quality records | done | 2026-11-07 |
| 4.7 | Web-verify and write the four commercial API model files | done | 2026-11-07 |
| 4.8 | Web-verify and write the reference data | done | 2026-11-07 |
| 4.9 | Update the Corrections_Ledger for the curated data | done | 2026-11-07 |
| 4.10 | Checkpoint and progress update: Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 5 | Workload and Sizing engines, `size` service and View 1 card | done | 2026-11-07 |
| 5.1 | Write failing Workload_Engine tests | done | 2026-11-07 |
| 5.2 | Write failing Sizing_Engine tests | done | 2026-11-07 |
| 5.3 | Write failing engine purity tests | done | 2026-11-07 |
| 5.4 | Write failing View 1 chart tests | done | 2026-11-07 |
| 5.5 | Write property test for workload formulas | done | 2026-11-07 |
| 5.6 | Write property test for workload monotonicity | done | 2026-11-07 |
| 5.7 | Write property test for usable memory by architecture | done | 2026-11-07 |
| 5.8 | Write property test for the Mac default-split trap | done | 2026-11-07 |
| 5.9 | Write property test for weight and KV-per-token formulas | done | 2026-11-07 |
| 5.10 | Write property test for KV pool, concurrency and OOM | done | 2026-11-07 |
| 5.11 | Write property test for memory breakdown and eviction flag | done | 2026-11-07 |
| 5.12 | Write property test for memory monotonicity | done | 2026-11-07 |
| 5.13 | Write property test for node-count handling | done | 2026-11-07 |
| 5.14 | Write property test for quality, license and context flags | done | 2026-11-07 |
| 5.15 | Write property test for View 1 chart structure | done | 2026-11-07 |
| 5.16 | Implement the Workload_Engine and workload loading | done | 2026-11-07 |
| 5.17 | Implement the Sizing_Engine | done | 2026-11-07 |
| 5.18 | Implement the `size` service | done | 2026-11-07 |
| 5.19 | Implement the View 1 chart and card | done | 2026-11-07 |
| 5.20 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 6 | Performance engine, measured-first resolver and calibration | done | 2026-11-07 |
| 6.1 | Write failing Performance_Engine tests | done | 2026-11-07 |
| 6.2 | Write failing settings tests | done | 2026-11-07 |
| 6.3 | Write failing calibration tests and report tests | done | 2026-11-07 |
| 6.4 | Write property test for the measured-first resolver | done | 2026-11-07 |
| 6.5 | Write property test for performance formulas | done | 2026-11-07 |
| 6.6 | Write property test for decode monotonicity in bandwidth | done | 2026-11-07 |
| 6.7 | Write property test for the MoE dual-parameter law | done | 2026-11-07 |
| 6.8 | Write property test for the context degradation curve | done | 2026-11-07 |
| 6.9 | Write property test for latency invariants | done | 2026-11-07 |
| 6.10 | Write property test for calibration outcome classification | done | 2026-11-07 |
| 6.11 | Write property test for the calibration report builder | done | 2026-11-07 |
| 6.12 | Implement the measured-first resolver and settings checks | done | 2026-11-07 |
| 6.13 | Implement the Performance_Engine | done | 2026-11-07 |
| 6.14 | Implement the Calibration_Report CLI | done | 2026-11-07 |
| 6.15 | Extend the `size` service and View 1 card with performance | done | 2026-11-07 |
| 6.16 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 7 | TCO engine, utilization, Baselines A–D and `project_tco` | done | 2026-11-07 |
| 7.1 | Write failing TCO_Engine tests | done | 2026-11-07 |
| 7.2 | Write failing Baseline_Engine tests | done | 2026-11-07 |
| 7.3 | Write failing service validation test for edited reference data | done | 2026-11-07 |
| 7.4 | Write property test for on-premise cost components | done | 2026-11-07 |
| 7.5 | Write property test for the resale curve | done | 2026-11-07 |
| 7.6 | Write property test for TCO monotonicity | done | 2026-11-07 |
| 7.7 | Write property test for the utilization formula | done | 2026-11-07 |
| 7.8 | Write property test for utilization classification and viability badge | done | 2026-11-07 |
| 7.9 | Write property test for baseline formulas | done | 2026-11-07 |
| 7.10 | Write property test for Baseline C versus Baseline B | done | 2026-11-07 |
| 7.11 | Write property test for baselines growing with users | done | 2026-11-07 |
| 7.12 | Implement the TCO_Engine | done | 2026-11-07 |
| 7.13 | Implement Baselines A–D | done | 2026-11-07 |
| 7.14 | Implement `project_tco` and the View 2 cost table | done | 2026-11-07 |
| 7.15 | Update progress.md (Task Status, Current Status, Changelog, Next Step, Next Session Prompt for the next task) and run the verification command | done | 2026-11-07 |
| 8 | Stitch web foundation, FastAPI boundary and size/TCO vertical slice | done | 2026-11-09 |
| 8.1 | Export canonical Stitch assets and record a screen manifest and design tokens | done | 2026-11-08 |
| 8.2 | Write failing API parity, error and web interaction tests | done | 2026-11-08 |
| 8.3 | Implement FastAPI catalog, default-workload, size and TCO endpoints with OpenAPI types | done | 2026-11-08 |
| 8.4 | Implement React shell, scenario controls and real memory/TCO panels matching Stitch | done | 2026-11-08 |
| 8.5 | Implement root npm run dev orchestration and frontend type/build/component/browser checks | done | 2026-11-08 |
| 8.6 | Run browser reference comparisons, verify Python and web checks, update progress and next prompt | done | 2026-11-09 |
| 9 | Decision engine (SAW), use cases, presets and Normal-mode web recommendations | done | 2026-11-09 |
| 9.1 | Write failing candidate, filter, quality, SAW and service tests | done | 2026-11-08 |
| 9.2 | Implement quality resolution, candidate enumeration and all hard filters | done | 2026-11-08 |
| 9.3 | Implement criterion normalization, ranking and explanations | done | 2026-11-08 |
| 9.4 | Expose recommend/evaluate through FastAPI and generate client types | done | 2026-11-08 |
| 9.5 | Build the Stitch ranking tab and Normal-mode flow with real result states | done | 2026-11-08 |
| 9.6 | Verify Python/API/frontend/browser checks and update progress | done | 2026-11-09 |
| 10 | TOPSIS, Expert web controls and FX override | done | 2026-11-09 |
| 10.1 | Write failing TOPSIS and Expert interaction tests | done | 2026-11-08 |
| 10.2 | Implement TOPSIS and service/API pass-through | done | 2026-11-08 |
| 10.3 | Implement Expert panels, weights and validated FX inputs | done | 2026-11-08 |
| 10.4 | Verify mode transitions, stale-response handling and currency invariants | done | 2026-11-08 |
| 10.5 | Run all applicable checks and update progress | done | 2026-11-09 |
| 11 | Web KPI ribbon, chart semantics, responsive themes and accessibility | done | 2026-11-09 |
| 11.1 | Write interaction tests for KPI, theme, missing-data and currency states | done | 2026-11-08 |
| 11.2 | Complete shared KPI and display formatting components | done | 2026-11-08 |
| 11.3 | Complete chart styles and independent simulator state | done | 2026-11-08 |
| 11.4 | Verify responsive layout, keyboard access, contrast and loading/empty/error states against Stitch | done | 2026-11-08 |
| 11.5 | Record browser evidence and update progress | done | 2026-11-09 |
| 12 | Web audit drawer and JSON/CSV export | done | 2026-11-09 |
| 12.1 | Write failing audit-selection, source and export round-trip tests | done | 2026-11-09 |
| 12.2 | Implement audit result transport and drawer contents | done | 2026-11-09 |
| 12.3 | Implement JSON and display-currency CSV ZIP exports | done | 2026-11-09 |
| 12.4 | Verify browser downloads, empty states and selected-candidate behavior | done | 2026-11-09 |
| 12.5 | Run checks and update progress | done | 2026-11-09 |
| 13 | Web cutover, concurrency, performance, CI and documentation | done | 2026-11-09 |
| 13.1 | Write concurrency, performance, launcher and build/serving tests | done | 2026-11-09 |
| 13.2 | Add combined Python/API/frontend/browser verification and CI | done | 2026-11-09 |
| 13.3 | Separate numeric tests from legacy UI tests and retire Streamlit adapter/config/dependency | done | 2026-11-09 |
| 13.4 | Finalize same-origin production serving, launchers, README and extension seams | done | 2026-11-09 |
| 13.5 | Run clean-checkout and visual acceptance checks; update progress with the remaining numerical-validation backlog | done | 2026-11-09 |

## Decisions Log
| Date | Decision | Rationale | Affects |
|---|---|---|---|
| 2026-11-26 | C-095: make the first joint-memory check opt-in for one declared shared pool | The saved Spark workload leaves session overlap and placement unspecified. Declared placements can produce different admission outcomes. | Phase 5, engine/result 0.1.9 |
| 2026-11-11 | C-060: require simultaneous resident peak capacity | Author chose simultaneous capacity; monthly utilization and average hybrid routing do not establish peak slots. Rentals prefer a precision that covers the full peak. Loaded latency still needs measurements. | U-05, Req 28.1/2/5/7; engine 0.1.4 |
| 2026-11-06 | D-01: catalog numbers use `Sourced[T]` (value, source_id, tier, accessed, note); money uses `Money` | One provenance mechanism for JSON, contracts, validator and audit drawer (design.md "Key Design Decisions") | 8.3, 8.5, 12.3 |
| 2026-11-06 | D-02: a JSON number is covered if it or an ancestor object carries source_id + tier + accessed | Record-level provenance for benchmarks, fx.json, popularity and workload files | 8.3, 8.5, 14.1 |
| 2026-11-06 | D-03: catalog contracts use tuples only; lookup indexes stay private to the repository | Frozen models still allow mutation of inner lists and dicts | 39.3 |
| 2026-11-06 | D-04: EUR→USD conversion happens in the repository (`repo.catalog(fx_override)`), cached per rate | Engines never see EUR; FX override needs no change to fx.json | 12.3, 12.4, 39.2 |
| 2026-11-06 | D-05: engine tunables live in `settings.py` (pydantic-settings, `AI_TCO_*`) and reach engines as `EngineParameters` | Engines depend only on Domain_Contract arguments | 7.1, 9.5, 9.10, 20.6 |
| 2026-11-06 | D-06: quality scores are Benchmark_Records in `data/benchmarks/quality.json` | One measured-first path for performance and quality | 9.9, 10.8 |
| 2026-11-06 | D-07: utilization capacity fallback uses the stream limit U_max bounded by a per-node batch cap | Utilization must show idle capacity | 23.4 |
| 2026-11-06 | D-08: multi-node single-stream decode uses per-node bandwidth × α (no × N); aggregate capacity scales with N | Literal Req 20.1; calibration quantifies the error | 20.1, 23.1, 42 |
| 2026-11-06 | D-09: the 60-month timeline is anchored on an on-premise deployment | Req 26 defines break-even of on-premise against baselines | 26, 34.2, 35.4 |
| 2026-11-06 | D-10: Romania employer social tax = 2.25 % statutory CAM | Benefits are not a social tax | 13.6 |
| 2026-11-06 | D-11: CSV export downloads one ZIP with the two CSV files | `st.download_button` delivers one file per click (ledger C-012) | 36.5 |
| 2026-11-06 | D-12: one helper `scripts/verify.py` runs focus tests, ruff, mypy, Validate_CLI and the full suite | One command line per task that works in PowerShell 5.1 and bash | 4.3, 41.2 |
| 2026-11-07 | Accepted open point: Task 5 combines the Workload and Sizing engines | The Workload_Engine has no visible output alone and Req 6.2 needs a demo step | Task 5, 6.2 |
| 2026-11-07 | Accepted open point: CSV export is one ZIP with two CSVs | See D-11 and ledger C-012 | 36.5 |
| 2026-11-07 | Accepted open point: multi-node decode follows Req 20.1 literally | See D-08 and ledger C-011; calibration report quantifies the error | 20.1, 42 |
| 2026-11-07 | Task 1 adds a placeholder Dashboard (`ui/app.py`: title "AI TCO DSS", caption "Catalog not loaded yet") and the README Dashboard command | The Dashboard must start after every task | 6.3, 6.4, Task 1 |
| 2026-11-07 | Spec files were untracked at relocation, so Req 1.5 applies. The layout test checks `git log --follow` only once commits exist; the content baseline is the first committed version, or the staged version before the first commit | The user moved and staged the files; sessions never commit | 1.4, 1.5, 1.10, Task 1.1 |
| 2026-11-07 | The CLAUDE.md original hash is taken over the text with CRLF→LF and trailing newlines removed | Windows checkouts use CRLF (core.autocrlf), CI uses LF | 5.2, Task 1.2 |
| 2026-11-07 | The toolchain test runs `uv lock --check --offline` | The suite must pass without network access | 2.1, 2.2, 41.8 |
| 2026-11-07 | Ruff: line length 100, rules E, F, W, I, B, UP, SIM, RUF; `*.md` excluded | Ruff 0.17 formats Python blocks inside Markdown and would rewrite the spec documents | 1.10, 2.3, 2.4 |
| 2026-11-07 | The relocation script aborts every move when any target conflicts | Task 1.7 requires the conflict check before any change | 1.11 |
| 2026-11-07 | The prior-conversation check in tasks.md ignores phrases inside double quotes and does not list the bare words "prior conversation" | Task 1.2 quotes the phrases as examples and uses "prior conversation" to name the check itself | 4.4, Task 1.2 |
| 2026-11-07 | The offline guard blocks every non-loopback `socket.connect`; loopback (127.0.0.1, ::1, localhost) stays allowed | Windows asyncio builds its internal socket pair through a loopback connect, which AppTest needs; loopback is not network access | 41.8, Task 1.4 |
| 2026-11-07 | Input and output contracts for the Baseline and Decision engines (`ApiCost`, `BaselineD`, `RentalCost`, `HybridCost`, `CandidateSet`, `FilteredCandidates`, `RankingResult` and their `*Input`s) are defined now as first drafts | The Modify lists of Tasks 7 to 9 do not include `src/ai_tco_dss/domain/`, and Req 7.1 needs every engine input and output to be a contract; a later field change must be recorded as a scope deviation | 7.1, Tasks 7, 8, 9 |
| 2026-11-07 | `IsoDate` accepts only `date` objects and `YYYY-MM-DD` strings | Pydantic lax mode would accept integers as Unix timestamps; Req 40.5 requires rejecting non-ISO dates | 8.3, 40.5 |
| 2026-11-07 | Defaults live in `settings.Settings`; bounds live in the `EngineParameters` contract. `load_engine_parameters` turns the first violation into `ConfigurationError(setting, value)` | One place for defaults and one for bounds (design D-05) | 9.10, Task 2.6 |
| 2026-11-07 | `PresetSpec` has an `accessed` field | `presets.json` in design.md "JSON file formats" carries `accessed`, which `extra="forbid"` would otherwise reject | 32.1, Task 2.6 |
| 2026-11-07 | Result contracts keep the spec 04 defaults (`oom_reason=None`, `context_eviction_risk=False`, `thunderbolt_mesh_cables=0`, etc.) | Avoids default deviations that serve no purpose (Req 7.7) | 7.7, Task 2.7 |
| 2026-11-07 | `SizeRequest.nodes` is a float with default 1.0; `CatalogOverview` uses `CatalogItem(id, label)` and `FxInfo(rate, source_id, rate_date, is_override)` | Non-integer node counts must reach the Req 18.7 engine check; design.md leaves the overview field types open | 18.7, 6.1, Task 2.7 |
| 2026-11-07 | Enums use `StrEnum` with the spec 04 member names and values | Same values as `(str, Enum)`; ruff UP042 prefers `StrEnum` | 7.7 |
| 2026-11-07 | Process note: the Task 2 tests were first run after `base`, `enums`, `errors` and `money` were already written. They still failed at import because no contract, settings or export code existed | Recorded for transparency (Project Rule 2) | 41.1, Task 2 |
| 2026-11-07 | The `data/` seed subset equals the test fixture `tests/fixtures/catalog_min/`: `mac-studio-m5-max-128gb`, `rtx-pro-6000-96gb`, `qwen-3-8-27b` and `claude-sonnet-5-5` (the reference API model that `baselines.json` must name). Unverified spec 03 numbers carry source `SPEC-03` with tier `assumption` | Task 3 adds no web-verified data; Task 4 replaces these values | 3.11, 8.3, Task 4 |
| 2026-11-07 | New registry entries: `SPEC-01`, `SPEC-02`, `SPEC-03` (tier `assumption`), `ECB-FX`, `HETZNER-GEX63`, `HETZNER-GEX430` (tier `official`). IND tiers by publisher type: IND-01, IND-02, IND-05 `third_party`; IND-03, IND-04, IND-06 to IND-09 `official`; IND-10 `community` | Req 8.2 rule; Task 4 re-checks it in its tests | 8.1, 8.2 |
| 2026-11-07 | The start page shows "Catalog: H hardware, M models, R rentals" plus the FX rate and source | Task 4's demo expects the rental count, and Task 4 may not modify `ui/` | 6.1, Task 4 |
| 2026-11-07 | The loader reports at most one error per (file, field path); the first, most specific message wins. A duplicate id is reported once, on the first file, and names every file | Avoids two lines for one fault (e.g. provenance and contract both rejecting an invalid tier) | 11.4, 11.5 |
| 2026-11-07 | `load_workload(path)` with a non-default path raises `NotImplementedError` until Task 5 | Task 5 owns `load_workload` (Req 14.7) | 14.7, Task 5 |
| 2026-11-07 | The GEX430 setup fee (EUR 3,599) and the rental system RAM values carry `ASSUMPTION-MVP` until Task 4 verifies them; `popularity.json` has an empty assumption snapshot | No verified source yet | 10.6, 32.6, Task 4 |
| 2026-11-07 | The optional property tests 3.5 to 3.7 (Properties 2, 3, 5) were written | Leaving them `not-started` would make them the next step in tasks.md order | 3.5, 3.6, 3.7 |
| 2026-11-07 | Added `run.bat`, `run.sh` and `.gitattributes` (LF for `*.sh`, CRLF for `*.bat`) outside any Task_Scope, at the user's explicit request. The scripts check for uv, run `uv sync --locked`, start Streamlit headless on port 8501 (which skips the first-run e-mail prompt) and open the browser. README is unchanged, so it still documents exactly one Dashboard command | One-click start for the thesis author; Req 6.3 limits README to one Dashboard command | 6.3, 6.4 |
| 2026-11-07 | Streamlit agent skill `developing-with-streamlit` installed (`uv run streamlit skills --yes`; global fallback to `~/.agents/skills` and `~/.claude/skills`, copied to `~/.kiro/skills`). At the user's request it is now mandatory before any Streamlit code change: new steering file `.kiro/steering/streamlit-ui.md` (`inclusion: always`), a non-numbered note appended to `CLAUDE.md` (existing lines and the eight rules unchanged), a "Streamlit skill" convention in `tasks.md` § "Overview", and two lines in the Next Session Prompt | The skill supplies reference docs matched to the installed Streamlit 1.67.0 for Tasks 5 to 12 (fragments, AppTest, caching, layout) | 5.2 (unchanged), 37.5, 37.6, Tasks 5 to 12 |
| 2026-11-07 | MVP completeness rules run only when `load_catalog(..., mvp=True)`; the Validate_CLI sets it automatically for the repository `data/` root (`--mvp` / `--no-mvp` override). `JsonCatalogRepository` keeps `mvp=False` | The fixture catalog must still validate (task 4.4); adding or removing catalog files must not stop the Dashboard (Req 11.2) | 10.11, 11.2 |
| 2026-11-07 | Quality scores outside [0, 100] are always errors; a score of 0 is an error in MVP mode | Req 10.8: an unavailable score stays absent instead of 0 | 10.8 |
| 2026-11-07 | Preset and popularity checks are the pure functions `loading.preset_violations` and `loading.popularity_violations`, also used by the Property 52 test | One rule implementation for the CLI and the property test | 32.8 |
| 2026-11-07 | Model ids: `gemma-4-12b`, `qwen-3-8-27b`, `qwen-3-6-35b-a3b`, `gpt-oss-120b`, `qwen-3-8-flash-next`, `glm-5-3-flash`, `deepseek-v4-1-flash`, `kimi-k3-1-pro`, `claude-opus-5-5`, `claude-sonnet-5-5`, `gpt-6-1` (GPT-6.1 Sol, the $2/$10 model of spec 03), `gemini-3-1-pro` (Gemini 3.1 Pro Preview). Hardware ids follow spec 03 §2 | Stable ids for later tasks | 10.1, 10.3, 10.4 |
| 2026-11-07 | `calibrated_weights_gb`: INT2/INT3/INT4/INT8 = Unsloth UD-Q2_K_XL / UD-Q3_K_XL / UD-Q4_K_XL / Q8_0 | This mapping reproduces the 111.3 GB Flash Next INT4 reference of Req 16.6 (ledger C-028) | 17.1, 16.6 |
| 2026-11-07 | `terminal_bench` = vendor-reported Terminal-Bench 2.x, `swe_bench` = SWE-bench Pro; frontier models report only Terminal-Bench 4.0 and use the scaled AA fallback | Scores of different benchmark versions are not comparable (ledger C-029) | 31.2, 31.4 |
| 2026-11-07 | Custom open-weights licenses (Qwen Community License 1.0, Kimi K3.1-Pro License) are stored as `MIT`; DGX Spark is stored as `discrete` memory | `LicenseType` and `MemoryArchitecture` lack fitting members and `domain/` is outside the Task 4 scope; contract change proposals in ledger C-015, C-017, C-024 | 10.7, 16.4, 19.2 |
| 2026-11-07 | Extra EU rentals (user request): only offers that map to a catalog GPU and one of its valid node counts are added; hourly prices × 730 h; USD prices stay USD | RentalSpec sizes a rental as `gpu_count` nodes of `gpu_hardware_id` (ledger C-031) | 13.5, 25.1 |
| 2026-11-07 | Baseline A default plan `claude-ultra` ($200); `claude-max` ($100) added | Anthropic renamed its plans (ledger C-018) | 24.1 |
| 2026-11-07 | `SizingResult` memory values (`usable_memory_gb`, `usable_memory_default_gb`, `kv_pool_gb`, `os_reserved`) cover all effective nodes. `usable_system_ram_gb` is the installed system RAM × N for discrete hardware and `None` for unified memory; the eviction check of unified hardware uses the per-node usable memory (design step 8). The View 1 chart draws a system RAM line only when the value is not `None` | Req 35.1 omits the line for hardware without a separate system RAM value; the chart takes only `SizeResult` | 17.11, 18.3, 35.1 |
| 2026-11-07 | Tiered-offload appliances: the Shelf takes the weights first, weights on device = max(0, weights − N × `system_ram_offload_gb`) | The design formula made every offloaded model OOM (ledger C-034) | 18.6 |
| 2026-11-07 | Infeasibility reasons (node count not valid, weight capacity exceeded, OOM shortfall) are joined with "; " in `oom_reason`; `U_max` is still computed when only the node count is invalid | `SizingResult` has one reason field; Req 18.8 needs a recorded reason | 17.6, 18.8 |
| 2026-11-07 | `size_deployment` rejects `commercial-api` models with `EngineInputError` naming the model id; the View 1 card shows the error as a warning and keeps the other pairings | API models have no weights to size; `CatalogOverview` lists all models | 38.2 |
| 2026-11-07 | New Service_Layer function `load_workload(path=None, *, repo=None)`; repositories share `read_workload_file(path)`. Missing or unparseable files raise `WorkloadFileError(path, ())`; validation failures list every field path (e.g. `profile.active_users`) | Req 14.3 and 14.7 address the Service_Layer; the Dashboard needs the default workload without importing `catalog` | 14.3, 14.7, 37.7 |
| 2026-11-07 | `size` returns `performance=None` and `aa_index_v5=None` until Task 6 | Task 5 demo: "AA labels show n/a until Task 6"; the measured-first resolver is Task 6 | 35.9, Task 6 |
| 2026-11-07 | The memory-fit card also has a Nodes control (1, 2, 4, 8; default 1) besides the inputs listed in design.md | H100 has valid node count {8} only and would always show infeasible at 1 node | 18.1, 35.1 |
| 2026-11-07 | View 1 uses Plotly although the Streamlit skill prefers Vega charts | Req 35.8 requires Plotly figure factories; Req 35.3 needs bar hatch patterns | 35.3, 35.8 |
| 2026-11-07 | Engine purity AST test: `engines/` may import `ai_tco_dss.domain` and `ai_tco_dss.engines`; `decision/` may also import `ai_tco_dss.decision` and the engines. `engines/__init__.py` uses a tuple `__all__` | Package `__init__` re-exports and the decision layer calling pure engines do not break Req 38.2 | 38.2 |
| 2026-11-07 | The optional property tests 5.5, 5.7 to 5.11 and 5.13 to 5.15 (Properties 9, 11 to 15, 17, 18, 54) were written | Same reason as for Tasks 3 and 4 | 5.5 to 5.15 |
| 2026-11-07 | `load_engine_parameters` also rejects δ_ctx breakpoints that are empty, not increasing in context or increasing in factor (`ConfigurationError("delta_ctx_breakpoints", value)`); `delta_ctx` (in `engines/performance.py`, engines may not import `settings`) interpolates linearly in log2(context), returns the first factor at or below the first breakpoint and the last factor above the last | Req 20.6 curve shape must hold for any configured breakpoints | 20.6 |
| 2026-11-07 | The decode formula inputs (bandwidth, `P_active`, bits, speculative mode) are validated even when a measured record matches | Req 20.7 rejects the combination; an invalid catalog item should not hide behind a measurement | 20.7 |
| 2026-11-07 | TTFT carries the origin of the prefill value it used (measured prefill record → TTFT `measured`); a matching `ttft_s` record replaces the formula TTFT as is (no eviction or cache adjustment) | Req 21.2 and 9.4 | 9.4, 21.2 |
| 2026-11-07 | Effective TPS uses `T_out × μ = out_think / τ` (no tokenizer inflation) and is clamped to decode TPS against rounding | design.md Performance_Engine and Req 21.4; Property 23 needs effective ≤ decode exactly | 21.4, 21.6 |
| 2026-11-07 | When no prefill value exists (21.7), the 1M-token prefill time is also not available even if `prefill_tps_at_1m` exists; measured speed values ≤ 0 raise `EngineInputError` | Literal Req 21.7; avoids division by zero | 21.5, 21.7 |
| 2026-11-07 | API performance (`compute_api_performance`) labels catalog `api_decode_tps` / `api_ttft_s` as `measured` with their source_id; all MVP API models have neither, so all values are `None` | Published third-party measurements; Req 29.12 treats missing values as missing criteria | 9.7, 29.12 |
| 2026-11-07 | `size` computes performance only for feasible pairings; the per-pair `BenchmarkSet` holds the records of the (model, hardware) pair; the AA v5 score is resolved for every pairing | design.md Service Layer and "Engine call convention" | 9.9, 21.1, 35.9 |
| 2026-11-07 | Calibration formula values use one node, `WorkloadProfile()` defaults and `SizingOptions` with the record's precision and context (defaults INT4 and 128,000 when absent); an infeasible sizing does not stop the comparison. The known-deviation key is (metric, model_id, hardware_id, source_id), so one ledger row can cover several contexts of one source | `BenchmarkRecord` has no node count or speculative mode | 42.1, 42.3 |
| 2026-11-07 | Calibration_Report prints measured, formula and APE with one decimal and MAPE with one decimal (`n/a` when no record); the CSV has one `summary` row per metric and one row per top-list record with the same strings; skipped records are printed with their reasons | Req 42.4, 42.5 ("same values and same rounding") | 42.4 to 42.7 |
| 2026-11-07 | Benchmark_Records from YouTube sources carry `note: "single-source"` (Validate_CLI rule); record details (assumed context, precision, hardware mapping) are in ledger C-037 instead of the note | The Validate_CLI requires exactly that note for YT values | 8.4, 9.1 |
| 2026-11-07 | The View 1 card shows the five performance values in an `st.table` (value with unit, origin with source_ids) and lists performance warnings under the sizing warnings; the pure helper `performance_rows` builds the table | Streamlit skill: `st.table` for small static tables, `alt=` on tables | 21.1, 21.5, 35.9 |
| 2026-11-07 | The optional property tests 6.4, 6.5, 6.8, 6.10 and 6.11 (Properties 4, 19, 22, 59, 60) were written | Same reason as for Tasks 3 to 5 | 6.4 to 6.11 |
| 2026-11-07 | `reports/.gitkeep` created; `.gitignore` already ignored `reports/*` except `.gitkeep`, so it is unchanged; `services/__init__.py` is unchanged (`calibration_report` is a CLI module, not a Service_Layer function) | No change needed | 42.5 |
| 2026-11-07 | TCO_Engine validation raises `EngineInputError` at the first out-of-range field (Req 22.12) and checks `currency == "USD"` on street price, cabling kits, the selected tariff and the selected, Munich and Romania hubs (field `<name>.currency`, Req 22.14). The Munich and Romania hubs must exist even when another hub is selected (Req 22.10) | One named field per error, as in the other engines | 22.10, 22.12, 22.14 |
| 2026-11-07 | `cost_60m = CapEx + 60 × monthly OpEx − resale(60)`, resale only when `include_resale_value` is true; `resale_value(capex, r, m)` is a public helper for Task 8 | Spec 02 §2.7 at m = 60; Req 26.4 default false | 22.9, 22.11, 26.4 |
| 2026-11-07 | Utilization helper `classify_utilization(u, demand, capacity, params)` returns (threshold flag, capacity-insufficient, warnings) for a defined Utilization; undefined Utilization (infeasible sizing, no decode TPS, capacity 0) gives threshold false, capacity-insufficient true and one "capacity could not be determined" warning | Exact boundaries 0.55 / 0.70 / 1.0 are testable without floating-point construction of a deployment | 23.5 to 23.8 |
| 2026-11-07 | Capacity formula fallback (design D-07) without `base_prefill_tps_at_32k` uses no compute cap; the capacity origin lists the decode, prefill and advertised-memory source_ids; a measured `aggregate_tps` record is multiplied by `units` for per-seat workstations | design.md TCO_Engine; one record measures one machine | 23.3, 23.4 |
| 2026-11-07 | The target context of the TCO_Engine is derived from the sizing result, the eviction wait time uses the prefill rate without β, and Baseline C omits the gateway-fee source id | `TcoInput` and the baseline inputs lack the fields and `domain/` is outside the Task 7 scope (ledger C-039, C-040) | 22.8, 23.3, 24.11 |
| 2026-11-07 | Baseline_Engine validation collects every offending field into one `EngineInputError` (`field` = comma-separated names: `input_per_1m`, `output_per_1m`, `cache_read_per_1m`, `gateway_fee_usd`, `r_cache`, `r_batch`, `thinking_multiplier` = out_think / T̂_out, `kappa_mega`, `nu_verify`, `active_hours_per_month`, `price_per_seat_month`); non-USD prices count as invalid. Baseline D is unavailable with a reason when the candidate is infeasible, has no effective TPS, has undefined Utilization or has no open-weights price | Req 24.10 names each field; Req 24.6 | 24.6, 24.10 |
| 2026-11-07 | `project_tco` accepts only on-premise ids `onprem:{hw}:{n}x:{model}:{precision}` (malformed ids and bad precisions raise `EngineInputError`, unknown hardware or models `UnknownIdentifierError`); baselines use `reference_api_model_id` or the catalog default and `subscription_plan_id` or the default plan; `cloud_ttft_s` = the reference API model's `api_ttft_s` (None in the MVP catalog). `quality`, `risk` and `popularity` are placeholders (`None`, 0.0, 0.0) with a note until Task 9; `archetype` follows the deployment mode | Candidate generation and the Decision_Engine are Task 9; the timeline is Task 8 | 13.7, 38.8, Task 8, Task 9 |
| 2026-11-07 | `size` and `project_tco` share the private helper `_deployment` (workload, sizing, performance) | Same pipeline for View 1 and View 2 | 38.1 |
| 2026-11-07 | The View 2 card composes the candidate id from hardware, nodes (1, 2, 4, 8), model and precision selectors (defaults RTX Pro 6000 × 4, gpt-oss-120b, INT4) plus a staffing-hub selectbox (default `ro-cluj-bucharest`), and shows the cost table with `st.table` (`tco_cost_rows`: Item, Value, Origin) and the TCO warnings. Values are USD; display currency is Task 11. Baseline A shows `[NON-COMPLIANT / BLOCKED]` with the reasons when ineligible | No candidate list exists before Task 9; `CatalogOverview` lacks model type and valid node counts, so API models or invalid node counts show a warning instead of a table | 34.3, 37.5, 37.6 |
| 2026-11-07 | Formula traces and labels use ASCII `*`, `-` and `x` instead of `×` and `−` | Ruff RUF001–RUF003 reject ambiguous Unicode; `pyproject.toml` is outside the Task 7 scope | 2.3 |
| 2026-11-07 | The AppTest check of the View 2 card (render count, cost table, hub change) lives in `tests/unit/test_tco.py` | `tests/integration/test_app_smoke.py` is outside the Task 7 scope | 37.6 |
| 2026-11-07 | The optional property tests 7.4, 7.5, 7.7, 7.8 and 7.9 (Properties 24, 25, 27, 28, 29) were written | Same reason as for Tasks 3 to 6 | 7.4 to 7.9 |

| 2026-11-07 | User prioritizes functional MVP before numerical refinement; Task 8 includes the Stitch-inspired wide chart/cost layout and light/dark theme, with scope extended to config, app, design reference and smoke tests | Stitch project 12247395809959632226 is a visual reference; existing contracts and ledger styles define behavior. See specs/08_MVP_DESIGN_REFERENCE.md for the agreed sequence | Task 8, Tasks 9-13 |

| 2026-11-07 | Replace Streamlit with React/TypeScript, Vite, Tailwind and shadcn/ui; use FastAPI over existing Python services. Promote Stitch fidelity to browser-verified acceptance; root npm run dev will start both processes | Author rejected the Streamlit approximation and accepted extra implementation work. Requirement 43 and specs/09_WEB_FRONTEND_MIGRATION.md supersede delivery-specific legacy instructions. Prior backend implementation remains reusable | Revised Tasks 8-13, Req 43 |

| 2026-11-08 | Task 8 adds Python scenario-default/validation and options metadata endpoints, editable shadcn primitives and a direct .venv process launcher | Defaults/valid node counts stay in Python; Vite proxies a stateless API; launcher cleanup is tested without depending on shell activation | 43.1, 43.2, 43.5, 43.7, 43.9 |
| 2026-11-08 | Historical relocation checks allow only the exact approved migration amendments; full Task 8 status stays in progress for missing thesis documents | Preserve original domain text and existing unrelated tests; prompt-order test follows the user/Project Rule 1 progress-first instruction; Project Rule 8 still requires a zero-failure full suite | 1.10, 41.2, Task 8.6 |

| 2026-11-08 | Task 9 resolves hybrid filtering using explicit component results/context/endpoint facts; rental server RAM is converted to a per-node sizing input. Scope extends to domain/results.py and generated result schemas, as required by the user's contract-gap instruction | Weighted averages cannot prove component feasibility; sizing multiplies host RAM by nodes. Recursive property generation now exercises nested component round trips without reducing assertions | C-042, C-043; Req 27-29, 38, 43 |
| 2026-11-08 | Ranking is the initial tab; Normal changes use Python defaults plus only use case/users/preset, with SAW preset weights. Shared KPIs now reference rank 1 rather than the independent TCO simulator | Real recommendation workflow; preserve simulator independence. Full Expert controls, TOPSIS and final KPI polish remain later tasks | Req 33, 34; Tasks 9-11 |

| 2026-11-08 | Task 10 proceeds despite the unrelated completion gate under explicit user authorization; Tasks 8-10 retain administrative in-progress status until the full suite has zero failures | The user supersedes the old Task 9 stopping point without weakening thesis tests or changing Project Rule 8 | Task 10, 41.2 |
| 2026-11-08 | Expert preset weights come from Python `/options`; drafts require Apply, validation requests cancel on edits/mode switches, and entry initializes preset weights plus SAW | No duplicated weight constants or stale validation commits; Normal always restores Python defaults except use case/users/preset | 30.1, 33.2-5, 43.5-7 |
| 2026-11-08 | Expert quantization selects KV precision for candidate sizing; ranking still enumerates all supported weight precisions, and independent simulator panels retain their weight selectors | Preserve Req 27's candidate set rather than introducing an unspecified precision filter | 27.2, 33.3 |
| 2026-11-08 | TOPSIS retains SAW criterion contributions with explicit comparison labels; each retained TCO projection uses the FX rate from its successful request | Avoid presenting SAW contributions as TOPSIS distances or revaluing stale USD costs at a newer FX rate | 12.4, 30.2-4, 43.7 |

| 2026-11-08 | Task 11 proceeds with explicit authorization despite the unrelated gate; Tasks 8-11 retain administrative in-progress status. Shared presentation uses two-decimal money, C-004 palette constants and a labelled D-09 fallback anchor | Preserve Python calculations and previous Task 8-10 invariants; CSS outlines make black traces readable in dark mode without assigning a new trace colour. No new catalog contradiction | 12.5, 34, 35, 37, 43; Task 11 |

| 2026-11-09 | Task 12 proceeds under explicit user authorization despite the unrelated completion gate; Tasks 8-12 retain administrative in-progress status. Audit/export accepts the exact displayed ScenarioResult; CSV uses its original FX rate and JSON stays USD. Rental/hybrid audit accounting is separate from retained local TCO; the independent simulator is not the scenario export anchor | Prevent stale exports and preserve the existing service/domain results, C-042/C-043, D-09 and D-11. No new data contradiction | 8.6, 12.6, 36.1-8, 43.6; Task 12 |
| 2026-11-09 | Author approves fixing misleading low-utilization prediction and unexplained formula badges; C-044 supersedes Req 23.6 wording only | Actual cost comparison can favor local at 4.7% utilization; preserve thresholds/calculations and bind explanation metadata to the independent simulator result | Req 23.6, 43; accounting follow-up |

## Changelog

2026-12-06: released the workstation capacity, hybrid resale, saved engine
settings and long-prompt API pricing corrections in engine 0.1.12. Replayed
all 21 thesis cases and recorded the final software verification.
See C-107 through C-109 and the [December 6 archive](docs/evidence/thesis_sensitivity_2026-12-06.json.gz).

2026-11-26: added offline reconciliation of one run per JSONL trace and tested
both synthetic arms of the 25-seat operating point. The primary trace pair
and catalog admission are pending.

2026-11-26: added versioned commercial endpoint matching and global/EU route
isolation. Regenerated contracts and recorded the remaining request-trace gaps
under C-097.

2026-11-26: added exact offered-load selection, same-run throughput, p95 and
outcome reporting, percentile filtering and regenerated contracts. Recorded
the Spark evidence gaps and synthetic verification under C-096.

2026-11-26: added the single-device joint-memory policy, its sourced Spark
hardware flag, conditional recommendation filter, Expert and simulator views,
and refreshed the public contracts. See the Phase 5 record and Phase 6 restart.

2026-11-17: C-086 / phase 3 adds schema-2 migration and explicit workload/deployment
semantics, guarded topology intentions, occupied prompt matching and percentile
unknown handling, Expert controls and disclosures. Research priority completed
with unresolved small-Qwen4 identity; no catalog data imported. Verification proof
is in docs/verification/workload_phase3_2026-11-17/.

2026-11-17: completed Milestone A phases 1-2 (C-084 / engine-result 0.1.5), including
explicit evidence/planning status, token-load/workload disclosures, regenerated
contracts/types and reviewed visual baselines. C-085 corrects the exact 36-month
resale anchor. Final proof: 886 Python passes / 13 skips / 3 historical xfails;
34 component, 80 no-update browser and 8 final no-update chart passes. The later
conversation-switch checkpoint preserves this implementation, redirects active
entry points to phase 3 and saves the author's optional small-Qwen4 research request.
No implementation or empirical data changes in checkpoint preparation.


2026-11-17: saved a new-conversation implementation handoff and mirrored restart
prompt for the author-requested remodeling work. Preserved the staged U-07 cost
increment, prior evidence/proof and discussion limits. Next work is Milestone A,
phases 1-2; this checkpoint changes documentation only.

2026-11-17: continued U-07 with explicitly scoped complete-replica budget accounting
and a retained-state placement/evidence boundary. Added 22 focused cost cases; no
catalog, recommendation, API/UI or empirical calibration changes. See the current
handoff for verification and the exact remaining dependencies.

2026-11-12: saved context-switch handoff for a newly generated research Markdown report (path/content not yet supplied). Updated the resume prompt to verify new evidence, implement supported fixes and preserve completed diagnostics, capacity policy and staging. No production changes.

2026-11-12: analysed 1050-user empty results, Revolut shared serving and Pi adaptive routing. Saved eight new scenarios, two budget counterfactuals and six primary responses; model capacity 1010.5049 users under saved defaults. No user-input cap, production change or empirical validation claim. See docs/ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md.

2026-11-12: reviewed supplied M5 Ultra 512 GB report; official configuration/two US offers and qualified 512 GB performance now verified. Archived 43 input/source responses, parsed 16 performance pages and Apple tables, recounted 2647 quality records. C-070 through C-075; no production changes or U-task completion.

2026-11-12: reviewed supplied v1.1, preserved 34 new source/input files, reconciled raw Kapitsa counts/timers, added conditional context-shape diagnostic and C-065 through C-069. No production changes or completed U task. New review: docs/YOUTUBE_EVIDENCE_REPORT_V11_REVIEW_2026-11-12.md.
| Date | Task | Files created or modified |
|---|---|---|
| 2026-11-12 | 13 | Recorded author's M5-only Mac scope in progress, handoff and unfinished backlog. The 512 GB target is M5 Ultra; preserved historical M3 evidence without adding purchase options or substituting its performance. Existing catalog already uses M5; no production change, commit or push. |
| 2026-11-12 | 13 | Reviewed author-supplied YouTube-agent report: archived unchanged input plus 23 new primary remote files, assessed twelve headline rows, recorded C-061-C-064 and confirmed qualified Mac/DGX/API evidence. Updated evidence matrix and continuity; strict calibration remains open, no production changes or coefficient tuning. No commit or push. |
| 2026-11-12 | 13 | Evidence-only calibration continuation: archived 34 new primary files, audited twelve dynamic-GGUF resident rows / 36 raw timing records / 108 samples, recovered isolated-prefill timing definitions and partial same-run offload storage counters; preserved dirty-harness/live-KV and raw-overlap blockers. Supplemental seven-response API search and author-confirmed lack of a benchmark machine recorded. New report/audit and continuity updates; no strict admissions, coefficients, production changes, commit or push. |
| 2026-11-11 | 13 | Calibration continuation: archived 35 primary source files with hashes and six conditional resident diagnostics; recorded C-059 source output-count discrepancy. Author-approved C-060 adds simultaneous peak-capacity filtering and peak-aware rental precision selection, engine 0.1.4, regenerated metadata, ten new unit cases and browser rejection check, updated count oracle, 22 reviewed screenshots and separate policy sensitivity results. Strict evidence coverage remains zero; final combined verifier native exit 0 (836 Python / 31 frontend / 72 browser / 3 launcher, 13 skips / 3 historical xfails). No commit or push. |
| 2026-11-09 | 13 | Author-requested accounting follow-up: added Python TCO explanation response/service, React accounting disclosures, six Python and two component regressions, nine browser checks, fixture and reviewed accounting/TCO screenshots. Corrected warning wording only in the TCO engine; recorded C-044 and the author-approved requirement-wording override in spec 09. Updated OpenAPI types, review and handoff. Numerical formulas, catalog/domain and exports unchanged. |
| 2026-11-09 | 13 | Added production factory, concurrency/performance/property/cutover and browser-isolation tests, production/occupied-port launcher tests, combined verifier and Windows CI; retired Streamlit adapter/config/dependency/AppTest after separating numeric tests; updated bash launcher, README, extension seams, migration/design/steering docs, Task 13 review and final handoff. No engine/catalog/contract or screenshot baseline changes; no commit or push. |
| 2026-11-09 | 12 | Added `services/audit_export.py`, typed audit/export API routes, `AuditDrawer.tsx`, Python API/export/property tests, component/download/race/browser tests, eight audit screenshots and review/comparison; connected shared ranking selection, guarded exports against obsolete results, regenerated OpenAPI types and refreshed shared footer screenshots. Updated progress and next-session prompt. No domain, catalog, engine or Streamlit change; no new data contradiction; no commit or push. |
| 2026-11-07 | 1 | created: `pyproject.toml`, `uv.lock`, `.python-version`, `.gitignore`, `scripts/verify.py`, `scripts/relocate_specs.py`, `.kiro/steering/project-rules.md`, `specs/07_DATA_CORRECTIONS.md`, `progress.md`, `src/ai_tco_dss/__init__.py`, `src/ai_tco_dss/settings.py`, `src/ai_tco_dss/{domain,catalog,engines,decision,services,ui}/__init__.py`, `src/ai_tco_dss/ui/app.py`, `tests/conftest.py`, `tests/unit/test_repository_layout.py`, `tests/unit/test_toolchain.py`, `tests/unit/test_session_artefacts.py`, `tests/unit/test_relocate_specs.py`, `tests/unit/test_offline_guard.py`, `tests/integration/test_app_smoke.py`; modified: `README.md` (commands), `CLAUDE.md` (appended `## Project Rules`) |
| 2026-11-07 | 2 | created: `src/ai_tco_dss/domain/{base,enums,errors,money,catalog,scenario,results,inputs,requests,export_schemas}.py`, `schemas/*.json` (8 files), `tests/unit/test_contracts.py`, `tests/unit/test_schema_export.py`, `tests/property/strategies.py`, `tests/property/test_contract_props.py`; modified: `src/ai_tco_dss/domain/__init__.py`, `src/ai_tco_dss/settings.py`, `pyproject.toml` (console script `ai-tco-schemas`), `uv.lock`, `specs/07_DATA_CORRECTIONS.md` (Contract Deviations), `progress.md` |
| 2026-11-07 | 3 | created: `src/ai_tco_dss/catalog/{loading,fx,repository,json_repository,memory_repository,validate}.py`, `src/ai_tco_dss/services/scenario_service.py`, `src/ai_tco_dss/ui/state.py`, `data/sources.json`, `data/catalog/README.md`, `data/catalog/hardware/{mac-studio-m5-max-128gb,rtx-pro-6000-96gb}.json`, `data/catalog/models/{qwen-3-8-27b,claude-sonnet-5-5}.json`, `data/benchmarks/quality.json`, `data/reference/{fx,electricity,staffing_hubs,harnesses,use_cases,rentals,presets,popularity,baselines}.json`, `data/workloads/default.json`, `tests/fixtures/catalog_min/**`, `tests/unit/test_validate_cli.py`, `tests/unit/test_repository.py`, `tests/unit/test_import_boundaries.py`, `tests/property/test_catalog_props.py`; modified: `src/ai_tco_dss/catalog/__init__.py`, `src/ai_tco_dss/services/__init__.py`, `src/ai_tco_dss/ui/app.py`, `pyproject.toml` (console script `ai-tco-validate`), `README.md` (validate command), `specs/07_DATA_CORRECTIONS.md` (C-016), `tests/unit/test_repository_layout.py`, `tests/integration/test_app_smoke.py`, `progress.md` |
| 2026-11-07 | 4 | created: `data/catalog/hardware/{rtx-5060-ti-16gb,rtx-5070-strata-64gb,mac-mini-m5-pro-64gb,mac-studio-m5-ultra-256gb,amd-strix-halo-128gb,dgx-spark-128gb,h100-80gb-sxm}.json`, `data/catalog/models/{gemma-4-12b,qwen-3-6-35b-a3b,gpt-oss-120b,qwen-3-8-flash-next,glm-5-3-flash,deepseek-v4-1-flash,kimi-k3-1-pro,claude-opus-5-5,gpt-6-1,gemini-3-1-pro}.json`, `tests/unit/test_mvp_catalog.py`, `tests/unit/test_reference_data.py`, `tests/property/test_preset_validator_props.py`; modified: `data/sources.json`, `data/catalog/hardware/{mac-studio-m5-max-128gb,rtx-pro-6000-96gb}.json`, `data/catalog/models/{qwen-3-8-27b,claude-sonnet-5-5}.json`, `data/benchmarks/quality.json`, `data/reference/{fx,electricity,staffing_hubs,rentals,popularity,baselines}.json`, `src/ai_tco_dss/catalog/loading.py`, `src/ai_tco_dss/catalog/validate.py`, `specs/07_DATA_CORRECTIONS.md` (C-001 to C-003, C-010, C-013 to C-016 updated; C-017 to C-033 added; Assumptions rows), `progress.md` |
| 2026-11-07 | 5 | created: `src/ai_tco_dss/engines/workload.py`, `src/ai_tco_dss/engines/sizing.py`, `src/ai_tco_dss/ui/cards.py`, `src/ai_tco_dss/ui/charts.py`, `src/ai_tco_dss/ui/theme.py`, `tests/unit/test_workload.py`, `tests/unit/test_sizing.py`, `tests/unit/test_engine_purity.py`, `tests/unit/test_charts.py`, `tests/property/test_workload_props.py`, `tests/property/test_sizing_props.py`, `tests/property/test_ui_props.py`; modified: `src/ai_tco_dss/engines/__init__.py`, `src/ai_tco_dss/catalog/json_repository.py`, `src/ai_tco_dss/catalog/memory_repository.py`, `src/ai_tco_dss/services/__init__.py`, `src/ai_tco_dss/services/scenario_service.py`, `src/ai_tco_dss/ui/app.py`, `specs/07_DATA_CORRECTIONS.md` (C-034), `progress.md` |
| 2026-11-07 | 6 | created: `src/ai_tco_dss/engines/resolver.py`, `src/ai_tco_dss/engines/performance.py`, `src/ai_tco_dss/services/calibration_report.py`, `data/benchmarks/decode.json`, `data/benchmarks/prefill.json`, `reports/.gitkeep`, `tests/unit/test_performance.py`, `tests/unit/test_settings.py`, `tests/unit/test_calibration_report.py`, `tests/calibration/test_calibration.py`, `tests/property/test_performance_props.py`, `tests/property/test_calibration_props.py`; modified: `src/ai_tco_dss/engines/__init__.py`, `src/ai_tco_dss/settings.py`, `src/ai_tco_dss/services/scenario_service.py`, `src/ai_tco_dss/ui/cards.py`, `pyproject.toml` (console script `ai-tco-calibrate`), `README.md` (calibration command), `specs/07_DATA_CORRECTIONS.md` (C-035 to C-037, Calibration Known Deviations, Assumptions rows), `progress.md` |
| 2026-11-07 | 7 | created: `src/ai_tco_dss/engines/tco.py`, `src/ai_tco_dss/engines/baselines.py`, `src/ai_tco_dss/ui/formatting.py`, `tests/unit/test_tco.py`, `tests/unit/test_baselines.py`, `tests/property/test_tco_props.py`, `tests/property/test_baseline_props.py`, `tests/integration/test_service_validation.py`; modified: `src/ai_tco_dss/engines/__init__.py`, `src/ai_tco_dss/services/__init__.py`, `src/ai_tco_dss/services/scenario_service.py`, `src/ai_tco_dss/ui/cards.py`, `src/ai_tco_dss/ui/app.py`, `specs/07_DATA_CORRECTIONS.md` (C-038 to C-040, Assumptions rows), `progress.md` |

| 2026-11-07 | 8 | Added rental/hybrid/timeline engines, service orchestration, View 2 chart and controls, `.streamlit/config.toml`, design reference, timeline tests and chart/property/UI regressions; updated the Task 8 scope and Task 7 timeline expectation. Verification pending the unrelated missing thesis documents. |

| 2026-11-07 | 8 | Documentation-only migration planning: updated progress, README, agent/steering rules, MVP requirements/design/tasks, spec router/schema/UX authority notices and Stitch reference; added web migration contract and archived the previous task plan. No application code, dependencies or launch scripts changed. |

| 2026-11-08 | 8 | Implemented frontend/, root npm workspace/lock, scripts/dev.mjs + launcher test, OpenAPI export/type-drift scripts, src/ai_tco_dss/api/, Python dependencies/lock and API/foundation tests; exported all Stitch assets and visual review/comparison under design/stitch/; adapted exact approved-amendment handling in repository-layout tests; updated README, migration/reference docs, tasks and progress. Size/TCO browser slice verified; completion gate remains in progress only for three unrelated missing-thesis test failures. |

| 2026-11-08 | 8 | Author-requested Windows launcher update: run.bat now starts the React UI/API and opens the browser via scripts/dev.mjs --open; README updated. Startup/proxy/cleanup test passes. This explicitly requested launcher change extends the earlier Task 8 file scope to run.bat. |

| 2026-11-08 | 9 | Created decision/{candidates,filters,quality,ranking}.py; added recommend/evaluate orchestration and routes, result filter facts/components, regenerated three JSON schemas and frontend types; created Ranking.tsx, Normal scenario helper, decision/property/API/component/browser tests, recursive strategy support, reviewed screenshots/comparison and frontend/TASK9_REVIEW.md; updated services/API exports, shared app/KPIs/styles, legacy web expectations, ledger and progress. No commit or push. |
| 2026-11-08 | 10 | created: `tests/unit/test_topsis.py`, `frontend/src/components/ExpertControls.tsx`, `frontend/tests/expert.test.tsx`, `frontend/tests/expert.spec.ts`, ten `frontend/tests/expert.spec.ts-snapshots/*.png`, `frontend/TASK10_REVIEW.md`, `frontend/expert-comparison.html`; modified: `src/ai_tco_dss/decision/ranking.py`, `src/ai_tco_dss/api/app.py`, `tests/property/test_decision_props.py`, `frontend/src/{App.tsx,styles.css,lib/scenario.ts,components/Ranking.tsx,api/generated.ts}`, `progress.md`. Existing FX repository/service pass-through is reused and verified; no catalog/schema change or new data contradiction |

| 2026-11-08 | 11 | Added `frontend/src/components/KpiRibbon.tsx`, `frontend/src/lib/theme.ts`, presentation component/browser tests, `tests/integration/test_web_presentation.py`, review/comparison; updated App, typed chart factories, formatting, responsive/contrast styles, keyboard table regions and affected monetary/error assertions; refreshed shared screenshots; updated design reference and progress. Numerical engines, API/contracts/catalog and Streamlit unchanged. |

## Known Deviations
| Deviation | Ledger entries |
|---|---|
| Rental GPU is RTX PRO 6000 Max-Q; sizing reuses the workstation item | C-009 |
| Multi-node single-stream decode ignores the per-node bandwidth gain of tensor parallelism (Req 20.1 applied literally) | C-011 |
| CSV export delivers one ZIP with two CSV files instead of two downloads | C-012 |
| Recruiting delays are stored as whole months rounded up (8 / 7 / 3 / 4) instead of the spec 03 decimals | C-016 |
| Custom open-weights licenses of Qwen 3.8 Flash Next and Kimi K3.1 Pro are stored as `MIT` (no fitting `LicenseType` member) | C-015, C-017 |
| DGX Spark retains the legacy `discrete` usable-memory rule (115.2 GB). The optional joint check records one coherent CPU/GPU pool. | C-024, C-095 |
| Gemma 4 12B, gpt-oss-120b and Gemini 3.1 Pro have no quality score and fail every Quality_Floor | C-025 |
| Start page shows 6 rentals instead of the 2 of the Task 4 demo (extra EU providers added at the user's request) | C-031 |
| Most hardware street prices stay spec 03 assumptions (not web-verified) | C-032 |
| Tiered-offload KV pool uses a Shelf-first weight placement instead of the design.md step 6 formula | C-034 |
| Decode formula overestimates Qwen 3.8 Flash Next on the M5 Ultra by 50–59 % (calibration xfail) | C-035 |
| Decode formula ignores the offload bandwidth of tiered-offload appliances (DeepSeek on Strata, APE 1,378 %, calibration xfail) | C-036 |
| Benchmark_Records use assumed context (8,192) and precision (INT4) where the source does not state them; multi-node, speculative-decoding and gpt-oss-120b records are not stored; prefill calibration is circular | C-037 |
| Resolved: TCO accepts 1-744 active hours and clamps idle hours at zero | C-038, C-047 |
| The TCO_Engine derives the target context from the sizing result; the eviction wait time ignores β_backend | C-039 |
| Baseline C does not list the gateway-fee source id | C-040 |

| Hybrid ranking, budget checks and timelines use the local resale credit when enabled | C-041, C-108 |
| Hybrid filtering requires explicit component facts and reduced local demand; rental host RAM is a server total | C-042, C-043 |
| Low utilization is a caution rather than an API-cost verdict; actual matched-horizon costs determine the comparison | C-044 |

## Next Step

The December 7 contributions and Memory fit follow-up is complete. Step 6
remains open. Start by obtaining the same-run Spark and Google Cloud EU
operator bundles for the five-cold-submission protocol. The latest evidence
matrix records the independent calibration, company data, fleet and quote
inputs that can be acquired in parallel.
[UI verification](docs/UNFINISHED_TASKS.md#december-7-contributions-and-memory-fit-follow-up) · [Latest evidence intake](docs/THESIS_VALIDATION_PLAN_2026-12-06.md#december-7-continuation)

## Next Session Prompt

```text
Resume in C:\TUM\Thesis\AI_TCO_DSS. Read progress.md first, then CLAUDE.md and
the relevant requirements.md, design.md and tasks.md under .kiro/specs/ai-tco-dss-mvp.
No not-started task remains in original MVP Tasks 1-13. Use the React/TypeScript app
with npm run dev.

For UI continuity, see the December 7 contributions and Memory fit follow-up
in docs/UNFINISHED_TASKS.md. It records the screenshot controls and the 200-seat,
35-peak RTX GPU count search. Reuse those controls when the related behavior changes.

Step 6 remains open for new evidence. When matched Spark or API traces arrive,
use the existing trace protocol and Step 6 in docs/THESIS_VALIDATION_PLAN_2026-12-06.md.
The latest evidence matrix records who can supply the two trace bundles,
resident calibration samples, exact-pack quality and tool results, private
LiteLLM and invoice exports, M5 retained-state and failover evidence, and
complete RTX quotes. Use the same-period company inputs for the cache cost
sensitivity and obtain publication permission for company figures. Keep inputs
in ignored storage and preserve the staged index and both dated sensitivity
archives.
```
