"""Service_Layer orchestration: `catalog_overview`, `load_workload`, `size` and
`project_tco`."""

import hashlib
import re
from pathlib import Path
from typing import Literal

from ai_tco_dss.catalog import CatalogRepository, get_default_repository
from ai_tco_dss.decision import apply_hard_filters, generate_candidates, rank_candidates
from ai_tco_dss.decision.candidates import rental_hardware
from ai_tco_dss.decision.quality import measured_quality
from ai_tco_dss.domain import (
    BaselineDInput,
    BaselineInput,
    BaselineResult,
    BenchmarkMetric,
    BenchmarkSet,
    CandidateEvaluation,
    CandidateInput,
    CandidateKind,
    Catalog,
    CatalogItem,
    CatalogOverview,
    DeploymentIntent,
    DeploymentMode,
    EngineParameters,
    FilterInput,
    FxInfo,
    HardwareSpec,
    HybridCostInput,
    LicenseType,
    MemoryArchitecture,
    ModelSpec,
    PerformanceInput,
    PerformanceResult,
    PrecisionFormat,
    RankingInput,
    Recommendation,
    RecommendRequest,
    RentalCostInput,
    Scenario,
    ScenarioRequest,
    ScenarioResult,
    SizeRequest,
    SizeResult,
    SizingInput,
    SizingResult,
    TcoInput,
    TcoProjection,
    TcoRequest,
    TimelineInput,
    WorkloadInput,
    WorkloadProfile,
    WorkloadResult,
)
from ai_tco_dss.domain.catalog import RentalSpec
from ai_tco_dss.domain.errors import EngineInputError, UnknownIdentifierError
from ai_tco_dss.domain.fleet import (
    FleetBudgetCheck,
    FleetCostInput,
    FleetDeployment,
    FleetPlanRequest,
    FleetPlanResult,
    FleetSizingInput,
    ReplicaCapacity,
)
from ai_tco_dss.domain.recommendation import FleetOption
from ai_tco_dss.domain.requests import MemoryFit
from ai_tco_dss.engines import (
    compute_baselines,
    compute_performance,
    compute_tco,
    compute_workload,
    size_deployment,
)
from ai_tco_dss.engines.baselines import (
    compute_baseline_d,
    compute_hybrid_cost,
    compute_rental_cost,
    compute_timeline,
)
from ai_tco_dss.engines.fleet import compare_physical_memory, cost_fleet, plan_fleet
from ai_tco_dss.engines.sizing import fleet_kv_basis, weight_offload_budget
from ai_tco_dss.services.fleet_model import estimate_fleet_output
from ai_tco_dss.services.fleet_throughput import with_matched_output
from ai_tco_dss.settings import load_engine_parameters

OPEN_LICENSES = (LicenseType.APACHE_2, LicenseType.MIT)
MODELED_MAC_ID = "mac-studio-m5-ultra-512gb"


def _repository(repo: CatalogRepository | None) -> CatalogRepository:
    return repo if repo is not None else get_default_repository()


def catalog_overview(
    *, repo: CatalogRepository | None = None, fx_override: float | None = None
) -> CatalogOverview:
    """Counts, selectable items and FX info for the start page and the sidebar (Req 6.1)."""
    repository = _repository(repo)
    catalog = repository.catalog(fx_override)
    return CatalogOverview(
        counts=(
            ("hardware", len(catalog.hardware)),
            ("models", len(catalog.models)),
            ("rentals", len(catalog.rentals)),
            ("benchmarks", len(catalog.benchmarks)),
            ("sources", len(catalog.sources)),
        ),
        hardware=tuple(CatalogItem(id=h.id, label=h.name) for h in catalog.hardware),
        models=tuple(CatalogItem(id=m.id, label=m.name) for m in catalog.models),
        use_cases=tuple(CatalogItem(id=u.id.value, label=u.label) for u in catalog.use_cases),
        presets=tuple(CatalogItem(id=p.id.value, label=p.id.value) for p in catalog.presets),
        hubs=tuple(CatalogItem(id=h.id.value, label=h.id.value) for h in catalog.hubs),
        tariffs=tuple(CatalogItem(id=t.id.value, label=t.id.value) for t in catalog.tariffs),
        default_active_users=repository.load_workload().active_users,
        fx=FxInfo(
            rate=catalog.fx_active_rate,
            source_id=catalog.fx.source_id,
            rate_date=catalog.fx.rate_date,
            is_override=catalog.fx_is_override,
        ),
    )


def load_workload(
    path: Path | None = None, *, repo: CatalogRepository | None = None
) -> WorkloadProfile:
    """The Workload_Profile of `path` (None: the Default_Workload_File) (Req 14.3, 14.7).

    Raises `WorkloadFileError` naming the path and each failing field.
    """
    return _repository(repo).load_workload(path)


def _hardware(catalog: Catalog, hardware_id: str) -> HardwareSpec:
    found = next((h for h in catalog.hardware if h.id == hardware_id), None)
    if found is None:
        raise UnknownIdentifierError("hardware", hardware_id)
    return found


