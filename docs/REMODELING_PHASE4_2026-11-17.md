# Phase 4: artifact and task evidence contract increment

**Current status, 2026-11-26:** the Pi adapter pass verified run counts and the
publisher's BF16 serving protocol. An exact catalog match awaits the evaluated
weight identities and their link to the serving jobs. The completed 0.1.8
batching correction is the baseline for this audit. See the
[Phase 5 record](REMODELING_PHASE5_2026-11-26.md) for current engine status.
The Pi and HC1 reviews are
below. The Bonsai 2.5 and Inkling 2 Mini reports are
additional leads with pinned publisher cards and pending demo evidence.
[YT-23 and YT-24](../specs/06_RESEARCH_SOURCES.md)

The bibliography check that
failed in the 2026-11-22 run passed in the 78 focused checks on 2026-11-26,
after all three internal citations gained working repository-relative links.

## Pi adapter run evidence, 2026-11-26

The publisher's archive identifies the specialist in both benchmarks and
thinking modes as `runs_Qwen3.8-27B-pi-374053-ae307afd_checkpoint-160`. The release
report describes merging the LoRA into the base weights and serving the result
alone on one GPU with vLLM. The trajectory documentation specifies BF16 serving.
The card also labels its example using vLLM's live LoRA flags as the evaluation
configuration. The bucket and report establish the stated BF16 protocol. The
exact launch configuration and merged checkpoint serialization still need a
server-side record. The card's BF16 PEFT export example describes a reproducible
packaging route. [Release methods](https://huggingface.co/blog/harness-adapters-at-scale#evaluation-setup),
[trajectory documentation](https://huggingface.co/buckets/harness-hub/harness-adapters-trajectories),
[pinned card](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted/blob/41396a9f14d9c1a1bf5bee4fb89e9dddadaeae7e/README.md).

| Identity | Public evidence | Link still needed |
|---|---|---|
| Base | `Qwen/Qwen3.8-27B` public snapshot `37561816e66b5b9153b1b64c10968c18c1e6f4a0`. All 18 weight shards last changed at `72a217afab8029b39e4af1c7273a829995a3dbaf`. The newer snapshot changes tokenizer/template files. [Base file history](https://huggingface.co/api/models/Qwen/Qwen3.8-27B/tree/37561816e66b5b9153b1b64c10968c18c1e6f4a0?expand=true) | The resolved snapshot or loaded weight hashes and tokenizer/template revision for the base and merge jobs. The adapter config's `revision` is null. |
| Adapter | The public PEFT safetensors file was uploaded at `43e0aa0bea75efe6d4c6c84623676b182e19c658`, LFS SHA-256 `869b2a089882c0dac4683993f11081bd70edc30b32c64a988c688d6ac26b792a`. The card describes step 160. `41396a9f14d9c1a1bf5bee4fb89e9dddadaeae7e` adds evaluation metadata. [Adapter file history](https://huggingface.co/api/models/harness-hub/Qwen3.8-27B-pi-adapted/tree/main?expand=true) | The internal checkpoint's digest or a publisher mapping from the archived run label to the released adapter bytes. |
| Executed model | The archived trial configs expose the same `intercept/Qwen3.8-27B` proxy alias for base and specialist. [Trajectory archive](https://huggingface.co/buckets/harness-hub/harness-adapters-trajectories) | The merged output's digest or immutable snapshot, on-disk format and merge settings, and the vLLM launch record tying it to the archived trials. |

The archived Harbor trial results record Pi `1.5.2` where a version was captured,
with OpenEnv's `InterceptPi` wrapper in HF sandboxes. The publisher specifies
text-only runs, temperature 0.8, top-p 1.0, a 131,072-token limit, and 100 steps.
The per-call caps were 8,192 with thinking off and 32,768 with thinking on at
`xhigh`. SWE-bench Pro hard-51 uses two hours per task and Terminal-Bench 2.1
uses one hour. The OpenEnv/Harbor and vLLM builds and Pi package commit remain
unverified. [Trajectory documentation](https://huggingface.co/buckets/harness-hub/harness-adapters-trajectories),
[pinned card](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted/blob/41396a9f14d9c1a1bf5bee4fb89e9dddadaeae7e/README.md).

The audit joined tasks by ID across eight published Pi files and checked all 560
task rows against the bucket manifest. Each run specifies one scored attempt per
task. Trial results were retained for only 9 of the 89 base thinking-off
Terminal-Bench rows. The other 80 retain task outcomes in the export. The
archive does not enumerate all historical reruns.

| Benchmark and policy | Task rows | Trial results | Graded | Solved | Ungraded | Error flags |
|---|---:|---:|---:|---:|---:|---:|
| SWE-bench Pro hard-51, base off | 51 | 51 | 51 | 20 | 0 | 2 |
| SWE-bench Pro hard-51, Pi off | 51 | 51 | 51 | 33 | 0 | 1 |
| SWE-bench Pro hard-51, base on | 51 | 51 | 51 | 38 | 0 | 20 |
| SWE-bench Pro hard-51, Pi on | 51 | 51 | 51 | 38 | 0 | 23 |
| Terminal-Bench 2.1, base off | 89 | 9 | 87 | 34 | 2 | 16 |
| Terminal-Bench 2.1, Pi off | 89 | 89 | 86 | 48 | 3 | 15 |
| Terminal-Bench 2.1, base on | 89 | 89 | 85 | 45 | 4 | 34 |
| Terminal-Bench 2.1, Pi on | 89 | 89 | 84 | 48 | 5 | 30 |

Error flags count rows with a non-null `error` field. Some overlap with solved
rows, so a future catalog record needs an explicit, disjoint error definition.
In corrected SWE-bench thinking-off runs, the two base flags and single Pi flag
are capture-validation errors on tasks graded zero. The 86-task Terminal-Bench
pair gives 34/86 versus 48/86. It excludes `qemu-alpine-ssh` and `qemu-startup`
after sandbox package-installation failures and `install-windows-3.11` after a
specialist JSON parse error. The separate 83-task four-way intersection gives
34, 45, 47 and 47 solved in base-off, base-on, Pi-off and Pi-on order. The card's
68-task comparison excludes the 18 checkpoint-selection tasks from the 86
paired grades and gives 27 versus 38 solved by reconstruction. The exact 18-task
list remains unverified. The archived task IDs establish the other intersections.
Trial task checksums agree across base and specialist for all 51 hard-51 tasks
in each thinking mode and for all available Terminal-Bench pairs (9 off, 89 on).
The public Terminal-Bench dataset revision is recorded in the audit. Access to
the hard-51 dataset card returned HTTP 401, so its publication revision is unknown.
[Audit with per-task outcomes and source hashes](evidence/pi_adapter_phase4_2026-11-26/pi_run_audit.json),
[publisher manifest](https://huggingface.co/buckets/harness-hub/harness-adapters-trajectories/blob/manifest.csv).

The earlier SWE-bench scores of 29.4% and 62.7% correspond to 15/51 and 32/51.
The card attributes the discrepancy to nine base rollouts affected by a tunnel
outage and says affected trials were rerun on both sides. The corrected export
supports 20/51 and 33/51. The original failed trial IDs and retry counts by side
remain unknown. The thinking-on SWE-bench rerun after raising a separate output
cap gives 38/51 for both variants. [Early card](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted/commit/43e0aa0bea75efe6d4c6c84623676b182e19c658),
[publisher corrections](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted#results).

**Catalog decision.** Keep the evaluations as thesis evidence. One publisher
manifest for the corrected 51-task thinking-off Pi comparison would suffice if
it keys the archived run labels to the exact base and adapter revisions or hashes,
the deployed BF16 merged artifact's identity and format, tokenizer/template,
serving mode and build, the pinned Pi/wrapper build and the hard-51 task snapshot.
The existing trial rows provide the final grades. A short rerun and error policy
with that manifest would identify which attempts count in the observation. The
merged Q8_0 GGUF and separate F16 LoRA GGUF have their own identities, and the
publisher reports that neither was re-evaluated through llama.cpp.
[GGUF evaluation scope](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted-GGUF#limitations).

Verification recomputed the run totals and four graded intersections from the
saved audit. All 204 focused matching, contract, catalog, continuity and thesis
checks passed. Catalog validation reported zero errors, and the Git index
matched its pre-pass SHA-256.

## Continuation, 2026-11-22

Engine/result 0.1.7 adds local artifact profiles with catalog provenance. To select
one, supply its model, artifact and pack revisions and identifiers through
`sizing.benchmark_conditions`. The profile belongs to one catalog model and one
precision. If the use case declares a task evaluation ID, version and harness, the
recommendation can attach the measured `artifact_task_evidence` record for that
exact profile and primary benchmark. The API result includes the original counts
and provenance. A sibling precision or alternate evaluation receives no match.

Task results are displayed as observations from the named evaluation. The planning
score retains its model reference, and workload task support remains unknown until
there is a basis for applying the result to the workload. Exact API endpoint
matching, artifact weight footprint, serving runtime and KV compatibility are
outside this increment. The shipped catalog still has no selected, pinned local
profile with matching task evidence. The integration regression uses synthetic data.

The earlier contract addition inadvertently required the new identity fields in
legacy performance matching. Both sides can again omit each pair of new fields.
When either side supplies an artifact or pack pair, both sides must specify the
same complete pair. Other performance conditions and measured-first precedence
continue to apply. Scenario schema 2 and the dedicated/fleet calculation gates
are preserved.

The affected Python run passed 111 cases. Five browser behavior checks passed
against a fresh backend on port 8011. Strict mypy, scoped Ruff and formatting,
catalog validation, frontend type checking and build, and OpenAPI drift checks
passed. Proof and the pre-change continuity archive are in
`docs/verification/artifact_matching_2026-11-22/`.

Across all four Python test groups, 917 passed, 13 were skipped for evidence,
and 3 were historical expected failures. This uses 159 calibration, integration,
and property passes from `python-final.log`, which stopped in the unit group at
a missing deviation-ledger row. The final unit run passed 758 after documenting
the contract in the correction ledger and catalog README. One unrelated test
was deselected in that run. The preceding unit run recorded the bibliography
validation failure, which comes from pre-existing working-tree additions in
`thesis/literature.bib` without a DOI or URL. The index and that file were preserved.

## Surogate evidence checked, 2026-11-22

[Flavius Burca's post](https://www.linkedin.com/posts/flaviusburca_your-200-gb-model-fits-on-8-rtx-5090s-your-share-7529540006390939648-Awjh/)
refers to a benchmark already present in the evidence archive. The
[pinned Surogate methods and table](https://github.com/invergent-ai/surogate/blob/c7df4bafb41129da88ab5ba82fa84037be7b5ee7/surogate/serve/BENCHMARKS.md#glm-53-flash-200-gb-moe-18165-gib-of-weights-against-256-gib-of-cards)
report the same GLM-5.3-Flash UD-Q4_K_XL GGUF shards on eight RTX 5090s with 400 W
limits. The publisher reports 181.65 GiB of weights and 256 GiB aggregate VRAM.
The run used 16 closed-loop clients with 512 input and 128 output tokens.

| Engine | TTFT p50 | Aggregate generated tokens/s |
|---|---:|---:|
| llama.cpp PR 27754 build | 55.13 s | 41.9 |
| Surogate, resident, BF16 latent KV, speculation off | 1.59 s | 292.9 |
| Surogate, same 16-client label with MTP enabled | 4.29 s | 164.0 |

The 1.59 s row reports 176 requests and zero errors. The 64-client Surogate run
changed to host offload and reported 108 timeouts out of 150 requests. The author
reports differing timeout policies across the two engines at that load. Aggregate
decode includes time spent serving prompts, and the comparison depends on the
runtime, placement and load protocol. It supports carrying per-device placement,
admission and completion counts into phases 5 and 6. For example, the report's
expanded KV representation needed 10.4 GiB on a stage with 3.5 GiB available,
despite 74.35 GiB aggregate VRAM above the weight footprint. The resident
16-client Surogate run used the compact latent representation. The short prompts
and median TTFT leave long-context p95/p99 and coding success unknown. The table's pack name
and pinned documentation revision leave the actual loaded weight revision unknown.
The evidence is retained as a case study rather than a calibration row.

The [archived methods](evidence/user_report_review_2026-11-12/surogate/BENCHMARKS.md)
match the existing manifest SHA-256. The post's shortened redirects were inaccessible
through the browser fetch, so the comparison uses the pinned archive and GitHub
copy. The 16- and 64-client runs belong to the same source and do not count as
independent corroboration of the LinkedIn summary.

## Two evidence leads checked, 2026-11-26

### Initial Qwen3.8-27B Pi review

The [run audit above](#pi-adapter-run-evidence-2026-11-26) supersedes this initial
review's open count, numerical format and SWE-bench discrepancy questions.

[Julien Chaumond's post](https://www.linkedin.com/feed/update/urn:li:activity:7530616791656693760/)
reports a Qwen3.8-27B LoRA trained for the Pi coding harness. The current
[publisher methods](https://huggingface.co/blog/harness-adapters-at-scale#evaluation-results)
and [model card](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted)
report the following paired comparisons with thinking off:

| Evaluation | Paired tasks | Base solved | Pi adapter solved |
|---|---:|---:|---:|
| SWE-bench Pro hard subset | 51 | 20 (39.2%) | 33 (64.7%) |
| Terminal-Bench 2.1 | 86 | 34 (39.5%) | 48 (55.8%) |

Counts are reconstructed from the published denominators and percentages. The
post and [organization summary](https://huggingface.co/harness-hub) give
29.4% and 62.7% for the Pi SWE-bench comparison. The current card and detailed
release report agree on 39.2% and 64.7%. The cause of the discrepancy is
unresolved. Terminal-Bench also has a separate 83-task intersection for its
four-way comparison. The [pinned evaluation metadata](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted/commit/41396a9f14d9c1a1bf5bee4fb89e9dddadaeae7e)
specifies this denominator for its 56.6% value. Three of the 89 Terminal-Bench
tasks are outside the 86 graded pairs, with the reason and error count unresolved
here. Checkpoint selection used SWE-bench results and 18 Terminal-Bench tasks.
The card reports a comparison on the other 68 shared graded tasks separately.

The detailed release reports one attempt per task, a 100-step limit, merged
adapter weights served with vLLM, and default settings for each harness. Its
tool-call savings compare tasks both variants solved. Those savings motivate
tracking tool usage and generated tokens per completed task. Deployment arithmetic
needs consumption on all attempts, including failures and retries. The result
is tied to Pi and this evaluation configuration. The base and adapter weight
revisions, evaluated numerical format, and linkage to a specific deployment
pack still need confirmation from run metadata. The available GGUF is a
separate packaging path. Treat this as a candidate for the first real Phase 4
quality audit rather than adopting a generic quantization score or cost factor.

### Taalas HC1

[David Correia's post](https://www.linkedin.com/feed/update/urn:li:activity:7530575587745222657/)
describes an HC1 demo. The [Taalas launch](https://taalas.com/the-path-to-ubiquitous-ai/)
documents a hard-wired Llama 3.1 8B base with mixed 3-bit and 6-bit parameters,
configurable context and LoRA support. Its roughly 17,000 tokens/s per user
is a vendor figure. The 1k/1k comparison chart draws from different sources,
including the NVIDIA H200 baseline. The public pages do not establish a
single protocol with equivalent numerical format, model quality, serving
load, and latency boundaries for the headline ratio. The post's demo elapsed
time does not identify TTFT or an offered-load distribution.
[AMD confirmed the deal closed on November 17](https://newsroom.amd.com/news/amd-completes-acquisition-taalas-advance-ai-inference-innovation/).
The August acquisition agreement cited in the post predates closing.

HC1 illustrates a deployment class bound to a specific model. A future DSS
comparison would need explicit model and adapter compatibility, upgrade costs,
pricing, and matched quality and service evidence. The current configurable
GPU sizing and resale assumptions cannot represent those conditions.

These sources and the earlier Surogate table have citations in
`thesis/literature.bib` and thesis notes. The generated catalog bibliography
represents `data/sources.json`. These case studies do not enter recommendation
or calibration calculations. See C-089 and C-090 for the corrected comparisons.

## Swiss Safe 192E task evidence, 2026-11-26

The release card reports 90/113 DeepSWE v1.1 successes. The updated card
reports 91/113 (80.5%), and both report 77/89 (86.5%) on Terminal-Bench 2.1.
The vendor tuned its harness for this checkpoint. Datacurve's rounded
DeepSWE results for GPT-5.6 Sol and Claude Opus 5 are separate benchmark
runs. The vendor's Terminal-Bench score is below the corresponding
commercial references it cites.
[Pinned card revisions](evidence/linkedin_ingest_2026-11-26/manifest.json)
· [Datacurve leaderboard](https://deepswe.datacurve.ai/blog/deepswe-v1-1)

The pack and expert selection are pinned. Task evidence admission still
requires the loaded revision, exact harness and settings, task IDs,
attempt outcomes and repetitions tied to the evaluation. Isolating pruning
requires a paired comparison with the same harness and task protocol.
[Evidence matrix](BENCHMARK_EVIDENCE_MATRIX.md#swiss-safe-and-penkin-evidence-2026-11-26)

## First increment, 2026-11-17

## Bounded scope

Added an additive contract layer for exact execution artifact identity and
run-linked task-evaluation provenance. `BenchmarkConditions` can record an artifact
ID/revision separately from the base model and precision label, plus quantization
pack/revision separately from model revision. Existing runtime, runtime version,
KV precision and source provenance continue to describe execution conditions.

`BenchmarkRecord.task_evaluation` can retain the evaluation ID/version, harness,
sample count, repetitions, attempts, successes and errors. Count validation rejects
success/error totals above attempts and attempts above the declared sample/repetition
envelope. Task-evaluation records are limited to Terminal-Bench and SWE-bench metrics
and require an artifact ID and revision. This stores a reviewable result envelope;
it does not imply that all attempts succeeded or turn model scores into task rates.

Current `QualityScore` values default to `model_reference` scope. The model-level
quality resolver explicitly excludes run-linked artifact task rows, so those rows
cannot become generic scores for every precision of a model. Exact-artifact matching
and candidate pack profiles remain future phase 4 work because the catalog contains
no sourced, run-linked artifact observations to match. No catalog entry or quality
verdict was fabricated; ranking and the evidence-backed gate are unchanged.

## Verification

- Focused recommendation/contract/schema/catalog checks: **70 passed**.
- Schema export and OpenAPI type generation completed; `npm run types:check`
  reports API types match OpenAPI.
- Strict mypy: all 47 Python source files pass.
- Catalog validation: 9 hardware, 12 model and 3 benchmark/reference files; zero errors.
- Scoped Ruff and format checks pass after formatting the new test module.

Proof is retained in `docs/verification/workload_phase4_2026-11-17/`. The saved
phase 3 full-suite/browser proof is reused for unchanged behavior; this increment
does not require browser changes. No listeners were running on 5173, 8000 or 8011.

## Limits preserved

Existing Terminal-Bench/SWE-bench scores remain model-level references. Task quality
for quantized candidates remains unknown until an evaluation is linked to a pinned
artifact and candidate matching is implemented. No quantization penalty, minimum
precision rule, model catalog specification, coefficient fit, paid inference,
weights download, hardware rental, commit or push occurred. Phases 5-7 remain
separate.
