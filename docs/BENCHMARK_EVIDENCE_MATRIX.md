# U-02 benchmark evidence matrix

## Step 6 continuation, 2026-12-07

### Matched Spark and Google Cloud EU trace intake

The local screen found 28 evidence JSONL files in the two November public
benchmark archives. They contain llama-bench timings and Strata setup records.
The 67 ZIPs under `docs/` contain verification and browser artifacts. The
standalone `trace.jsonl` in the local test-output tree identifies itself as
`synthetic`. No primary run qualified on either arm.

| Public lead | Observed scope and eligibility |
|---|---|
| Kosztolany's Qwen3.8-27B Spark experiments | The long-depth measurements are single-stream. The controlled 8/12-stream comparison uses a cache-heavy multi-turn workload with 32K inputs. These are separate operating points from the cold five-request burst. [Operator benchmark](https://github.com/kosztyua/Qwen3.8-27B-DGX-Spark/blob/main/README.md#benchmarks) |
| Leimroth's Single-Spark Scorecard | The concurrency instrument uses one, two and four requests. The wait instrument reports median time to the first word on separate short, 8K and 32K prompts. Its task instrument offers a lead for collecting tool evidence. [Publisher methodology](https://www.scottleimroth.com/ai-technology/spark-benchmarks/single-spark) |
| Sonnet 5.5 provider monitoring | OpenRouter publishes provider availability and may route around upstream errors. Modelstatus republishes rolling OpenRouter windows for the Europe route. The pages lack the defined burst, a direct Google Cloud EU run manifest and drained client attempt events. [Gateway methodology](https://openrouter.ai/anthropic/claude-sonnet-5.5) · [Endpoint monitoring](https://modelstatus.dev/compare/endpoints/anthropic/claude-sonnet-5.5?range=7d) |

| Who can supply the input | Missing input and next action |
|---|---|
| Spark operator | Pin the upstream and INT4 pack revisions and digest, runtime build, launch settings, KV dtype and placement, speculation and retained state. Run the common workload and export the original harness counts, manifest and drained client events. |
| Google Cloud EU project or endpoint operator | Record the observable request and response model IDs and served revision, EU route, tier, gateway, quota and retry/fallback settings. Run the common workload and export the original harness counts, manifest, drained client events and billable usage across attempts. |

Each arm must capture five cold submissions within 10 ms with 127,500 actual
prompt tokens, a 500-token output budget and 128,000 occupied tokens. Use the
same task mix and record the prompt identifiers, tokenizer, cache preparation,
warmup and drain boundaries, first-token timestamps, retries and final token
counts. Cross-check original attempt totals before running the offline
reconciler separately on each arm. Compare client p95 TTFT with sample counts
and successful output throughput over the drained window. Task success
requires per-task outcomes under a common rubric. Cost per successful task
requires charges or measured local cost inputs covering all attempts and an
explicit cost boundary. All four empirical results are currently unavailable.
[Trace protocol](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

### U-02 and U-03 benchmark recovery and strict calibration

The MacStories-linked Hugging Face revision API still returned HTTP 404. The
repository API returned 200. The article establishes the oMLX version, mixed
oQ4e checkpoint label and MTP setting. The MacStories operator or pack
publisher can supply a historical manifest and shard digests. The operator
would also need to supply the live KV dtype, build and settings for the
recorded requests. The Strata maintainer can recover the actual decode prompt,
output depth, pack/build, drafter, cache and timing protocol for the 4.7 tok/s
result. The separate prefill runs have their own prompt lengths.
[MacStories source details](#m--macstories-prompt-series) · [Revision probes](#model-revision-investigation) · [Strata source details](#s--strata-maintainer-observation)

The November 19 Spark microbenchmark supplies independent timings for a
pinned Qwen3.8-27B Q4_K_M GGUF at 2 GHz with FP16 K and V and all GPU layers
requested. Recomputing each sample as tokens divided by elapsed time from the
native JSON reproduced both published rates and standard deviations.

| Phase | Native operating point | Repetitions | Mean (sample SD), tok/s | Range, tok/s | Strict decision |
|---|---|---:|---:|---:|---|
| Decode | Zero prompt and depth, 128 generated tokens | 5 | 10.7488 (0.0044) | 10.7411–10.7513 | Standalone generation and a mixed GGUF outside the resident formula's exact quantization support. |
| Prefill | Zero prior depth, 512 prompt tokens, no generation | 5 | 892.52 (14.22) | 882.45–916.00 | Isolated, independent phase timing for the same mixed GGUF. The formula's uniform quantization assumptions prevent a strict error comparison. |

[Operator methodology and pinned artifact](https://gist.github.com/jlacroix82/4058d682026e3a863ca4d7e5299b7958) · [Native timing JSON](https://gist.githubusercontent.com/jlacroix82/4058d682026e3a863ca4d7e5299b7958/raw/4422c37c1864125832f59a0c1c05bb4ddc0b1c82/llama-bench-qwen38-gb10.json)

The offline `ai-tco-calibrate` CLI reproduced the existing CSV byte for byte.
Decode coverage is 0/12. Six legacy rows lack verified prompt or execution
facts, five MacStories rows have unknown KV and unsupported mixed precision
and speculation, and one Strata row lacks run facts and an offload formula.
Prefill coverage is 0/1. Its source also supplies the formula input, with
incomplete prompt and timing conditions. The new external microbenchmark lies
outside these catalog counts. Both metric error distributions and MAPE
remain undefined. No parameters were fitted. A Mac/Spark benchmark operator
can collect independent raw phase timings with a pinned compatible pack,
recorded occupied depths, single-stream execution, uncached prefill and
speculation disabled. Reserve held-out runs and depths before any fitting.
[Calibration CSV](../reports/calibration.csv) · [Eligibility policy](BENCHMARK_MATCHING_POLICY.md#formula-calibration-boundary)

### U-04 offload, U-05 task quality and tools, and U-06 hosted coverage

**Offload.** The local-ai-bench Strata study on one RTX 3090 reports phase
telemetry for GSQ-RCO Qwen3.8 Flash Next. For IQ3_S it reports PCIe ingress
of 11.6 GB/s in prefill and 3.47 GB/s in decode. For Q2_0 the corresponding
rates are 8.42 and 0.78 GB/s. The profiles are from three fresh prompts per
phase and sample at 0.1 s. The rates describe the reported phase workloads.
They do not resolve transfer and compute overlap or the DeepSeek/RTX 5070
execution path. The Strata maintainer or instrumented host operator can provide
same-run per-tier residency, bytes by transfer path and CPU/GPU timings with
overlap for each phase. A tier-aware estimate would then need separate
validation runs. [Operator recipes and telemetry](https://www.local-ai-bench.org/#recipes) · [Archived Strata inputs](U02_RUN_FACTS_CONTINUATION_2026-11-12.md)

**Task quality.** Two local-ai-bench run cards use the same RTX 3090,
Strata image ID and mini-swe-agent revision. Both identify the GSQ-RCO pack
repository at revision `ed59f92082b1e93c0e96d60a8b11aab089b52f09`, a
131,072-token context setting and INT8 KV. The IQ3_S pack solved 48/50 and
Q2_0 solved 46/50 on the same operator-curated September task slice. Matching
the public per-task rows by ID gives 45 joint successes, three IQ3_S-only
successes, one Q2_0-only success and one evaluation error common to both.
The low-bit comparison was exploratory. The exact two-sided McNemar p-value
is 0.625 from the four discordant pairs. The run cards identify different
dirty benchmark commits, so the results describe the configurations as run.
[IQ3_S run card](https://www.local-ai-bench.org/#run-20261009T010206Z-strata-qwen3.8-flash-next-gsq-rco-iq3_s-128k-rtx-3090-24gb-gpu2-quality_eval) · [Q2_0 run card](https://www.local-ai-bench.org/#run-20261009T174849Z-strata-qwen3.8-flash-next-gsq-rco-q2_0-128k-rtx-3090-24gb-gpu2-quality_eval) · [Task selection and analysis](https://www.local-ai-bench.org/#dec-T43)

**Tool reliability.** The same cards list 3,366 versus 2,748 tool calls and
one versus zero responses with malformed calls for IQ3_S and Q2_0,
respectively. They record one versus three output truncations and zero
versus one other agent format error. Tool-call counts and malformed-response
counts use different units. Per-task rows reproduce tool-call totals.
Evaluation of the recommended Mac deployment still needs the operator to
pin both precise packs, template, parser and harness, repeat shared tasks
with expected and actual tool actions, and log valid execution, retries,
failures and intended loaded service. The archived one-seat replay admits
the M5 Max 128 GB Flash Next INT2 row provisionally with model-reference
quality. It excludes the INT3 row at the five-request modeled peak.
[Run cards and cohort](https://www.local-ai-bench.org/#dec-T43) · [One-seat replay](evidence/thesis_sensitivity_2026-12-06.json.gz)

**Hosted API.** The Google Cloud EU endpoint operator can provide the
versioned, drained run in the trace intake above. Gateway aggregates establish
neither an applicable client p95 nor successful output throughput for the
saved operating point. The current gap is missing matched evidence. No
measured threshold failure has been established.
[API operating-point matching](REMODELING_PHASE6_API_2026-11-26.md)

### Company usage, invoice and hosted cache intake

The private intake still contains the original Power BI material and modeled
output-volume scenario. The company-wide LiteLLM export, same-period invoice
lines and publication permission are pending. Input paths under
`reports/private/` are covered by the repository's existing ignore rule.

| Who can supply the input | Missing input and next action |
|---|---|
| Company LiteLLM administrator | Export all attempts for the reporting month, with request/usage IDs or grouped billing keys, timestamps and time zone, account/project, model revision and route, retries/outcomes, and input, output, cache reads and writes by billing class. Document meter semantics and export coverage. |
| Finance or provider billing administrator | Export matching account/service/SKU invoice lines with the usage unit, rate, period, net charges, fees, credits, commitments, currency and tax treatment. Identify recurring, minimum and usage-based charges so the migration case can estimate the portion actually avoidable. |
| Company data owner | Confirm permission in writing for the specific aggregates, attribution or alias, and identifying details eligible for thesis publication. |

Match usage and invoices by reporting period, account, model/service and
billing class. Record unmatched rows and differences separately. For the
hosted cache sensitivity, first reproduce billed charges using disjoint
ordinary input, cache reads, writes by retention tier and output, plus
applicable fees. Then vary pause length or prefix reuse on the same
task mix and dated rate schedule. Label those variants as counterfactuals.
Observed charges, avoidable spend and an invoice-backed cache sensitivity
remain pending. [Company intake](UNFINISHED_TASKS.md#company-data-intake) · [Cache methodology](../thesis/manuscript.md#32-cost-model-and-hosted-prompt-caching)

### U-07 M5 Ultra shared serving and retained state

The Round 7 source uses the TensorFold GLM-5.3-Flash-MLX-4bit-MTP pack at
`d2b17f5253440224422b150705c1109a9a3a0368`, TensorFold 1.2.10 and 512 GB
M5 Ultra Macs. The selected rows
below use one server per Mac and pre-connected client sockets, with an empty
prompt cache after warmup and a 256-token output budget. Receipt rows were
grouped by step and repetition. Each selected attempt completed. The
nearest-rank client p95 uses the first-token observations from that repeat.

| Setup | Actual input range | Completions per repeat | Client p95 TTFT range | Published median aggregate end-to-end tok/s |
|---|---:|---|---:|---:|
| One Mac, 8 simultaneous | 87–98 | 8/8 across three repeats | 1.557–1.569 s | 120.3 |
| One Mac, 16 simultaneous | 86–104 | 16/16 across three repeats | 3.010–3.024 s | 135.6 |
| Two independent Macs, 16 simultaneous | 88–105 | 16/16 across three repeats | 1.581–1.589 s | 243.0 |
| Two independent Macs, 32 simultaneous | 89–110 | 32/32 across three repeats | 3.056–3.065 s | 271.8 |
| Two independent Macs, 8 simultaneous | 8,019–8,028 | 8/8 in one repeat | 34.819 s | 51.5 |

The publisher's aggregate rate uses elapsed time from first submission to
last completion. The CSV exposes per-request latencies and outcomes. It
lacks absolute client start/end timestamps, and the companion results JSON
named in the methodology is absent at the pinned commit, so the aggregate
rates are attributed to the publisher. The 127,996-token prefill result is a
separate single-request trial. The raw simultaneous-connect check completed
32/32 on the two TensorFold replicas. The tensor-parallel GLM-Tandem setup
completed 9/32 under the same burst category. Those are connection and
serving outcomes. No replica failed over in those tests.
[Pinned methodology](https://github.com/SashaMIT/GLM-5.3-Flash-320B-MoE-141-tok-s-on-2x-Mac-Studio-M5-Ultra-512GB/blob/c7bb022a1f8a619c72683f60263689a87d007029/BENCHMARKS.md#23-round-7-many-users-ladder-and-crossover-4-bit-lossy-t0-reasoning-effort-low-max_tokens256-cached0) · [Pinned request receipts](https://github.com/SashaMIT/GLM-5.3-Flash-320B-MoE-141-tok-s-on-2x-Mac-Studio-M5-Ultra-512GB/blob/c7bb022a1f8a619c72683f60263689a87d007029/receipts/r7-part2-requests.csv) · [Runtime maintainer on drafting at load](https://github.com/ashhart/TensorFold/issues/4311)

A separate 512 GB oMLX 0.8.3 run shows local warm-prefix reuse with
DeepSeek V4.1 Flash 1017 oQ4e and native MTP. The nominal 64K test logged
59,276 cold prompt tokens and 57,344 cached tokens of a 59,318-token warm
prompt. First generated token took 28.918 s cold and 2.027 s warm.
The first visible token on the warm request took 3.898 s. It establishes
same-machine prefix reuse for that arm. The operator's two-Mac oMLX
clustering report separately times one request at a time using a different
DeepSeek pack. [Pinned warm-cache CSV](https://github.com/l8w8/videos/blob/845463b7ea8a52dc33e8f46a9dd9bcb95ea45005/2026/002-m5-ultra-mtp-engine-updates/evidence/t5-long-context.csv) · [Single-stream clustering report](https://chrisdag.me/local-llm/mac-studio-clustering/)

| Missing deployment evidence | Who can supply it and next action |
|---|---|
| Retained state under the target load | The M5 serving operator can record placement, occupancy and eviction of active and eight separately identified retained sessions, including KV or recurrent state and tool workspaces. Record resident bytes and what can be replayed, transferred or restored. |
| Loaded service for the exact target INT2 artifact | The M5 serving operator can run the target five-request, 128,000-occupied-token load on a pinned pack/build with observed placement. Capture submissions through drain, first-token samples, successful throughput and task outcomes. Repeat at the intended per-replica peak before applying the result to the enterprise fleet. |
| Routing and failover | The deployment or gateway operator can run a replica-loss drill during the same load, with declared spares and routing/session policy. Record detection and reroute times, restoration or recomputation, retries and terminal outcomes, lost or duplicated work and p95/throughput after recovery. |

The DSS 512 GB Memory fit estimate remains a sizing result for the specified
model and state budgets. The observed short-prompt rates and local cache
reuse apply to the measured artifacts and workloads above.

### U-08 complete RTX server and network quote

Nelpx lists GIGABYTE platforms for four- and eight-GPU configurations and
publishes a Server Edition card price. Supermicro also lists integrated
eight-GPU systems and separate compute, service and management networks.
NVIDIA specifies different cooling and power ranges for the Server,
Workstation and Max-Q editions. These sources identify purchasable
configurations and quote contacts. Complete dated system prices remain
pending. [Nelpx configurator](https://www.nelpx.de/rtx-pro-6000-server-konfigurieren-kaufen) · [Supermicro system specifications](https://www.supermicro.com/en/products/supercluster/srs-48uac-rtxpro) · [NVIDIA edition specifications](https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000-family/)

| Quote scope | Required lines |
|---|---|
| Per replica | Chassis and board SKU, exact RTX PRO 6000 edition and quantities, per-GPU power cap and PCIe topology, CPU, ECC host RAM, boot and local data storage, rail kit, PSUs and redundancy, cooling and site operating limits. |
| Shared networking | NIC/DPU SKUs and port rates, switch models and counts, fabric and uplink topology, Ethernet/RDMA or InfiniBand configuration where applicable, redundant links, optics/DACs/fibre and licenses. Include client, management and cluster traffic and identify how many ports remain available at the target quantity. |
| Facilities and support | Rack, PDUs, power feeds, air/liquid cooling and associated installation costs, idle and loaded whole-system power assumptions, installation and commissioning, warranty, spares and replacement SLA. |
| Commercial terms | Unit and quantity prices, currency, VAT and freight basis, quote validity, lead times, applicable software subscriptions and recurring support. Keep per-server, one-time shared and recurring items identifiable. |

A hardware integrator and network supplier can price the same target site
and bill of materials. For the purchase comparison, procurement can request
one complete eight-GPU server and a separate configuration with two
four-GPU replicas. For the enterprise memory lower bound, request seven active
four-GPU replicas and a separately priced spare. Review the chosen topology and whole-host
power against the quote before using it in TCO. The applicable terms for
external hosting of Kimi and Qwen artifacts still require confirmation from
the model publishers or their licensing contacts and the organization's
contract owner for the exact service arrangement.

**Strict calibration after the 0.1.12 corrections, 2026-12-06.** The scan considered 12 decode observations and one prefill observation. Zero met the matching and independence criteria, so mean absolute percentage error is unavailable. The paired Spark and hosted API traces remain the next evidence input for the loaded-service comparison. [Calibration report](../reports/calibration.csv) · [Trace intake protocol](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

**Phase 6 source review, 2026-11-26:** exact Spark and versioned API matching
are implemented in software. The public sources reviewed supply separate
serving summaries or endpoint identity, and the matched same-run client events
are still missing. [Spark evidence review](REMODELING_PHASE6_2026-11-26.md#evidence-review)
[API evidence review](REMODELING_PHASE6_API_2026-11-26.md#primary-evidence-reviewed)

### Quantized checkpoints, cold start and prompt-cache expiry, 2026-12-05

| Source | Verified scope | Use and remaining evidence |
|---|---|---|
| Qwen3.8-27B NVFP4 QAD | Pinned Hugging Face file metadata lists 64 NVIDIA safetensors totaling 19,899,236,696 bytes and 18 Qwen BF16 safetensors totaling 55,563,006,776 bytes. That is a 64.19% reduction in checkpoint bytes. NVIDIA reports Terminal-Bench 2.1 at 77.25 vs 76.69 and GPQA Diamond at 88.19 vs 87.94 for BF16 and QAD respectively. The largest absolute difference across the six reported scores is 0.56 points. [Schmidt post](https://www.linkedin.com/feed/update/urn:li:activity:7533914122661351424/) · [Pinned NVIDIA card](https://huggingface.co/nvidia/Qwen3.8-27B-NVFP4-QAD/blob/cd46ab575a5a687f0bc3e54251016fc2cc1a6aef/README.md) · [QAD file metadata](https://huggingface.co/api/models/nvidia/Qwen3.8-27B-NVFP4-QAD/revision/cd46ab575a5a687f0bc3e54251016fc2cc1a6aef?blobs=true) · [BF16 file metadata](https://huggingface.co/api/models/Qwen/Qwen3.8-27B/revision/37561816e66b5b9153b1b64c10968c18c1e6f4a0?blobs=true) | Evaluate the two pinned artifacts on the same coding tasks with matched context, concurrency and decoding. Capture task IDs, run outcomes, runtime version, KV precision, peak GPU allocation and client latency. The shard sum measures disk footprint. The board memory and service claims require their own run. This case is specific to Qwen3.8-27B. |
| GLM-5.3-Flash on two RTX PRO 6000 Blackwell GPUs with Flare | Balk reports 29 s from cold launch to first token and 168.6 GiB streamed in 15.7 s for a modified checkpoint. The linked pinned repository contains 36 checkpoint shards. A separate operator write-up reports a 34 s launch-to-serving observation after preparing a runtime package and about 50 min of one-time export work. [Balk post](https://www.linkedin.com/feed/update/urn:li:activity:7532281218139144192/) · [Pinned checkpoint card](https://huggingface.co/watchmeship/GLM-5.3-Flash-QAD-ablit-FLARE/blob/ba9926c1f622cfe2ffbb1a02b09ad36d834cc859/README.md) · [Operator write-up](https://huggingface.co/blog/watchmeship/glm-flare-cold-start) | Treat cold startup as a deployment availability and cost input for servers that switch workloads. Obtain the exact runtime package and timestamped repeat logs. Measure launch, readiness, first token, and end-to-end handback separately from warm p95 TTFT. Inspect the checkpoint's additional license terms before any catalog consideration. The linked card does not provide the runtime package or raw boot trace for the 29 s measurement. |
| Requesty gateway prompt-cache reads | The author reports about 96% cached input for short Claude gaps and 9% after five minutes. About 90% was reported for GPT through 30 minutes before a drop to 5%. DeepSeek was at 62% after 30 minutes, and GLM at 47% after 15 and 18% after 30. These are aggregate gateway observations, with model revisions, route mix, TTL distribution, bin counts and denominator details unpublished in the post. [Jaigu post](https://www.linkedin.com/feed/update/urn:li:activity:7533123055624302592/) | Use the values to motivate idle-gap sensitivity. Anthropic documents a five-minute default for enabled caching and an optional one-hour lifetime; timing starts at the beginning of a read or write request. OpenAI documents model- and API-specific policies. Track uncached input, cache reads and separately billed writes with elapsed time, stable prefix, model, route and date. Treat an expired prefix according to actual counters and billing, which can include a new cache write. [Anthropic policy and counters](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [OpenAI retention policy](https://developers.openai.com/api/docs/guides/prompt-caching#cache-lifetime) |

The current API baseline multiplies the configured cache-read share by the
cached-input rate and charges the remainder at the ordinary input rate.
The cache study motivates a trace-based extension using observed read, write
and uncached token counts by billing class. The QAD and Flare cases motivate
artifact-specific comparisons. They supply no matched calibration row for the
saved Spark or API workloads. [Current API cost calculation](../src/ai_tco_dss/engines/baselines.py#L91)

### Public evidence follow-up, 2026-12-05

| Source | Verified scope | Eligibility and next evidence |
|---|---|---|
| SparkLab single-DGX-Spark Qwen3.8 Flash Next comparison | The versioned result contains per-request timing and usage, fixed workloads, three runtimes and checkpoint verification. Its measured arms use one client, a 12,288-token limit, BF16 KV and three speculative steps. [Pinned result](https://github.com/sixteen-miles-labs/sparklab/blob/5f5c3465b8a8d4b0d736e9114d70ce4c9cbcef56/benchmarks/gb10/results/GB10-QWEN38-FLASH-NEXT-FRAMEWORKS-001.json) | Independent short-request evidence. The loaded Spark comparison still needs five cold requests with 127,500-token prompts. Strict calibration for the saved formula needs a compatible artifact and execution protocol. |
| Sogni 512 GB Mac Studio and four-Spark comparison | The operator reports GLM 5.3 Flash on the Mac at 128K with up to four concurrent clients and a 2,048-token output budget. oMLX and TensorFold used different checkpoint builds. The charts time aggregate output from first streamed token to last, and the per-request records are held by the operator. [Operator write-up](https://demo.sogni.ai/four-sparks-one-mac/) | Shared-serving evidence for the reported configurations. The INT2 fleet case still needs the target artifact, matching concurrency and retained-state settings, and a trace spanning submission through drain for the DSS's successful-output metric. |
| Requesty's prompt-cache cost follow-up | Describes 30 days of gateway traffic, a pause-miss definition and estimated avoidable write-versus-read cost. The publisher reports aggregate results. [Gateway methodology](https://www.requesty.ai/blog/claude-5-minute-prompt-cache) | Use the published cohort as motivation. Invoice reconciliation still needs a scoped export of usage counters by billing category, dated prices for the route and matching charges. |

### Swiss Safe and Penkin evidence, 2026-11-26

| Source | Verified scope | Use and remaining evidence |
|---|---|---|
| Swiss Safe DeepSeek V4.1 Flash 1017 Coder 192E | Pinned artifact lineage, 48 shard checksums listed and the upstream expert selection verified. The RAM-backed Engram profile used 24 clients with up to 20 active slots and reported 11,100 uncached prompt tokens/s and 214 accepted output tokens/s over active phases. The separate SSD-backed profile reports up to four active requests and a 3.78M-token GPU KV pool. | Candidate for a separate two-GPU offload and shared-serving study. Acquire the loaded pack manifest, exact build, placement, prompt distribution, cache settings and drained client events. [Archived model cards and provenance](evidence/linkedin_ingest_2026-11-26/manifest.json) |
| Swiss Safe task evaluation | DeepSWE v1.1 rose from 90/113 in the release card to 91/113 in the updated card. Both report 77/89 on Terminal-Bench 2.1. Datacurve confirms the separate rounded GPT-5.6 Sol and Claude Opus 5 DeepSWE reference scores. | Development result for an artifact and tuned harness. Acquire task IDs, outcomes, repetitions and the served artifact and harness manifest. A paired setup is required to estimate the effect of pruning alone. [Phase 4 scope](REMODELING_PHASE4_2026-11-17.md#swiss-safe-192e-task-evidence-2026-11-26) |
| Penkin rental sensitivity | All five rounded eight-GPU rents match the November 25 Silicon Data neo-cloud readings. H200 and B300 are both estimated at 9–10 cents per resident agent-hour. B200 is estimated at 13–14 cents. | Dated residency-cost illustration. The slot calculation and measured successful tasks per server-hour are unavailable. A catalog rental still needs a provider offer with region, configuration and billing terms. [Chart and rate check](evidence/linkedin_ingest_2026-11-26/manifest.json) |

Strict calibration coverage remains zero comparable observations. Acquire the
original [Phase 6 trace pair](REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)
for the saved scenario. The two-GPU and rental cases have their own comparison
scopes. See C-098/C-099 and the generated [thesis references](../thesis/references.bib).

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

**Latest supplied-report review:** [YouTube-agent evidence review](YOUTUBE_EVIDENCE_REPORT_REVIEW_2026-11-12.md)
preserves the author's report and verifies new primary Mac, DGX and API sources
against pinned snapshots. C-061 through C-064 correct timing, memory, repetition
and KV-pool attribution. This adds qualified serving evidence, including confirmed
DGX concurrency; original strict admissions remain zero. No metadata was transferred
between runs or imported into production benchmarks.

**Latest acquisition, 2026-11-12:** [run-fact continuation](U02_RUN_FACTS_CONTINUATION_2026-11-12.md)
and [full row/raw audit](evidence/public_benchmarks_2026-11-12/run_evidence_audit.json).
Twelve Qwen 27B llama-bench rows now have independent isolated-prefill raw samples,
actual K/V formats, runtime build and generation-at-depth timers. They use dynamic
UD-Q4_K_M, outside the current uniform-bit calibration model; original dirty harness
and run-linked artifact hashes remain missing. Three new Strata operator reports
add partial residency, traffic and wait evidence, with metric/output caveats and
no validated transfer/compute-overlap model. None supplies missing facts for the
13 production observations below; all remain excluded. The original MLX live dtype
and dirty-worktree gaps remain unresolved. No new strict MAPE or coefficients.

Status: evidence audit started 2026-11-11; usable independent calibration evidence
has **not** been acquired. No catalog observations, conditions or coefficients changed.
Apply [the U-01 policy](BENCHMARK_MATCHING_POLICY.md), keeping measurement lookup
eligibility separate from formula applicability. No numbers below were measured by this project.

Continuation: [new public-source acquisition and conditional diagnostics](U02_PUBLIC_EVIDENCE_ACQUISITION.md)
archives a separate repeated Mac dataset, pinned configurations/source and Strata
raw logs with hashes. None resolves the original MacStories/DeepSeek unknowns.
Six Qwen 27B resident rows have conditional numerical diagnostics; they are not
admitted strict observations. See that report for exact remaining evidence, and
[the peak-capacity policy](PEAK_CAPACITY_POLICY.md) for the author's separate U-05 choice.

## Catalog observations

Values and historical identifiers are preserved from `data/benchmarks/decode.json`,
`prefill.json` and [the unchanged legacy copy](evidence/legacy_decode_observations.json).
`S` means source-reported; `A` means a historical assumption, not established by the run;
`?` means unknown. A reported result is not an independent replication.

| Observation / source | Reported TPS | Actual prompt | Established/inferred facts | Decision |
|---|---:|---:|---|---|
| Qwen 27B / Mac mini 64 GB / YT-18 | 14.7 | ? | A: INT4, legacy 8192 context | Exclude: L |
| Qwen A3B / Mac mini 64 GB / YT-18 | 78.8 | ? | A: INT4, legacy 8192 context | Exclude: L |
| Flash-Next / M5 Ultra / YT-21 | 108 | ? | A: INT4, legacy 8192 context; summary series | Exclude: L |
| Flash-Next / M5 Ultra / YT-21 | 61 | ? | Legacy 131072 context; rounded summary | Exclude: L |
| DeepSeek / Strata / YT-07 | 4.6 | ? | Historical range midpoint, assumed INT2/8192 | Exclude: L |
| Qwen 27B / DGX Spark / YT-16 | 11.6 | ? | A: INT4, legacy 8192 context | Exclude: L |
| Flash-Next / M5 Ultra / MacStories | 90.7 | 3578 | S: M below | Exclude: M |
| Flash-Next / M5 Ultra / MacStories | 87.8 | 15867 | S: M below | Exclude: M |
| Flash-Next / M5 Ultra / MacStories | 83.8 | 65005 | S: M below | Exclude: M |
| Flash-Next / M5 Ultra / MacStories | 60.6 | 130522 | S: M below | Exclude: M |
| Flash-Next / M5 Ultra / MacStories | 74.7 | 261597 | S: M below | Exclude: M |
| DeepSeek / RTX 5070 / Strata maintainer | 4.7 | ? | S: S below | Exclude: S |
| Flash-Next / Strata prefill / YT-01 | 2800 | ? | A: INT4, legacy 32768; source also formula input | Exclude: P |

### L — historical video observations

Original primary links in the source registry:
[YT-18](https://www.youtube.com/watch?v=IRyiP_U7RuA),
[YT-21](https://www.youtube.com/watch?v=PfSDw9IgdgM),
[YT-07](https://www.youtube.com/watch?v=3_uVmNjZ1QY),
[YT-16](https://www.youtube.com/watch?v=MOI8F2QL-J0),
[YT-01](https://www.youtube.com/watch?v=v90_q8bIUlA).
These links identify provenance, not fresh verification of their contents.
Direct fetching was throttled in the saved review. The
[secondary extraction](evidence/inference_benchmark_verification.md) does not establish
complete run metadata. Actual prompt, exact artifacts, KV/runtime settings, speculation,
concurrency, cache and timing protocol remain unestablished. Preserve the historical
diagnostic discrepancies; do not relabel their assumptions as measurements.

### M — MacStories prompt series

[Primary article](https://www.macstories.net/stories/m5-ultra-mac-studio-review-the-dream-mac-for-local-ai-agents/),
rechecked 2026-11-11. Source reports: 256 GB M5 Ultra, oMLX 0.7.0.dev2,
mixed oQ4e Flash-Next, MTP depth 3, thinking off, temperature 0, seed 42,
512 output tokens, unique prefixes/no cache reuse, one run per size. This series
is separate from the 108 TPS summary. Single-stream execution is inferred from
individual request descriptions, not independently observed scheduler traces.
KV precision and full saved kernel/runtime configuration are not established.
The linked model revision is identified but its contents remain unavailable.
Lookup therefore remains excluded; mixed quantization and enabled speculation also
remain outside the current formula-calibration boundary.

### S — Strata maintainer observation

[Primary document pinned at the latest document-changing commit retrieved on 2026-11-11](https://github.com/Niko1221/Strata/blob/de9c0448b2290c6c681eda16ff39759a1dc63ea1/docs/DEEPSEEK41.md).
It reports RTX 5070 12 GB, host RAM 64 GB, NVMe 3.6 GB/s, typical decode 4.7 TPS.
The separate 4K/8K prefill figures do not establish the decode prompt.
The documented model family, download recipe and current defaults are contextual
facts, not proof of the build, exact artifact, drafter state, KV, concurrency,
output length or timing protocol used for this row. CPU/SSD offload is described;
per-run residency/transfer traces remain missing. Exclude from lookup and from
the resident formula. Do not infer a bus-efficiency coefficient from this result.
The document commit is not an engine-build pin.

### P — prefill observation

Protocol and actual prompt are unknown. The same source feeds the hardware prefill
input, so this cannot independently validate that input. Do not transfer a prompt
or build from unrelated Strata tests to this historical row.

## Model-revision investigation

[Saved unauthenticated HTTP probes](evidence/benchmark_metadata_probe_2026-11-11.json)
distinguish the repository from the exact revision. The repository landing page and
[metadata API](https://huggingface.co/api/models/Jundot/Qwen3.8-Flash-Next-oQ4e-mtp)
returned 200. The
[article-linked revision API](https://huggingface.co/api/models/Jundot/Qwen3.8-Flash-Next-oQ4e-mtp/revision/2615fc0e976e65c2f3b55daca3a948f1cdc5b9f8)
returned 404. The current revision is saved only as a distinct identifier; it does
not repair the historical link. Cause of the missing revision is unestablished.
No claim is made that the original model's tensors, quantization manifest or
configuration were inspected. Runtime defaults from another version would not
establish the settings used in the original benchmark either.

## Concrete acquisition requirements

The public sources checked here do not provide a complete comparable row. Further
recovery requires the original operators' saved manifests/logs or controlled runs:

| Gap | Required acquisition | Prohibited substitution |
|---|---|---|
| Mac model revision/KV/kernel facts | Original file hashes, model/quantization manifest, exact oMLX build and saved execution settings | Current model revision or runtime defaults |
| Resident calibration | Fixed model/hardware/quantization/KV; speculation off for the current formula; one concurrent stream; isolated uncached prefill and generation measurements at recorded prompt depths | Fitting MTP mixed-quantized results as uniform INT4 |
| Strata decode metadata | Exact engine/build and artifact hashes; actual decode prompt/output, KV, drafter configuration, cache and concurrency; generation timing boundary | Prompt from a separate prefill result |
| Offload model inputs | Per-tier residency/placement, bytes transferred, measured transfer rates/overlap and CPU/GPU work during the same run | Advertised NVMe/VRAM bandwidth as end-to-end execution rate |
| Statistical validation | Raw timings, repetitions and variation; separate fitting and held-out conditions across prompt/deployment settings | Counting exclusions as accuracy improvement |
| Prefill independence | A new independently recorded run, with no shared source observation supplying the formula's base rate | A different source ID for the same underlying measurement |

For controlled runs, archive hardware/memory/OS/driver configuration, artifact hashes,
runtime commit and command, cache reset procedure, per-request prompt/generated token
counts and timings, repetitions and failures. Report serving TTFT separately from
isolated input-processing throughput. Keep baseline single-stream tests separate from
concurrency/speculative/offload extensions. The current application does not execute
such inference benchmarks itself; no hardware access or paid API experiment is assumed.

**Coverage remains 0 comparable decode / 0 comparable prefill.** U-02 remains open for
usable evidence acquisition; U-03/U-04 remain empirically unresolved. This matrix is an
acquisition checklist and evidence audit, not numerical calibration.