def modeled_memory_hardware(catalog: Catalog) -> HardwareSpec | None:
    base = next((h for h in catalog.hardware if h.id == "mac-studio-m5-ultra-256gb"), None)
    if base is None or base.memory_alternative is None or base.os_reserved_memory_ratio is None:
        return None
    alternative = base.memory_alternative
    return base.model_copy(
        update={
            "id": MODELED_MAC_ID,
            "name": "Mac Studio (M5 Ultra 512 GB) · modeled memory only",
            "advertised_memory_gb": alternative.advertised_memory_gb,
            "os_reserved_memory_ratio": base.os_reserved_memory_ratio.model_copy(
                update={"note": "Sizing assumption carried over from the 256 GB model"}
            ),
            "tuned_max_usable_memory_gb": None,
            "memory_alternative": None,
            "base_prefill_tps_at_32k": None,
            "prefill_tps_at_1m": None,
            "street_price": alternative.purchase_offer,
        }
    )


def _model(catalog: Catalog, model_id: str) -> ModelSpec:
    found = next((m for m in catalog.models if m.id == model_id), None)
    if found is None:
        raise UnknownIdentifierError("model", model_id)
    return found


def _pair_benchmarks(catalog: Catalog, hardware_id: str, model_id: str) -> BenchmarkSet:
    """The per-call index of design.md: records of one (model_id, hardware_id) pair."""
    return BenchmarkSet(
        records=tuple(
            r for r in catalog.benchmarks if r.model_id == model_id and r.hardware_id == hardware_id
        )
    )


def _deployment(
    catalog: Catalog,
    scenario: Scenario,
    hardware: HardwareSpec,
    model: ModelSpec,
    precision: PrecisionFormat,
    nodes: float,
    params: EngineParameters,
    *,
    estimate_performance: bool = True,
) -> tuple[WorkloadResult, SizingResult, PerformanceResult | None]:
    """Workload, sizing and (for feasible pairings) performance of one deployment."""
    scenario.deployment.require_supported_calculation()
    workload = compute_workload(
        WorkloadInput(profile=scenario.workload, model=model, harnesses=catalog.harnesses), params
    )
    alternatives = tuple(
        m.name
        for m in catalog.models
        if m.type == "open-weights" and m.license_type in OPEN_LICENSES
    )
    sizing = size_deployment(
        SizingInput(
            hardware=hardware,
            model=model,
            precision=precision,
            requested_nodes=nodes,
            options=scenario.sizing,
            profile=scenario.workload,
            license_alternatives=alternatives,
        ),
        params,
    )
    performance = None
    if sizing.is_feasible and estimate_performance:
        performance = compute_performance(
            PerformanceInput(
                hardware=hardware,
                model=model,
                precision=precision,
                sizing=sizing,
                workload=workload,
                profile=scenario.workload,
                options=scenario.sizing,
                benchmarks=_pair_benchmarks(catalog, hardware.id, model.id),
            ),
            params,
        )
    return workload, sizing, performance


def size(request: SizeRequest, *, repo: CatalogRepository | None = None) -> SizeResult:
    """Sizing, workload, performance and the AA v5 score of one hardware-model pairing for
    View 1 (Req 38.1, 38.7, 38.8). Performance is computed for feasible pairings only.
    """
    request = SizeRequest.model_validate(request)
    catalog = _repository(repo).catalog(request.scenario.fx_override)
    modeled_mac = (
        modeled_memory_hardware(catalog) if request.hardware_id == MODELED_MAC_ID else None
    )
    hardware = modeled_mac or _hardware(catalog, request.hardware_id)
    model = _model(catalog, request.model_id)
    scenario = request.scenario
    options = scenario.sizing
    tuned = hardware.tuned_max_usable_memory_gb
    mac_tuning = (
        hardware.memory_architecture == MemoryArchitecture.APPLE_UNIFIED and tuned is not None
    )
    if options.apply_mac_wired_memory_override and not mac_tuning:
        options = options.model_copy(update={"apply_mac_wired_memory_override": False})
        scenario = scenario.model_copy(update={"sizing": options})
    context_limit = model.max_context_length.value
    within_limit = options.target_context_length <= context_limit
    params = load_engine_parameters()
    workload, sizing, performance = _deployment(
        catalog,
        scenario,
        hardware,
        model,
        request.precision,
        request.nodes,
        params,
        estimate_performance=within_limit and modeled_mac is None,
    )
    peak = scenario.workload.peak_concurrent_requests
    plotted = min(peak, sizing.max_concurrent_users)
    discrete = hardware.memory_architecture == MemoryArchitecture.DISCRETE
    shared = hardware.shared_host_device_memory
    separate_vram = discrete and not (shared and shared.value)
    weight_budget = weight_offload_budget(hardware, sizing.nodes_required)
    offloaded = min(sizing.weights.value, weight_budget or 0.0)
    reserve = hardware.os_reserved_memory_ratio
    amd_tuned = not discrete and options.linux_amd_override and hardware.linux_max_usable_memory_gb
    if discrete:
        pool = "VRAM" if separate_vram else "device memory"
        basis = f"{options.gpu_memory_utilization:.1%} modeled {pool} utilization"
    elif options.apply_mac_wired_memory_override and tuned is not None:
        basis = f"Simulated {tuned.value:g} GB wired-memory limit per Mac ({tuned.source_id})"
    elif amd_tuned:
        basis = f"Simulated {amd_tuned.value:g} GB Linux limit per device ({amd_tuned.source_id})"
    else:
        assert reserve is not None
        basis = f"{reserve.value:.1%} modeled reserve ({reserve.source_id})"
        if modeled_mac is not None:
            basis += " carried over from the 256 GB model"
    return SizeResult(
        sizing=sizing,
        performance=performance,
        workload=workload,
        aa_index_v5=measured_quality(catalog, model.id, BenchmarkMetric.AA_INDEX_V5, params),
        memory_fit=MemoryFit(
            memory_pool="vram" if separate_vram else "unified",
            usable_memory_basis=basis,
            model_context_limit_tokens=context_limit,
            within_model_context=within_limit,
            single_request_fits=sizing.is_feasible,
            peak_requests_fit=sizing.is_feasible and plotted == peak,
            declared_peak_requests=peak,
            plotted_active_requests=plotted,
            unmet_peak_requests=peak - plotted,
            retained_sessions=scenario.workload.concurrent_agent_instances,
            device_weights_gb=sizing.weights.value - offloaded,
            offloaded_weights_gb=offloaded,
            weight_offload_budget_gb=weight_budget,
            host_ram_budget_gb=(
                max(0.0, sizing.usable_system_ram_gb - offloaded)
                if sizing.usable_system_ram_gb is not None
                else None
            ),
            memory_only_hardware=modeled_mac is not None,
        ),
    )


