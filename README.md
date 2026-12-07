# AI TCO DSS

Engine 0.1.12 completes the thesis software corrections for workstation output, hybrid resale, saved engine settings and prompt-tier API pricing. All 21 sensitivity cases reproduced on replay. The remaining thesis work is to acquire matched serving traces, calibrate against eligible observations and reconcile company usage with same-period provider invoices. [Next Session Prompt](progress.md#next-session-prompt) · [Validation results](docs/THESIS_VALIDATION_PLAN_2026-12-06.md#december-6-software-results) · [Unfinished tasks](docs/UNFINISHED_TASKS.md)

**Enterprise recommendations, 2026-11-27.** Normal and Expert show complete-replica fleet options in the ranking view. Scenario schema 2 remains supported. The Phase 6 Spark/API trace pair remains open.
[Progress](progress.md) · [Trace intake](docs/REMODELING_PHASE6_TRACES_2026-11-26.md#next-evidence-intake)

**Phase 3 verification complete:** full Python native exit 0, 906 passed / 13
skipped / 3 historical xfails; 34 component tests; all 86 browser cases covered
(74 other cases + 12 final no-update visual checks). Scoped lint/format, strict
mypy, catalog/API drift and frontend types/lint/build pass. Proof:
`docs/verification/workload_phase3_2026-11-17/`. Phase 4 followed this checkpoint.

**Historical phase 3 checkpoint (2026-11-17):** engine/result 0.1.6 and scenario schema 2 exposed workload/deployment intent independently of operating costs, with explicit legacy import migration. Expert controls distinguished retained overlap, occupied prompt, context, token distributions, arrival descriptors and TTFT targets. Dedicated and fleet intent could be saved at that checkpoint. Small-Qwen4 research ran first without establishing an exact small release or adding catalog data. [Phase 3 record](docs/REMODELING_PHASE3_2026-11-17.md)

**Historical Milestone A checkpoint (2026-11-17):** Milestone A phases 1-2 are
verified, engine/result 0.1.5. Rankings are provisional; monthly token load is not
physical utilization or a service SLA. Read [the conversation checkpoint](docs/SESSION_CHECKPOINT_2026-11-17_MILESTONE_A.md)
for the original handoff to Phase 3 and the
[small-Qwen4 identity research](docs/QWEN4_RESEARCH_NEXT_SESSION_2026-11-17.md).
Full Python: 886 passed / 13 skips / 3 historical xfails; frontend components 34;
no-update browser 80 plus 8 final chart checks. No empirical task is closed.


React/TypeScript, Vite, Tailwind and shadcn UI over FastAPI and Python services.
Ranking, Normal/Expert controls, independent memory/TCO simulators, enterprise fleet
planning, audit and JSON/CSV ZIP downloads are implemented. All sizing, financial
and ranking math stays in Python.

## Clean checkout

Install Git, uv and Node.js 22.12+ (with npm). From the repository root:

```sh
uv sync --locked
npm ci
```

Start both services: `npm run dev`. Open http://127.0.0.1:5173.
Vite proxies /api to FastAPI at 127.0.0.1:8000. Ctrl+C stops both owned children;
a child startup failure stops the sibling. Keep these ports free.
No environment activation or credentials are required; catalog data is local.

Windows: double-click `run.bat`. macOS/Linux/Git Bash: `bash run.sh`.
Both sync the locked Python environment, install web dependencies on first use,
start the web app and open the browser. After a lockfile change, run `npm ci` again.
PowerShell installations blocking npm.ps1 can use `npm.cmd` and `npx.cmd`.

## Compare a larger GPU purchase

When the upfront cap is the only filter excluding a larger matching GPU
configuration, Ranking shows its upfront price, five-year cost, usable memory,
request slots and estimated output alongside the smaller purchase.
**Preview higher cap** reruns the applied scenario with the cap set to the
larger purchase price. **Plan separate replicas** opens the smaller configuration
in the fleet planner.

To reproduce the example, use Agentic Coding, Enterprise and Best Fit with
200 employee seats and 35 peak concurrent requests. The eight-card RTX PRO 6000
with GLM 5.3 Flash INT2 costs $142,912 upfront and $402,640.41 over five years
under catalog assumptions. It ranks second in the preview. [Reproduction and limitations](docs/UNFINISHED_TASKS.md#ui-bug-triage)

## Plan an enterprise fleet

Enter the employee pool in **Employee seats** in Normal or **Active users**
in Expert. Set **Peak concurrent requests** from a separate estimate.
Normal uses the Python default workload. Use Expert to enter company-specific
workload assumptions. On localhost, **Load local scenario** validates the
saved schema-2 JSON and applies it in Expert mode. [Private scenario workflow](docs/UNFINISHED_TASKS.md#company-frontend-handoff)

1. In Normal or Expert, set **Active users** to `2000` and apply the Agentic Coding scenario. The default of five **Peak concurrent requests** represents simultaneous inferences. The eight retained sessions apply across the fleet. This workload generates 6.6 billion output tokens per month for the reference model.
2. In Ranking, choose a **Fleet configuration** to see its capacity bounds, budget checks and outstanding evidence. For the four-node RTX PRO 6000 with Qwen 3.8 Flash Next INT2, five peak requests fit the memory of one replica. Monthly output capacity for that fleet remains unverified.
3. Change the peak to `500`. With the same reference configuration at 128,000 context tokens and zero spares, 83 slots per replica give a memory lower bound of seven active replicas and 28 GPUs. Their estimated hardware cost of $500,192 exceeds the default $100,000 one-time budget.
4. Open the selected configuration in the planner to change replica counts and enter sourced USD prices. The planner itemizes active, spare, shared and employee costs. Missing applicable prices leave totals unknown. In Expert, **Complete-replica fleet** evaluates the declared active and spare counts directly in Ranking.

The Python service uses matched successful output throughput when available. Otherwise it estimates output by distributing peak requests evenly across the active replicas, evaluating the batch rates at those loads and adding them. If the estimate misses monthly demand even with one request per replica at the declared peak, the app shows a modeled shortfall.

For **GLM 5.3 Flash INT2 on the 256 GB Mac Studio**, the FP16 latent cache component at 128,000 tokens is 1.441792 GB per request. At 2,000 seats and 500 simultaneous requests, eight Macs are the first fleet to meet the modeled memory and output requirements. At the dated German retail price, their hardware subtotal is $111,015.83 against the default $100,000 purchase cap. The planner also shows a best-case memory comparison for the 512 GB Mac Studio. Loaded latency, joint memory use, exact-model task quality and failover still require evidence. [Fleet acceptance cases](docs/UNFINISHED_TASKS.md#enterprise-recommendations-in-normal-and-expert)

## Production on one origin

```sh
npm run build
npm run start
```

Open http://127.0.0.1:8000. FastAPI serves frontend/dist and /api/v1 on the same
origin; Node and Vite are not production servers. The launcher binds loopback.
For a hosted deployment use `uv run uvicorn ai_tco_dss.api.production:create_app
--factory --host 0.0.0.0 --port 8000` behind a TLS reverse proxy and access controls.
Run from this checkout's root: catalog data, schema files and the web bundle are
checkout assets, not a standalone wheel. Set AI_TCO_WEB_DIST to an absolute build
path if needed. Startup fails with build instructions when index.html is missing.
API docs: /docs; OpenAPI: /openapi.json. Unknown API paths and missing assets return
404 rather than app HTML. Client routes fall back to index.html. Hashed Vite assets
cache for one year; index.html revalidates. Rebuild before restarting after UI edits.
The API holds no browser scenario/session state; each worker loads its own immutable
catalog. No authentication, shared project storage or internet-facing service is implied.

## Verification

Install the test browser once: `npx playwright install chromium`.
One combined entry point: `uv run python scripts/verify.py` (optional focus test paths
may follow). It runs focus tests, ruff/format, strict mypy, catalog validation, full
Python/API/property/calibration tests, web types/lint/components/OpenAPI drift/build,
Chromium flows/screenshots, then launcher and production-process tests. Every stage
runs even after failures; any failing stage makes the command fail. Browser servers
stop before launcher tests, which share ports 5173/8000. Do not run them concurrently.

Run the Python suite with `uv run pytest` or `uv run python -m pytest`.
Individual web checks include `npm run typecheck`, `npm run lint`, `npm test`,
`npm run types:check`, `npm run build`, `npm run test:browser`, `npm run test:launcher`.
Generate transport types with `npm run types:generate` after API schema changes.
Browser checks run the built same-origin production app (run `npm run build` first
when invoking browser checks alone). CI uses Python 3.12, Node 22 and Windows Chromium because the reviewed raster
baselines are Windows/DPR 1. It runs the same combined command on push and PR.
Review screenshot changes against design/stitch before deliberately updating them;
never regenerate baselines merely to obtain green tests. Both themes at
1280/1440/768/390 CSS px and prior state/currency/export invariants remain covered.

Python tests disable external network access. Performance acceptance measures five
warm real-catalog recommendations (median <500 ms); concurrency compares ten distinct
scenarios sequentially and across ten threads, including concurrent API clients.
These are local budgets, not production load guarantees. Keep this check separate
from other CPU-heavy test processes.

The prior missing-thesis gate was resolved by separately staged author work during
Task 13. The thesis files and their tests are preserved. Three calibration xfails
remain tied to C-035/C-036; functional implementation does not establish empirical
numerical accuracy. See progress.md and specs/07_DATA_CORRECTIONS.md.

The basic Plotly/React bundle measures about 1.46 MB raw / 480 KB gzip. The build
retains Vite's size advisory; production-process tests enforce <1.6 MB raw /512 KB
gzip for initial JavaScript. This is a measured regression budget, not a claim of
small first-load transfer. Configure compression at the reverse proxy; the gzip
measurement is a build-size check. Browser acceptance additionally budgets two
independent initial ranking sessions at <5 seconds on the test machine.

## Catalog, numerical validation and extension points

- Validate provenance/catalog: `uv run ai-tco-validate`.
- Calibration report: `uv run ai-tco-calibrate` (writes reports/calibration.csv).
- JSON Schema export: `uv run ai-tco-schemas`.
- USD is canonical; display EUR changes presentation only. Expert FX overrides
  legitimately change EUR-derived USD inputs. Retained projections keep original FX.
- See [extension seams](specs/00_INDEX_AND_AGENT_ROUTER.md#extension-seams-post-mvp),
  [migration contract](specs/09_WEB_FRONTEND_MIGRATION.md) and
  [visual reviews](frontend/TASK12_REVIEW.md).

Streamlit's adapter, AppTest checks, config and runtime dependency were retired in
Task 13 after the React equivalents passed. The single mixed TCO/AppTest test was
separated before retirement; all numeric TCO/performance tests remain. Pure Python
Plotly chart/theme/formatting references under ui/ remain for regression testing;
they do not import Streamlit or launch a product UI. Historical spec discussions
of fragments and Streamlit layouts describe the retired prototype.
Numerical calibration refinement and .kiro relocation remain deferred.
