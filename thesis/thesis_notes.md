# Thesis working notes: decision support for the total cost of AI inference

**Status, 2026-12-07.** The manuscript retains the 21-case December 6 sensitivity replay from engine 0.1.12 and adds scoped low-bit task and M5 Ultra serving results. Step 6 remains open for the paired Spark and Google Cloud EU Sonnet 5.5 traces, eligible calibration observations and same-period company usage and invoices. `references.bib` comes from the DSS catalog source registry, and `literature.bib` contains research sources and project records. [Manuscript](manuscript.md) · [Latest evidence and open inputs](../docs/BENCHMARK_EVIDENCE_MATRIX.md#step-6-continuation-2026-12-07)

## 1 Introduction

### Problem and motivation

Organizations considering language-model inference must compare alternatives that differ simultaneously in capital expenditure, recurring expenses, technical capacity, model capability and contractual constraints. A cloud API, a dedicated GPU rental, an owned installation and a hybrid arrangement have different cost structures. A comparison based only on GPU purchase price or an API token price can omit personnel, electricity, memory capacity, workload variation and endpoint requirements. The project specification frames the problem as a decision-support task rather than an automatic procurement decision [@SPEC-02].

The proposed artifact is the AI TCO Decision Support System (DSS), a scenario-driven application that compares candidate deployments against feasibility constraints and ranks the candidates that remain. It makes formulas, input provenance, assumptions and result exports available for inspection. The value of this artifact is its ability to make assumptions and trade-offs explicit; its outputs should not be interpreted as guaranteed costs, legal determinations or empirical performance measurements.

### Proposed research questions

- How can a scenario-based DSS combine inference sizing, cost estimation and hard constraints to compare AI deployment alternatives?
- How do workload assumptions, infrastructure costs, feasibility thresholds and decision weights affect the candidates and ranking produced by the model?
- How can formula traces, data provenance and exportable results make the recommendation more inspectable?

These questions are candidate formulations, not claims about an approved thesis proposal. Design science provides a possible framing for the creation and evaluation of an information-systems artifact [@Hevner2004]. The final methodology, contribution and scope require agreement with the thesis supervisor.

### Intended contribution and boundaries

The implementation connects a catalog and reproducible scenario inputs to workload, sizing, performance, financial and multicriteria decision models. It supplies a web interface and a structured audit trail. Its contribution is a demonstrable decision process and a reusable implementation; evidence of better organizational decisions would require a separate user study or field evaluation. It does not establish that its seed prices, performance assumptions or quality benchmarks predict outcomes for a particular organization.

## 2 Background

### Inference workload and memory

Inference capacity depends on model weights, precision, runtime overhead, context length and concurrent requests. An autoregressive service also stores attention key and value state; this cache can grow with request length and concurrency. PagedAttention research discusses the memory-management challenges of serving variable-length requests and presents a particular allocation approach [@Kwon2023PagedAttention]. That paper motivates attention to memory management but does not validate this DSS's sizing equations or imply that the DSS models vLLM's allocator in detail.

The project's workload and physics specification defines inputs such as users, requests, context, prompt scaffolding and thinking effort [@SPEC-01]. The implementation distinguishes memory feasibility from performance: a pairing that fits is not automatically fast enough, and missing empirical data must not be presented as a measured result. Quantization changes memory needs and can affect model fidelity; catalog-specific agreement data and its provenance should be examined rather than assumed to generalize [@IND-03].

### Total cost and alternatives

The project models owned infrastructure through upfront capital costs and recurring components such as energy and personnel, with optional resale and additional scenario-controlled items. API alternatives depend on workload, token prices and selected endpoint assumptions. Dedicated rentals and hybrid deployments use different cost structures [@SPEC-02]. Energy and staffing inputs are catalog snapshots rather than universal tariffs or salaries [@IND-05; @IND-06].

The timeline is an undiscounted cumulative-cost comparison. It should not be called net present value or a discounted cash-flow analysis. A computed crossing is an integer month in this model, not proof that an investment will break even under real demand.

### Multi-criteria decision analysis

Hard filters encode mandatory conditions before preference scoring. The implemented weighted sum (SAW) and TOPSIS methods then compare admissible alternatives on cost, quality, effective throughput, latency, risk and popularity. TOPSIS is grounded in the multiple-attribute decision literature [@HwangYoon1981]. Normalization, missing-data treatment, weights and the candidate set affect results; a rank is conditional on these modeling choices. Rankings should be accompanied by sensitivity analysis and explanations rather than represented as objective proof of a uniquely best architecture.

## 3 Requirements

The active requirements are in `.kiro/specs/ai-tco-dss-mvp/requirements.md`; the web migration decision in `specs/09_WEB_FRONTEND_MIGRATION.md` supersedes older delivery-specific Streamlit directions. The following is a synthesis, not a replacement for those requirements.

Functional requirements include loading a provenance-bearing catalog, accepting a workload and financial scenario, calculating memory fit and cost projections, applying feasibility filters, ranking candidates, presenting independent simulators and exposing an audit trail. The audit must identify the selected candidate, show available formula traces and value origins, and allow JSON and CSV exports. The application must distinguish infeasible alternatives, missing benchmark data, invalid inputs and calculation failures.

Quality requirements include deterministic calculations for the same inputs, input validation, transparent sources, responsive light and dark layouts, keyboard-accessible controls and tests across the API and browser. USD is the calculation currency; EUR is a display conversion. An explicit FX override can alter USD values derived from EUR catalog inputs, whereas changing display currency alone must not alter the decision calculation [@ECB-FX].

Normal mode retains the selected use case, user count and preset while ignoring Expert-only values. Expert mode exposes additional scenario settings and ranking weights. A ranking weight cannot make an infeasible candidate pass a hard filter. These distinctions are important to both the requirements and the evaluation design.

## 4 Design

### Architecture and data flow

The active architecture separates the React/TypeScript frontend from a FastAPI adapter and Python services. The Python domain contracts, catalog repository, calculation engines and decision layer remain the computational authority. The web client presents typed results and handles interaction and formatting. Task 13 retired the Streamlit adapter, and the pure chart and formatting helpers remain for regression coverage. Engine/result 0.1.9 uses scenario schema 2. Legacy unversioned imports migrate with an explicit note and retain legacy-catalog behavior [@PHASE3-2026-11-17; @PHASE4-2026-11-17; @PHASE5-2026-11-26].

The single-Spark comparison illustrates how workspace and retained-state placement can change conditional admission. With five active requests and eight retained sessions, including the five active sessions, the model requires 106.77 GB with external workspaces or 138.77 GB with resident workspaces. Both cases use a modeled usable budget of 115.2 GB. The admission result depends on declared placement and occupancy. Runtime residency and service under load require separate observations [@PHASE5-2026-11-26].

A scenario flows from the UI through validation to the service layer. The service constructs candidate evaluations, applies hard filters, ranks feasible candidates and returns a `ScenarioResult` containing the recommendation, baselines, optional timeline, FX metadata, source registry and warnings. Separate memory and TCO simulator requests retain their own inputs and results. The shared KPI ribbon describes rank one, not the independently selected simulator candidate.

Catalog values use sourced wrappers with source identifiers, tiers and access dates. The generated `references.bib` reflects `data/sources.json`; a catalog source being present does not, by itself, establish the accuracy or continuing validity of every associated number. Assumptions are identified as assumptions [@ASSUMPTION-MVP; @ASSUMPTION-WORKLOAD-DEFAULT].

### Decision workflow and auditability

The candidate generator considers available deployment combinations and computes relevant facts. Filtering reports measured or calculated values and required thresholds; scoring applies only after filtering. SAW uses normalized criteria and weights; TOPSIS uses distances to ideal and anti-ideal points. Their rankings should be interpreted with the precise normalization and missing-value behavior implemented in the repository, not merely from the method names [@HwangYoon1981].

The audit drawer shares candidate selection with the ranking. It exposes existing engine traces and performance origins, source references and the active FX metadata. Hybrid components are shown separately; rental accounting is distinguished from the retained local calculation. JSON export contains the current service result in USD. The CSV ZIP contains ranking data and the scenario's 60-month timeline in the active display currency. The timeline anchor is identified and can differ from a non-on-premise winner; simulator results are independent. Export is disabled for pending or failed current calculations to avoid presenting an earlier result as current.

## 5 Implementation

### Core services and models

The repository uses immutable Pydantic domain contracts, a JSON-backed catalog repository, pure calculation engines and service orchestration. Workload calculations feed sizing and performance; the financial engines construct owned, rental, API, baseline and hybrid comparisons. The measured-first resolver chooses an applicable benchmark when one exists; otherwise the performance model reports a formula-derived value. The source of each available performance value is visible in the result.

Candidate enumeration and filtering are implemented in the decision layer. Hybrid feasibility uses explicit component facts and recalculates local demand at the local share (ledger C-042). Rental host RAM is treated as a server total and converted to a per-node sizing input (C-043). Workload inputs distinguish employee seats, peak requests, fleet-wide retained sessions, occupied prompt, target context, descriptive token quantiles, arrival descriptors and the requested TTFT statistic. Overlap and arrivals can remain unknown. Monthly volume provides average demand, and percentile targets require matching latency observations. Phase 3 enabled shared-server calculations and representation of fleet and dedicated-per-employee intent [@PHASE3-2026-11-17].

The enterprise fleet workflow repeats an explicitly selected local configuration as identical complete replicas. It applies an independent request-memory bound and prices a declared active and spare count using separate replica, shared and employee line items. The user can carry the applied workload into the fleet view from an empty recommendation. Dedicated-per-employee calculations remain outside this workflow. [Fleet implementation scope](../docs/UNFINISHED_TASKS.md#enterprise-fleet-planning)

### Interface and export

The web application uses React, TypeScript and Vite, with a FastAPI boundary over the Python services. Ranking, memory and 60-month TCO are separate views with a common KPI ribbon. The interface supports Normal and Expert scenarios, light and dark themes, accessible tables and explicit warning text. Charts retain documented palette and line-style meanings from ledger C-004; color is not the only status indicator.

The selected-candidate audit uses the existing result's traces and provenance. Deployment-specific cost traces are supplied for API, rental and hybrid candidates, while on-premise traces are retained from the engines. CSV conversion uses the result's FX rate, and JSON retains the full USD result. A prior independent TCO projection retains the FX rate from its successful request even if later scenario inputs change.

### Reproducibility

Python dependencies are managed through the repository's `uv` environment and frontend dependencies through npm. `scripts/verify.py` runs Python linting, formatting, type checking, catalog validation and tests. The combined verifier also runs frontend, Chromium and launcher checks; production cutover was completed in Task 13. The exact dependency versions and commands should be taken from the checked-in project files at the time of final submission.

## 6 Evaluation

### Evidence available at this snapshot

The phase 3 full Python run recorded 906 passes, 13 evidence skips and 3 historical expected failures. The phase 3 record also reports 34 component tests and 86 browser cases. The 2026-11-22 phase 4 continuation reports 917 Python passes across several runs, 13 evidence skips, 3 historical expected failures, one bibliography check failure at that snapshot, and five browser behavior passes. These checks establish software behavior. Empirical performance validation requires comparable external observations [@PHASE3-2026-11-17; @PHASE4-2026-11-17].

Browser checks cover both themes at desktop, tablet and mobile CSS widths, the audit selector, downloads, empty/error states, stale-response handling and keyboard interactions. Python checks compare API payloads with service outputs and exercise export round trips. These checks support claims about implemented behavior and regression coverage; they do not demonstrate external validity of the cost and performance estimates or user effectiveness.

Do not reuse historical candidate counts or winners as current results without reproducing their exact scenario, catalog snapshot and engine version. The current interface labels the rank-one result as a provisional modeled candidate, discloses modeled monthly token load and separates requirement support from unknown evidence. The evidence-backed ranking gate remains unmet where task quality or service-performance evidence is insufficient [@MILESTONE-A-2026-11-17].

### Evaluation still needed

1. Define a reproducible scenario matrix varying user demand, concurrency, context, electricity, staffing, rates and deployment constraints. Report the full input and catalog snapshot.
2. Compare measured and predicted decode, prefill and end-to-end latency under matched model, precision, hardware, context and runtime conditions. Report sample size, source quality, errors and exclusions; avoid equating a software test pass with predictive accuracy.
3. Examine rank sensitivity to weights, missing data and normalization, and check whether small plausible changes alter feasibility or the preferred deployment.
4. Validate economic assumptions with representative procurement, operations and workload data, including uncertainty ranges and omitted costs.
5. If the research question concerns decision quality or usability, conduct a separately designed and approved evaluation with intended users; record task outcomes and limitations without claiming findings before the study is run.

### Enterprise fleet software acceptance case

Under default Agentic Coding assumptions, 188 seats admit one provisional single-deployment candidate and 189 seats admit none at five peak requests. At 2,000 seats and 500 peak requests, the fleet planner carries over eight retained sessions and 6.6 billion modeled output tokens per month. At the configured 128,000-token context, Qwen3.8 Flash Next INT2 models 83 resident request slots per four-GPU RTX PRO 6000 replica. Dividing 500 by 83 and rounding up gives seven active replicas, or 28 GPUs with zero spares.

At the default FX rate the catalog hardware estimate is $500,192. The complete cost projection requires the applicable replica, shared and seat budgets. The reproduction tests software behavior under the declared assumptions. Joint placement, successful output throughput, client latency, exact-artifact task quality and recovery after replica loss require separate measurements. [Enterprise reproduction](../docs/ENTERPRISE_SCALE_AND_ADAPTIVE_ROUTING_2026-11-12.md#current-188-seat-cutoff-and-2000-seat-fleet-case)

### Case studies for the evaluation design

Hugging Face's paired evaluation under Pi reports improved task success for a Qwen3.8-27B LoRA and fewer tool calls among tasks both variants solved. The BF16 vLLM trials with thinking off give 20 versus 33 solved tasks on SWE-bench Pro hard-51 and 34 versus 48 on the 86 paired Terminal-Bench 2.1 tasks. The separate Terminal-Bench comparison across both thinking settings uses an 83-task intersection. The trial archive identifies the step-160 run and records Pi 1.5.2 where version metadata is available. Exact deployment matching requires the evaluated weight revisions and their link to the served artifact. Estimating cost per successful task also requires token and tool consumption across all attempts, including failures and retries [@HF-HARNESS-ADAPTERS-2026; @HF-QWEN38-PI-2026; @HF-PI-EVAL-TRAJECTORIES-2026].

Invergent's eight RTX 5090 comparison shows how runtime and KV placement affect time to first token when the same weights fit. Its short prompts, closed-loop clients and reported median define the limits of that evidence. Separately, Taalas HC1 illustrates how hard-wired weights can tie hardware lifetime to the usefulness of a specific model. Its vendor comparison motivates a future fixed-model scenario with separate upgrade and quality constraints. AMD confirmed the acquisition closed on November 17, 2026 [@SUROGATE-GLM-8X5090-2026; @TAALAS-HC1-2026; @AMD-TAALAS-CLOSE-2026].

Swiss Safe's pruned DeepSeek V4.1 Flash 1017 checkpoint provides a case for evaluating a private coding team on two RTX PRO 6000 Workstation Edition GPUs. Its published expert selection keeps 192 of 384 routed experts per layer across 40 layers and preserves top-6 routing. The RAM-backed Engram profile used 24 clients sharing up to 20 active request slots and partly offloaded KV to RAM. The vendor reports 11,100 uncached prompt tokens/s and 214 accepted output tokens/s over active batch intervals. Its distinct SSD-backed profile supports up to four active requests and reports a 3.78-million-token GPU KV pool, enough by token count for three full 1,048,576-token contexts. These profiles motivate sensitivity to offload placement, runtime settings and shared service load. The public materials lack the exact benchmark build, request-level workload and client drain trace needed to derive successful throughput, p95 TTFT and terminal counts [@SWISSSAFE-LINKEDIN-2026; @SWISSSAFE-192E-CARD-2026; @NVIDIA-RTX-PRO-6000].

Swiss Safe's pinned release card reports 90/113 on DeepSWE v1.1. The later card reports 91/113 (80.5%) and both revisions report 77/89 (86.5%) on Terminal-Bench 2.1. Datacurve confirms the rounded 73% and 74% DeepSWE reference scores for the max-effort GPT-5.6 Sol and Claude Opus 5 runs. Swiss Safe tuned its own harness and the public material lacks task-level logs and matched comparisons, so the combined setup's result cannot isolate the effect of pruning or establish cross-model superiority. The Terminal-Bench result is below the two commercial reference values in the card [@SWISSSAFE-192E-CARD-2026; @DATACURVE-DEEPSWE11-2026].

Penkin's rental chart estimates 9–10 cents per resident agent-hour for both H200 and B300 and 13–14 cents for B200. It assumes a full 262K-token context for Qwen3.6-35B-A3B and varies replica topology between one model copy per GPU and TP=2. The five server rents reconcile to eight times Silicon Data's November 25 neo-cloud rates, rounded to whole dollars. The H200 midpoint is approximately 30% below B200's, while B200's is 42% above H200's. NVIDIA lists 141, 180 and 288 GB per GPU for H200, B200 and B300, respectively, and different bandwidth. Treat the chart as a dated residency-cost sensitivity. Its assumed resident slot counts are unpublished, and cost per completed task depends on successful tasks per server-hour and latency under load [@PENKIN-AGENT-HOUR-2026; @SILICON-DATA-GPU-INDEX-2026; @NVIDIA-HGX-HBM-2026].

The [evidence manifest](../docs/evidence/linkedin_ingest_2026-11-26/manifest.json) preserves the pinned artifacts, the original rental chart and the dated rental-rate cross-check.

NVIDIA's Qwen3.8-27B NVFP4 QAD checkpoint illustrates why the evaluation should identify the exact artifact. The published shards total 19.90 GB alongside 55.56 GB for the BF16 release. NVIDIA's paired Terminal-Bench 2.1 score moves from 77.25 to 76.69. Compare the same coding tasks at fixed concurrency and context, with peak device memory, client p95 TTFT and cost per successful task recorded separately [@SCHMIDT-QWEN-QAD-2026; @NVIDIA-QWEN38-27B-QAD-2026; @HF-QWEN-3-8-27B].

The GLM-5.3-Flash Flare case illustrates the cost of switching a shared server back into inference. A community report describes 29 seconds from cold launch to first token on a two-GPU deployment of a modified checkpoint. A separate operator write-up reports a 34-second launch-to-serving result. The linked artifact contains the checkpoint shards. Record startup and recovery separately from warm per-request TTFT, and capture the runtime package and load trace for any evaluated deployment [@BALK-GLM-FLARE-2026; @WATCHMESHIP-GLM-FLARE-CARD-2026; @WATCHMESHIP-GLM-FLARE-OPS-2026].

Requesty's gateway observations motivate stratifying hosted prompt-cache savings by elapsed time, reusable prefix and endpoint. Anthropic documents a five-minute default lifetime for enabled caching and an optional one-hour lifetime. The policy clock starts with the request, so a long generation reduces time available for a follow-up. The current DSS uses a scalar cache-read share and two input prices. A trace-based extension would reconcile uncached input, cache reads and separately metered writes before pricing tasks [@JAIGU-REQUESTY-CACHE-2026; @ANTHROPIC-PROMPT-CACHE-2026; @OPENAI-PROMPT-CACHE-2026].

The [December evidence review](../docs/BENCHMARK_EVIDENCE_MATRIX.md#quantized-checkpoints-cold-start-and-prompt-cache-expiry-2026-12-05) records the source limitations and follow-up measurements.

## 7 Limitations

The corrections ledger and dated phase records document known deviations. Strict calibration admitted 0 of 12 decode observations and 0 of 1 prefill observations. Prediction errors remain undefined for both phases. The external Spark Q4_K_M microbenchmark times each phase separately under conditions outside the current formula's scope. The Strata Q2_0 and IQ3_S results establish outcomes for those packs on one RTX 3090. Quality and tool reliability for the DSS's modeled Mac artifacts require their own matched runs [@PHASE4-2026-11-17; @LOCAL-AI-BENCH-2026]. [Calibration decisions](../docs/BENCHMARK_EVIDENCE_MATRIX.md#u-02-and-u-03-benchmark-recovery-and-strict-calibration)

Some catalog numbers are assumptions rather than verified current prices, and source quality varies. Missing quality scores can exclude candidates under quality floors (C-025). The ledger records simplified license representations for some models, so an application's compliance result is not a substitute for reviewing current license terms, data-processing contracts, residency and organizational policy (C-015/C-017). An endpoint's modeled location alone cannot prove legal compliance.

Other model limitations include simplified multi-node decode scaling (C-011), incomplete multi-node cabling costs (C-033), and remaining fleet/joint-placement and loaded-capacity gaps. The phase 3 workload descriptors do not yet form a queueing or service model, and declared peak concurrency is not validated loaded-SLA evidence. Salary, utilization and demand estimates are scenario inputs, not observations of a particular enterprise. Some independent sources are vendor or community material and must be distinguished from peer-reviewed research.

The current implementation does not establish a discounted NPV, a statistical confidence interval, a production SLA, a comprehensive lifecycle assessment or a causal estimate of savings. Test results show conformance to specified behavior, not correctness of all underlying assumptions. The default workload is explicitly a placeholder awaiting organizational data [@ASSUMPTION-WORKLOAD-DEFAULT].

## 8 Future work

The private intake records the reporting period, provisional actual spend
and an output-volume sensitivity. Match the invoice and LiteLLM workload
to the same cohort and document assumptions before comparing deployments.
Confirm which figures may be reported in the manuscript.
[Company data intake](../docs/UNFINISHED_TASKS.md#company-data-intake)

The 512 GB TensorFold measurements cover the tested short and roughly 8K loads,
and the 512 GB Memory fit estimate covers the modeled state budgets. Fleet
evaluation needs measured placement of active and retained state, target INT2
load, replica-loss recovery and complete system and networking prices.
The fleet operator can run the load and recovery trials. Procurement can
obtain itemized system and fabric quotes [@SASHAMIT-M5-ULTRA-2026].
[M5 operating-point evidence](../docs/BENCHMARK_EVIDENCE_MATRIX.md#u-07-m5-ultra-shared-serving-and-retained-state) · [RTX quote scope](../docs/BENCHMARK_EVIDENCE_MATRIX.md#u-08-complete-rtx-server-and-network-quote)

Obtain one drained trace from the Spark operator and one from the Google
Cloud EU Sonnet 5.5 endpoint operator. Each run needs five cold submissions
within 10 ms, 127,500 actual prompt tokens, a 500-token output budget, the
raw client events, original attempt totals and a same-run manifest. Reconcile
both traces before comparing service outcomes and cost per successful task.
[Trace intake checklist](../docs/REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

Task 13 completed production serving, concurrency and performance checks, CI and retirement of the legacy Streamlit adapter. Later work added workload and deployment semantics, artifact and task-evidence matching, and modeled fleet sizing and cost. Empirical calibration remains open. [Current progress](../progress.md) · [Open work](../docs/UNFINISHED_TASKS.md)

Subsequent research can improve calibration with independent measurements; resolve the ledger's contract and data issues; model uncertainty, price changes and time-varying demand; evaluate discounting as a separately specified extension; broaden the catalog with verified provenance; and study ranking stability. Legal, security, operations and sustainability assessments require additional evidence and should not be inferred from the current numeric score.

For the thesis, confirm the research questions and institution's required structure, establish a versioned evaluation dataset and scenario protocol, document citation access dates where appropriate, and distinguish design intentions from executed experiments. Validate every external source and historical claim again before final submission.

## Update log

- 2026-11-09: Created a sourced working draft from repository progress, active specifications, the corrections ledger and the generated catalog bibliography. Added separately linked academic literature. Research questions and future evaluation activities remain proposals for author review; historical test counts are labeled as a snapshot.
- 2026-11-22: Reconciled implementation and evaluation notes with the verified phase 3 workload/deployment semantics and phase 4 artifact/task evidence contract. Retained explicit empirical, quality, loaded-SLA and fleet limitations; no thesis claims of completed calibration were added.
- 2026-11-26: Added primary references and evidence limits for Pi harness adaptation, the Surogate load comparison and Taalas HC1. Added relative links to the three internal phase references.
- 2026-11-26: Added the Swiss Safe two-GPU serving case and Penkin's rental sensitivity, with pinned sources and a dated price check.
- 2026-11-26: Recorded the fleet workflow, the 188/189-seat regression and the 2,000-seat software acceptance case. Added the remaining measurement conditions for fleet feasibility.
- 2026-12-05: Added Qwen NVFP4 QAD, GLM Flare cold-start and hosted prompt-cache cases for the evaluation design.