def _fleet_budget_check(
    period: Literal["one_time", "60_months"],
    limit: float,
    total: float | None,
    known: float,
) -> FleetBudgetCheck:
    if known > limit:
        return FleetBudgetCheck(period=period, limit_usd=limit, status="exceeded")
    return FleetBudgetCheck(
        period=period, limit_usd=limit, status="unknown" if total is None else "within_budget"
    )


def plan_enterprise_fleet(
    request: FleetPlanRequest, *, repo: CatalogRepository | None = None
) -> FleetPlanResult:
    """Evaluate shared replicas under the applied load and price caller-declared counts."""
    return _plan_enterprise_fleet(
        request, _repository(repo).catalog(request.scenario.fx_override), load_engine_parameters()
    )


def _plan_enterprise_fleet(
    request: FleetPlanRequest,
    catalog: Catalog,
    params: EngineParameters,
    *,
    cost_lower_bound: bool = False,
    rental: RentalSpec | None = None,
) -> FleetPlanResult:
    scenario = request.scenario
    hardware = _hardware(catalog, request.hardware_id)
    model = _model(catalog, request.model_id)
    if rental is not None:
        hardware = rental_hardware(hardware, rental)
    elif request.nodes not in hardware.simulation_node_counts:
        raise EngineInputError("nodes", str(hardware.simulation_node_counts), hardware.id)

    profile = scenario.workload
    workload = compute_workload(
        WorkloadInput(profile=profile, model=model, harnesses=catalog.harnesses), params
    )
    memory = size_deployment(
        SizingInput(
            hardware=hardware,
            model=model,
            precision=request.precision,
            requested_nodes=request.nodes,
            options=scenario.sizing.model_copy(update={"joint_memory": None}),
            profile=profile,
            license_alternatives=(),
        ),
        params,
    )
    kv_supported, capacity_basis = fleet_kv_basis(model, scenario.sizing)
    issue = memory.oom_reason
    if (
        not kv_supported
        and memory.kv_pool_gb > 0
        and issue
        and issue.startswith("OOM: the KV cache of one user")
    ):
        issue = None
    if scenario.sizing.target_context_length > model.max_context_length.value:
        issue = f"Configured context exceeds the model's {model.max_context_length.value:,} tokens."
    sources = (
        hardware.os_reserved_memory_ratio,
        hardware.tuned_max_usable_memory_gb,
        hardware.linux_max_usable_memory_gb,
        hardware.system_ram_offload_gb,
        model.num_layers,
        model.active_kv_layer_ratio,
        model.num_kv_heads,
        model.head_dim,
        model.latent_cache_geometry,
    )
    slots = memory.max_concurrent_users if kv_supported else None
    sizing_input = FleetSizingInput(
        capacity=ReplicaCapacity(
            gpus_per_replica=request.nodes * hardware.gpus_per_unit.value,
            request_slots=slots if issue is None else 0,
            capacity_basis=capacity_basis,
            source_ids=tuple(
                dict.fromkeys(
                    (
                        "ASSUMPTION-MVP",
                        hardware.advertised_memory_gb.source_id,
                        hardware.gpus_per_unit.source_id,
                        *memory.weights.origin.source_ids,
                        *(source.source_id for source in sources if source is not None),
                    )
                )
            ),
        ),
        peak_concurrent_requests=profile.peak_concurrent_requests,
        retained_sessions=profile.concurrent_agent_instances,
        required_output_tps=workload.monthly_output_demand
        / (profile.active_hours_per_month * 3600),
        spare_replicas=request.spare_replicas,
    )
    output_check = None
    modeled_output = None
    if sizing_input.capacity.request_slots != 0:
        perf = PerformanceInput(
            hardware=hardware,
            model=model,
            precision=request.precision,
            sizing=memory,
            workload=workload,
            profile=profile,
            options=scenario.sizing,
            benchmarks=_pair_benchmarks(catalog, hardware.id, model.id),
        )
        # A run on the purchased hardware ID cannot establish service for a rental package.
        has_match_conditions = rental is None and scenario.sizing.benchmark_conditions is not None
        if has_match_conditions:
            sizing_input, output_check = with_matched_output(
                sizing_input, perf, request.active_replicas
            )
        if output_check is None:
            modeled_output = estimate_fleet_output(
                sizing_input, perf, params, request.active_replicas
            )
            if (
                has_match_conditions
                and request.active_replicas is None
                and modeled_output is not None
                and modeled_output.meets_monthly_demand
            ):
                sizing_input, output_check = with_matched_output(
                    sizing_input, perf, modeled_output.evaluated_active_replicas
                )
                if output_check is not None:
                    modeled_output = None
    sizing = plan_fleet(sizing_input)
    planning_count = request.active_replicas
    if planning_count is None:
        if output_check is not None and output_check.meets_monthly_demand:
            planning_count = output_check.active_replicas
        elif modeled_output is not None and modeled_output.meets_monthly_demand:
            planning_count = modeled_output.evaluated_active_replicas
    # An unpriced full fleet can still exceed budget on its known physical floor.
    load_count = planning_count or sizing.minimum_active_replicas_lower_bound
    active = request.active_replicas
    if active is None and cost_lower_bound:
        active = load_count
    result = FleetPlanResult(
        employee_seats=profile.active_users,
        workload=workload,
        sizing_input=sizing_input,
        sizing=sizing,
        output_at_selected_count=output_check,
        modeled_output=modeled_output,
        planning_active_replicas=planning_count,
        memory_comparison=compare_physical_memory(
            hardware,
            memory.weights.value,
            memory.m_kv_single_gb if kv_supported else None,
            profile.peak_concurrent_requests,
        ),
        ideal_peak_requests_per_active_replica=(
            (profile.peak_concurrent_requests + load_count - 1) // load_count
            if load_count
            else None
        ),
        usable_memory_gb=memory.usable_memory_gb,
        weights_gb=memory.weights.value,
        kv_pool_gb=memory.kv_pool_gb,
        kv_gb_per_request=memory.m_kv_single_gb if kv_supported else None,
        replica_issue=issue,
        catalog_hardware_unit_price=hardware.street_price,
    )
    if active is None:
        return result

    deployment = FleetDeployment(
        active_replicas=active,
        spare_replicas=request.spare_replicas,
        gpus_per_replica=sizing_input.capacity.gpus_per_replica,
        employee_seats=profile.active_users,
    )
    prices = request.prices.copy()
    if rental is not None:
        prices["replica_purchase"] = rental.setup_fee
        prices["active_replica_monthly"] = rental.monthly_price
        prices["spare_replica_monthly"] = rental.monthly_price
    cost = cost_fleet(
        FleetCostInput(
            deployment=deployment,
            replica_purchase=prices.get("replica_purchase"),
            shared_setup=prices.get("shared_setup"),
            active_replica_monthly=prices.get("active_replica_monthly"),
            spare_replica_monthly=prices.get("spare_replica_monthly"),
            shared_monthly=prices.get("shared_monthly"),
            employee_monthly=prices.get("employee_monthly"),
        )
    )
    # Catalog unit prices cover hardware only. A complete purchase budget can supersede them.
    hardware_subtotal = (
        (active + request.spare_replicas) * request.nodes * hardware.street_price.value
        if "replica_purchase" not in prices
        else None
    )
    known_one_time = sum(row.total_usd or 0 for row in cost.components[:2]) + (
        hardware_subtotal or 0
    )
    known_monthly = sum(row.total_usd or 0 for row in cost.components[2:])
    known_60_month = known_one_time + 60 * known_monthly
    fin = scenario.financials
    checks = []
    if fin.max_capex_budget_usd is not None:
        checks.append(
            _fleet_budget_check(
                "one_time", fin.max_capex_budget_usd, cost.one_time_usd, known_one_time
            )
        )
    if fin.max_tco_budget_usd is not None:
        checks.append(
            _fleet_budget_check(
                "60_months",
                fin.max_tco_budget_usd,
                cost.cost_60m_usd,
                known_60_month,
            )
        )
    return result.model_copy(
        update={
            "deployment": deployment,
            "deployment_gpu_count": (active + request.spare_replicas) * deployment.gpus_per_replica,
            "cost": cost,
            "catalog_hardware_subtotal_usd": hardware_subtotal,
            "known_one_time_usd": known_one_time,
            "known_monthly_usd": known_monthly,
            "known_60_month_usd": known_60_month,
            "budget_checks": tuple(checks),
        }
    )


def _baselines(catalog: Catalog, scenario: Scenario, params: EngineParameters) -> BaselineResult:
    """Baselines A to C for the reference API model and the selected plan (Req 24)."""
    defaults = catalog.baseline_defaults
    ref_model = _model(
        catalog, scenario.decision.reference_api_model_id or defaults.reference_api_model_id
    )
    plan_id = scenario.financials.subscription_plan_id or defaults.default_plan_id
    plan = next((p for p in defaults.plans if p.id == plan_id), None)
    if plan is None:
        raise UnknownIdentifierError("subscription plan", plan_id)
    workload_ref = compute_workload(
        WorkloadInput(profile=scenario.workload, model=ref_model, harnesses=catalog.harnesses),
        params,
    )
    return compute_baselines(
        BaselineInput(
            workload_ref=workload_ref,
            profile=scenario.workload,
            ref_model=ref_model,
            plan=plan,
            gateway_fee_usd=defaults.gateway_fee_per_month.value,
            financials=scenario.financials,
        ),
        params,
    )


ONPREM_ID = re.compile(r"^onprem:([^:]+):(\d+)x:([^:]+):([^:]+)$")
ONPREM_ID_FORMAT = (
    "onprem:{hardware_id}:{nodes}x:{model_id}:{precision} "
    "(rental, API and hybrid candidates are added by Tasks 8 and 9)"
)
NO_PERFORMANCE = PerformanceResult(
    decode_tps=None, prefill_tps=None, ttft_s=None, effective_tps=None, warnings=(), traces=()
)


def _parse_onprem_id(candidate_id: str) -> tuple[str, int, str, PrecisionFormat]:
    match = ONPREM_ID.match(candidate_id)
    if match is None:
        raise EngineInputError("candidate_id", ONPREM_ID_FORMAT, candidate_id)
    hardware_id, nodes, model_id, precision = match.groups()
    try:
        return hardware_id, int(nodes), model_id, PrecisionFormat(precision)
    except ValueError as exc:
        allowed = ", ".join(p.value for p in PrecisionFormat)
        raise EngineInputError("precision", allowed, candidate_id) from exc


def _archetype(hardware: HardwareSpec) -> str:
    """Spec 05 §2.2 archetype of an on-premise deployment (design.md archetype mapping)."""
    if hardware.deployment_mode == DeploymentMode.PER_SEAT_WORKSTATION:
        return "Sovereign Per-Seat Workstation"
    if hardware.deployment_mode in (
        DeploymentMode.HETEROGENEOUS_ROUTED_APPLIANCE,
        DeploymentMode.WIRELESS_EGPU_APPLIANCE,
        DeploymentMode.TIERED_OFFLOAD_APPLIANCE,
    ):
        return "Heterogeneous Modality / Scavenged Rig"
    return "Sovereign Centralized Server / PD-Disagg"


def _project_onprem(
    request: TcoRequest,
    *,
    repo: CatalogRepository | None = None,
    params: EngineParameters | None = None,
    selected_hybrid: CandidateEvaluation | None = None,
) -> TcoProjection:
    """TCO of one on-premise candidate plus Baselines A to C for View 2 and the audit drawer
    (Req 13.7, 22-26, 38.7, 38.8), anchored on the explicitly selected deployment."""
    request = TcoRequest.model_validate(request)
    scenario = request.scenario
    catalog = _repository(repo).catalog(scenario.fx_override)
    hardware_id, nodes, model_id, precision = _parse_onprem_id(request.candidate_id)
    hardware = _hardware(catalog, hardware_id)
    model = _model(catalog, model_id)
    params = params or load_engine_parameters()
    workload, sizing, performance = _deployment(
        catalog, scenario, hardware, model, precision, nodes, params
    )
    baselines = _baselines(catalog, scenario, params)
    ref_model = _model(catalog, baselines.reference_model_id)
    tco = compute_tco(
        TcoInput(
            deployment=scenario.deployment,
            hardware=hardware,
            nodes=nodes,
            sizing=sizing,
            performance=performance or NO_PERFORMANCE,
            workload=workload,
            profile=scenario.workload,
            financials=scenario.financials,
            tariffs=catalog.tariffs,
            hubs=catalog.hubs,
            benchmarks=_pair_benchmarks(catalog, hardware.id, model.id),
            options=scenario.sizing,
            cloud_ttft_s=ref_model.api_ttft_s.value if ref_model.api_ttft_s else None,
        ),
        params,
    )
    candidate = CandidateEvaluation(
        candidate_id=request.candidate_id,
        kind=CandidateKind.ONPREM,
        label=f"{hardware.name} x {nodes} + {model.name} {precision.value}",
        archetype="Sovereign Shared Server"
        if scenario.deployment.topology == "shared-server"
        else _archetype(hardware),
        hardware_id=hardware.id,
        nodes=nodes,
        model_id=model.id,
        precision=precision,
        rental_id=None,
        api_model_id=None,
        local_candidate_id=None,
        sizing=sizing,
        performance=performance,
        tco=tco,
        capex=tco.capex.value,
        monthly_cost=tco.monthly_opex_total,
        cost_60m=tco.cost_60m,
        price_origin=tco.capex.origin,
        quality=None,
        risk=0.0,
        popularity=0.0,
        utilization=tco.utilization,
        eu_compliant=sizing.eu_commercial_license_valid,
        failures=(),
        notes=("quality, risk and popularity are set by the Decision_Engine (Task 9)",),
    )
    rental = next((r for r in catalog.rentals if r.id == "hetzner-gex63"), None)
    if rental is None:
        rental = next(iter(catalog.rentals), None)
    if rental is None:
        raise EngineInputError("rentals", "at least one EU rental for the comparison")
    rental_cost = compute_rental_cost(
        RentalCostInput(rental=rental, personnel_monthly_usd=dict(tco.monthly_opex)["personnel"]),
        params,
    )
    remote_monthly = baselines.c_monthly.value if baselines.c_monthly else None
    remote_model = ref_model.id
    if selected_hybrid is not None:
        remote = selected_hybrid.components[1]
        remote_monthly = remote.monthly_cost
        remote_model = remote.model_id
    if scenario.financials.local_offload_ratio == 1:
        remote_monthly = 0.0  # No API usage contributes to a fully local projection.
    hybrid = (
        compute_hybrid_cost(
            HybridCostInput(
                include_resale=scenario.financials.effective_costs().include_resale_value,
                local=tco,
                api_c_monthly_usd=remote_monthly,
                local_offload_ratio=scenario.financials.local_offload_ratio,
            ),
            params,
        )
        if remote_monthly is not None
        else None
    )
    baseline_d = compute_baseline_d(
        BaselineDInput(
            performance=performance,
            utilization=tco.utilization,
            profile=scenario.workload,
            model=model,
            infeasible_reason=sizing.oom_reason if not sizing.is_feasible else None,
        ),
        params,
    )
    timeline = compute_timeline(
        TimelineInput(
            anchor_candidate_id=candidate.candidate_id,
            onprem=tco,
            include_resale=scenario.financials.effective_costs().include_resale_value,
            baselines=baselines,
            baseline_d=baseline_d,
            rental=rental_cost,
            hybrid=hybrid,
            hybrid_api_model_id=remote_model,
            decode_tps=performance.decode_tps if performance else None,
            open_output_price=model.open_weights_output_price_per_1m,
        ),
        params,
    )
    return TcoProjection(candidate=candidate, timeline=timeline, baselines=baselines)


def recommend(
    request: RecommendRequest, *, repo: CatalogRepository | None = None
) -> Recommendation:
    """Enumerate, filter and rank using one repository snapshot (Req 27-29/38)."""
    request = RecommendRequest.model_validate(request)
    catalog = _repository(repo).catalog(request.scenario.fx_override)
    return _recommend(catalog, request.scenario, load_engine_parameters())


def _assess_fleet_option(
    candidate: CandidateEvaluation, plan: FleetPlanResult
) -> tuple[Literal["budget_exceeded", "insufficient_capacity", "provisional"], tuple[str, ...]]:
    blockers: list[str] = []
    sizing = plan.sizing
    minimum = sizing.minimum_active_replicas_lower_bound
    active = plan.deployment.active_replicas if plan.deployment else None
    short = bool(sizing.impossible) or (
        minimum is not None and active is not None and active < minimum
    )
    if sizing.impossible:
        blockers.append(plan.replica_issue or "This configuration has no finite capacity bound.")
    elif plan.sizing_input.capacity.request_slots is None:
        blockers.append(sizing.capacity_basis)
    elif short:
        blockers.append(
            f"The declared {active} active replicas fall below the bound of "
            f"{minimum} active replicas."
        )

    observation = plan.output_at_selected_count
    if observation is not None and not observation.meets_monthly_demand:
        short = True
        blockers.append(
            f"At {observation.active_replicas} active replicas, the observed successful output "
            f"throughput of {observation.successful_output_tps_per_replica:g} tokens/s per "
            f"replica falls short of monthly demand (run {observation.run_id})."
        )
    elif observation is None and plan.sizing_input.capacity.aggregate_output_tps is None:
        estimate = plan.modeled_output
        if estimate is not None and not estimate.meets_monthly_demand:
            short = True
            if estimate.minimum_active_replicas is None:
                blockers.append(
                    f"At the declared peak, even one active replica per simultaneous request "
                    f"supplies only {estimate.peak_limited_max_output_tps:,.0f} "
                    "modeled output tokens/s."
                )
            else:
                blockers.append(
                    f"At {estimate.evaluated_active_replicas} active replicas, modeled throughput "
                    f"falls short. The output formula requires "
                    f"{estimate.minimum_active_replicas} active replicas."
                )
        blockers.append(
            "Monthly throughput needs successful output tokens/s measured at "
            "the allocated replica load."
        )
    for failure in candidate.failures:
        if failure.name == "users_served" and candidate.utilization is not None:
            blockers.append(
                f"At the full workload, monthly output demand uses {candidate.utilization:,.1%} "
                "of the original deployment's modeled output capacity."
            )
        elif failure.name in {"min_tps", "max_ttft"}:
            metric = "per-request speed" if failure.name == "min_tps" else "time to first token"
            blockers.append(
                f"Recheck {metric} at the allocated load. The original deployment reported "
                f"{failure.measured} against a requirement of {failure.threshold}."
            )
    blockers.extend(
        (
            "Verify joint placement of retained sessions and active request memory.",
            "Verify client latency and request outcomes at the fleet's declared load.",
            "Establish task quality for the exact model artifact and workload.",
            "If failover is required, verify spare readiness, state recovery and "
            "capacity after a replica loss.",
        )
    )
    if plan.cost and plan.cost.unresolved:
        blockers.append(
            "Complete applicable purchase and operating prices before comparing total cost."
        )
    exceeded = any(check.status == "exceeded" for check in plan.budget_checks)
    if short:
        return "insufficient_capacity", tuple(blockers)
    return ("budget_exceeded" if exceeded else "provisional"), tuple(blockers)


def _fleet_options(
    catalog: Catalog,
    scenario: Scenario,
    params: EngineParameters,
    candidates: tuple[CandidateEvaluation, ...],
    *,
    include_rentals: bool,
) -> tuple[tuple[FleetOption, ...], tuple[str, ...]]:
    # These checks depend on workload allocation or fleet pricing. All other single-deployment
    # requirements (including model quality, context floor, memory fit and licence) still apply.
    recheck = {
        "users_served",
        "peak_capacity",
        "joint_memory",
        "min_tps",
        "max_ttft",
        "tco_budget",
        "capex_budget",
    }
    options: list[FleetOption] = []
    exclusions: dict[str, int] = {}
    rentals = {rental.id: rental for rental in catalog.rentals} if include_rentals else {}
    for candidate in candidates:
        rental = rentals.get(candidate.rental_id or "")
        failures = {failure.name for failure in candidate.failures}
        if candidate.kind != CandidateKind.ONPREM and (
            rental is None or not failures.intersection(("peak_capacity", "users_served"))
        ):
            continue
        disqualifiers = failures - recheck
        if disqualifiers:
            for name in disqualifiers:
                exclusions[name] = exclusions.get(name, 0) + 1
            continue
        if rental is not None:
            assert candidate.precision is not None
            hardware = rental.gpu_hardware_id
            nodes = rental.gpu_count.value
            model, precision = candidate.model_id, candidate.precision
        else:
            hardware, nodes, model, precision = _parse_onprem_id(candidate.candidate_id)
        plan = _plan_enterprise_fleet(
            FleetPlanRequest(
                scenario=scenario,
                hardware_id=hardware,
                nodes=nodes,
                model_id=model,
                precision=precision,
                active_replicas=scenario.deployment.active_replicas,
                spare_replicas=scenario.deployment.spare_replicas,
            ),
            catalog,
            params,
            cost_lower_bound=True,
            rental=rental,
        )
        status, blockers = _assess_fleet_option(candidate, plan)
        options.append(
            FleetOption(
                candidate_id=candidate.candidate_id,
                label=candidate.label,
                hardware_id=hardware,
                model_id=model,
                nodes=nodes,
                precision=precision,
                plan=plan,
                status=status,
                blockers=blockers,
            )
        )
    if options:
        # Display order only. Incomplete service or cost evidence cannot establish a winner.
        status_order = {"provisional": 0, "budget_exceeded": 1, "insufficient_capacity": 2}
        options.sort(
            key=lambda option: (
                status_order[option.status],
                len(option.blockers),
                option.candidate_id,
            )
        )
        return tuple(options), ()
    reasons = tuple(
        f"{count} local configurations failed the {name.replace('_', ' ')} check."
        for name, count in sorted(exclusions.items())
    )
    return (), reasons or ("The applied catalog contains no local replica configurations.",)


def _recommend(
    catalog: Catalog, scenario: Scenario, params: EngineParameters, *, include_fleets: bool = True
) -> Recommendation:
    preset = next((p for p in catalog.presets if p.id == scenario.decision.preset), None)
    use_case = next((u for u in catalog.use_cases if u.id == scenario.decision.use_case), None)
    if preset is None:
        raise UnknownIdentifierError("preset", scenario.decision.preset)
    if use_case is None:
        raise UnknownIdentifierError("use case", scenario.decision.use_case)
    if scenario.decision.reference_api_model_id:
        _model(catalog, scenario.decision.reference_api_model_id)
    fleet_only = scenario.deployment.topology == "replica-fleet"
    replica_scenario = (
        scenario.model_copy(update={"deployment": DeploymentIntent(topology="shared-server")})
        if fleet_only
        else scenario
    )
    candidates = generate_candidates(
        CandidateInput(catalog=catalog, scenario=replica_scenario), params
    )
    filtered = apply_hard_filters(
        FilterInput(candidates=candidates.candidates, scenario=replica_scenario, use_case=use_case),
        params,
    )
    ranking = rank_candidates(
        RankingInput(
            feasible=() if fleet_only else filtered.feasible,
            tps_target=None
            if scenario.decision.reward_excess_performance
            else scenario.workload.min_acceptable_tps,
            ttft_target=None
            if scenario.decision.reward_excess_performance
            else scenario.workload.max_acceptable_ttft_seconds,
            weights=scenario.decision.weights or preset.weights,
            method=scenario.decision.method,
        ),
        params,
    )
    # A per-seat workstation deployment may contain one system per employee. Its modeled
    # capacity cannot establish that a shared single deployment covers the applied demand.
    per_seat = {
        hardware.id
        for hardware in catalog.hardware
        if hardware.deployment_mode == DeploymentMode.PER_SEAT_WORKSTATION
        and scenario.deployment.topology == "legacy-catalog"
        and scenario.workload.active_users > 1
    }
    # A fitting rental does not answer whether a purchased fleet can cover the workload.
    shared_purchase_fits = any(
        candidate.kind == CandidateKind.ONPREM and candidate.hardware_id not in per_seat
        for candidate in filtered.feasible
    )
    fleet_evaluated = include_fleets and (fleet_only or not shared_purchase_fits)
    options, blockers = (
        _fleet_options(
            catalog,
            scenario,
            params,
            filtered.feasible + filtered.rejected,
            include_rentals=not fleet_only,
        )
        if fleet_evaluated
        else ((), ())
    )
    return Recommendation(
        use_case=scenario.decision.use_case,
        method=ranking.method,
        weights_normalised=ranking.weights_normalised,
        ranked=ranking.ranked,
        rejected=() if fleet_only else filtered.rejected,
        explanation=ranking.explanation,
        ranking_error=ranking.ranking_error,
        warnings=() if fleet_only else candidates.warnings + _coverage_warnings(filtered.rejected),
        fleet_evaluated=fleet_evaluated,
        fleet_options=options,
        fleet_blockers=blockers,
        evidence_status=(
            "no_known_feasible_option"
            if not fleet_only
            and not filtered.feasible
            and all(any(f.status == "unmet" for f in c.failures) for c in filtered.rejected)
            else "insufficient_evidence"
        ),
    )


def _coverage_warnings(rejected: tuple[CandidateEvaluation, ...]) -> tuple[str, ...]:
    count = sum(
        c.kind == CandidateKind.API
        and any(
            f.name in ("min_tps", "max_ttft") and f.measured == "not available" for f in c.failures
        )
        for c in rejected
    )
    return (
        (
            f"{count} API alternatives excluded with missing performance evidence. "
            "Missing data is not measured failure.",
        )
        if count
        else ()
    )


def _anchor(recommendation: Recommendation) -> str | None:
    if recommendation.ranked:
        top = recommendation.ranked[0].evaluation
        if top.kind == CandidateKind.ONPREM:
            return top.candidate_id
    all_candidates = (*[r.evaluation for r in recommendation.ranked], *recommendation.rejected)
    hybrid = next((c for c in all_candidates if c.kind == CandidateKind.HYBRID), None)
    return hybrid.local_candidate_id if hybrid else None


def evaluate_scenario(
    request: ScenarioRequest,
    *,
    repo: CatalogRepository | None = None,
    params: EngineParameters | None = None,
) -> ScenarioResult:
    """Complete scenario plus the on-premise timeline anchor of design D-09."""
    request = ScenarioRequest.model_validate(request)
    repository = _repository(repo)
    scenario = request.scenario
    catalog = repository.catalog(scenario.fx_override)
    params = params or load_engine_parameters()
    recommendation = _recommend(catalog, scenario, params)
    anchor_id = _anchor(recommendation)
    projection = (
        _project_onprem(
            TcoRequest(scenario=scenario, candidate_id=anchor_id), repo=repository, params=params
        )
        if anchor_id
        else None
    )
    return ScenarioResult(
        engine_parameters=params,
        catalog_fingerprint=hashlib.sha256(catalog.model_dump_json().encode()).hexdigest(),
        scenario=scenario,
        recommendation=recommendation,
        baselines=projection.baselines if projection else _baselines(catalog, scenario, params),
        timeline=projection.timeline if projection else None,
        fx_rate=catalog.fx_active_rate,
        fx_source_id=catalog.fx.source_id,
        fx_rate_date=catalog.fx.rate_date,
        fx_is_override=catalog.fx_is_override,
        sources=catalog.sources,
        warnings=recommendation.warnings,
    )


def project_tco(request: TcoRequest, *, repo: CatalogRepository | None = None) -> TcoProjection:
    """Project any generated candidate; preserve the independent on-premise simulator."""
    request = TcoRequest.model_validate(request)
    repository = _repository(repo)
    request.scenario.deployment.require_supported_calculation()
    params = load_engine_parameters()
    result = _recommend(
        repository.catalog(request.scenario.fx_override),
        request.scenario,
        params,
        include_fleets=False,
    )
    candidates = (*[r.evaluation for r in result.ranked], *result.rejected)
    candidate = next((c for c in candidates if c.candidate_id == request.candidate_id), None)
    if candidate is None:
        if request.candidate_id.startswith("onprem:"):
            return _project_onprem(request, repo=repository, params=params)
        if not request.candidate_id.startswith(("api:", "rental:", "hybrid:")):
            raise EngineInputError("candidate_id", "onprem:, api:, rental: or hybrid: identifier")
        raise UnknownIdentifierError("candidate", request.candidate_id)
    anchor_id = (
        candidate.candidate_id if candidate.kind == CandidateKind.ONPREM else _anchor(result)
    )
    selected_hybrid = candidate if candidate.kind == CandidateKind.HYBRID else None
    if selected_hybrid is not None:
        anchor_id = selected_hybrid.local_candidate_id
    projection = (
        _project_onprem(
            TcoRequest(scenario=request.scenario, candidate_id=anchor_id),
            repo=repository,
            params=params,
            selected_hybrid=selected_hybrid,
        )
        if anchor_id
        else None
    )
    return TcoProjection(
        candidate=candidate,
        timeline=projection.timeline if projection else None,
        baselines=projection.baselines
        if projection
        else _baselines(
            repository.catalog(request.scenario.fx_override),
            request.scenario,
            params,
        ),
    )
