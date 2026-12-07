"""All applicable hard filters, including each hybrid component (Req 28)."""

from collections.abc import Callable
from functools import cache

from ai_tco_dss.domain import (
    CandidateEvaluation,
    CandidateKind,
    EngineParameters,
    FilteredCandidates,
    FilterFailure,
    FilterInput,
    WorkloadProfile,
)
from ai_tco_dss.domain.base import Metric, ValueOrigin
from ai_tco_dss.domain.results import RequirementEvidence


def _ttft_for_requirement(c: CandidateEvaluation, profile: WorkloadProfile) -> Metric | None:
    perf = c.performance
    if perf is None:
        return None
    if profile.ttft_statistic == "unspecified":
        return perf.ttft_s
    record = perf.loaded_service
    if profile.ttft_statistic == "p95" and record and record.loaded_service:
        p95 = record.loaded_service.p95_ttft_s
        if p95 is not None:
            return Metric(
                value=p95,
                unit="s",
                origin=ValueOrigin(origin="measured", source_ids=(record.source_id,)),
            )
    return None


def _failures(c: CandidateEvaluation, inp: FilterInput) -> tuple[FilterFailure, ...]:
    if c.kind == CandidateKind.HYBRID:
        if not c.components:
            return (
                FilterFailure(
                    name="engine_input",
                    measured="component evaluations not available",
                    threshold="local and API component evaluations required",
                ),
            )
        # One failure per rule, with all failing components identified.
        failures: dict[str, list[tuple[str, FilterFailure]]] = {}
        for part in c.components:
            for failure in _failures(part, inp):
                if failure.name == "tco_budget":
                    continue  # The hybrid budget applies to the combined routed workload.
                failures.setdefault(failure.name, []).append((part.candidate_id, failure))
        component_failures = tuple(
            FilterFailure(
                name=name,
                status="unmet" if any(f.status == "unmet" for _, f in group) else "unknown",
                measured="; ".join(f"{cid}: {f.measured}" for cid, f in group),
                threshold="; ".join(dict.fromkeys(f.threshold for _, f in group)),
            )
            for name, group in failures.items()
        )
        budget = inp.scenario.financials.max_tco_budget_usd
        if budget is not None and (c.cost_60m is None or c.cost_60m > budget):
            component_failures += (
                FilterFailure(
                    name="tco_budget",
                    measured=str(c.cost_60m) if c.cost_60m is not None else "not available",
                    status="unknown" if c.cost_60m is None else "unmet",
                    threshold=f"<= {budget:g} USD over 60 months",
                ),
            )
        return component_failures
    profile, fin = inp.scenario.workload, inp.scenario.financials
    api = c.kind == CandidateKind.API
    sizing, perf = c.sizing, c.performance
    failures_list = list(c.failures)

    def check(name: str, ok: bool, measured: object, threshold: object) -> None:
        if not ok:
            failures_list.append(
                FilterFailure(
                    name=name,
                    status="unknown"
                    if measured is None or measured == "not available"
                    else "unmet",
                    measured=str(measured) if measured is not None else "not available",
                    threshold=str(threshold),
                )
            )

    if not api:
        check(
            "memory_fit",
            sizing is not None and sizing.is_feasible,
            sizing.is_feasible if sizing else None,
            True,
        )
        check(
            "eu_license",
            sizing is not None and sizing.eu_commercial_license_valid,
            sizing.eu_commercial_license_valid if sizing else None,
            True,
        )
    if api and fin.strict_eu_sovereignty:
        check(
            "eu_sovereignty",
            c.api_has_eu_endpoint,
            "no EU-pinned endpoint",
            "EU-pinned endpoint required",
        )
    tps = perf.effective_tps.value if perf and perf.effective_tps else None
    if profile.min_acceptable_tps is not None:
        check(
            "min_tps",
            tps is not None and tps >= profile.min_acceptable_tps,
            tps,
            f">= {profile.min_acceptable_tps:g} tok/s",
        )
    if profile.max_acceptable_ttft_seconds is not None:
        ttft_metric = _ttft_for_requirement(c, profile)
        ttft = ttft_metric.value if ttft_metric else None
        check(
            "max_ttft",
            ttft is not None and ttft <= profile.max_acceptable_ttft_seconds,
            ttft,
            f"<= {profile.max_acceptable_ttft_seconds:g} s"
            + (f" ({profile.ttft_statistic})" if profile.ttft_statistic != "unspecified" else ""),
        )
    if not api:
        slots = sizing.max_concurrent_users if sizing else None
        check(
            "peak_capacity",
            slots is not None and slots >= profile.peak_concurrent_requests,
            f"{slots} resident request slots" if slots is not None else None,
            f">= {profile.peak_concurrent_requests} simultaneous requests at target context",
        )
        if sizing and sizing.joint_memory:
            joint = sizing.joint_memory
            check(
                "joint_memory",
                joint.fits,
                f"{joint.required_gb:.2f} GB modeled in a single shared pool",
                f"<= {joint.available_gb:.2f} GB available",
            )
        check(
            "users_served",
            c.utilization is not None and c.utilization <= 1.0,
            c.utilization,
            "<= 1.0",
        )
    context_ok = (
        (c.model_max_context_tokens is not None and c.model_max_context_tokens >= 128000)
        if api
        else (sizing is not None and sizing.meets_128k_agentic_context_floor)
    )
    check(
        "context_128k",
        context_ok,
        c.model_max_context_tokens
        if api
        else (sizing.meets_128k_agentic_context_floor if sizing else None),
        ">= 128000 tokens" if api else True,
    )
    check(
        "quality_floor",
        c.quality is not None and c.quality.value >= inp.use_case.quality_floor.value,
        c.quality.value if c.quality else "not available",
        f">= {inp.use_case.quality_floor.value:g}",
    )
    target = inp.scenario.sizing.target_context_length
    if target > 128000:
        check(
            "requested_context",
            c.model_max_context_tokens is not None and c.model_max_context_tokens >= target,
            c.model_max_context_tokens,
            f">= {target} tokens",
        )
    if fin.max_tco_budget_usd is not None:
        check(
            "tco_budget",
            c.cost_60m is not None and c.cost_60m <= fin.max_tco_budget_usd,
            c.cost_60m,
            f"<= {fin.max_tco_budget_usd:g} USD over 60 months",
        )
    if fin.max_capex_budget_usd is not None and c.kind == CandidateKind.ONPREM:
        check(
            "capex_budget",
            c.capex <= fin.max_capex_budget_usd,
            c.capex,
            f"<= {fin.max_capex_budget_usd:g} USD",
        )
    return tuple(failures_list)


def _requirements(
    c: CandidateEvaluation,
    inp: FilterInput,
    failures: tuple[FilterFailure, ...],
    evidence: Callable[..., RequirementEvidence],
) -> tuple[RequirementEvidence, ...]:
    """Report conditional planning checks and evidence for each applicable requirement."""
    if c.kind == CandidateKind.HYBRID and c.components:
        return tuple(
            e.model_copy(update={"detail": f"{part.candidate_id}: {e.detail}"})
            for part in c.components
            for e in _requirements(part, inp, _failures(part, inp), evidence)
        ) + tuple(
            evidence(name=f.name, status=f.status, detail=f"{f.measured}; {f.threshold}")
            for f in failures
            if f.name != "joint_memory"
        )
    profile, fin = inp.scenario.workload, inp.scenario.financials
    analytical = ValueOrigin(
        origin="formula",
        source_ids=tuple(
            dict.fromkeys(
                (*c.sizing.weights.origin.source_ids, "ASSUMPTION-MVP")
                if c.sizing
                else ("ASSUMPTION-MVP",)
            )
        ),
    )
    origins: dict[str, ValueOrigin | None] = {
        "context_128k": None,
        "quality_floor": c.quality.origin if c.quality else None,
    }
    if c.kind != CandidateKind.API:
        origins.update(memory_fit=analytical, peak_capacity=analytical, eu_license=None)
        origins["users_served"] = (
            c.tco.aggregate_tps.origin if c.tco and c.tco.aggregate_tps else None
        )
    if c.kind == CandidateKind.API and fin.strict_eu_sovereignty:
        origins["eu_sovereignty"] = None
    if profile.min_acceptable_tps is not None:
        origins["min_tps"] = (
            c.performance.effective_tps.origin
            if c.performance and c.performance.effective_tps
            else None
        )
    ttft_metric = None
    if profile.max_acceptable_ttft_seconds is not None:
        ttft_metric = _ttft_for_requirement(c, profile)
        origins["max_ttft"] = ttft_metric.origin if ttft_metric else None
    if inp.scenario.sizing.target_context_length > 128000:
        origins["requested_context"] = None
    if fin.max_tco_budget_usd is not None:
        origins["tco_budget"] = c.price_origin
    if fin.max_capex_budget_usd is not None and c.kind == CandidateKind.ONPREM:
        origins["capex_budget"] = c.price_origin
    by_name = {f.name: f for f in failures}
    checks = []
    for name in dict.fromkeys((*origins, *by_name)):
        if name == "joint_memory":
            continue  # Report the planning and evidence statuses together below.
        failure = by_name.get(name)
        detail = (
            f"{failure.measured}; required {failure.threshold}"
            if failure
            else "Configured check met under current catalog/model assumptions; "
            "not service validation."
        )
        if name == "quality_floor":
            detail += " Uses model-level reference/proxy quality, not exact-artifact task evidence."
        observed_p95 = (
            ttft_metric if name == "max_ttft" and profile.ttft_statistic == "p95" else None
        )
        if observed_p95 is not None:
            detail = (
                f"Matched run p95 TTFT for successful requests: {observed_p95.value:g} s; "
                f"required <= {profile.max_acceptable_ttft_seconds:g} s."
            )
        origin = origins.get(name)
        planning_status = failure.status if failure else "met"
        estimated = (origin is not None and origin.origin == "formula") or name == "quality_floor"
        checks.append(
            evidence(
                name=name,
                status="unknown" if estimated else planning_status,
                planning_status=None if observed_p95 is not None else planning_status,
                origin=origin,
                detail=detail,
            )
        )
    task_record = c.artifact_task_evidence
    task = task_record.task_evaluation if task_record else None
    task_origin = c.quality.origin if c.quality else None
    task_detail = (
        "Only model-level reference/proxy quality is available; "
        "exact artifact/endpoint task quality and evaluation identity "
        "are not established for this workload."
    )
    if task_record is not None and task is not None:
        task_origin = ValueOrigin(origin="measured", source_ids=(task_record.source_id,))
        task_detail = (
            f"Matched {task.evaluation_id} {task.evaluation_version} ({task.harness}): "
            f"{task.success_count}/{task.attempt_count} successes, "
            f"{task.error_count} errors. Task success for this workload remains unknown."
        )
    run_record = c.performance.loaded_service if c.performance else None
    run = run_record.loaded_service if run_record else None
    loaded_origin = None
    loaded_detail = (
        "Matched offered-load latency percentiles, successful throughput and errors "
        "are not established. Individual measured/formula metrics are not a loaded SLA."
    )
    if run_record is not None and run is not None:
        loaded_origin = ValueOrigin(origin="measured", source_ids=(run_record.source_id,))
        p95 = f"{run.p95_ttft_s:g} s" if run.p95_ttft_s is not None else "unavailable"
        loaded_detail = (
            f"Run {run.run_id} achieved {run_record.value:g} successful output tok/s. "
            f"p95 TTFT for successful requests: {p95}. "
            f"{run.attempt_count} attempts and {run.completion_count} successful completions. "
            f"Error count {run.error_count}. Overall service requirements remain unknown."
        )
    checks.extend(
        (
            evidence(
                name="task_quality",
                status="unknown",
                origin=task_origin,
                detail=task_detail,
            ),
            evidence(
                name="loaded_service",
                status="unknown",
                origin=loaded_origin,
                detail=loaded_detail,
            ),
        )
    )
    if c.kind != CandidateKind.API:
        joint = c.sizing.joint_memory if c.sizing else None
        detail = (
            "Joint active/retained-state placement is not established. Memory-only "
            "request slots are analytical estimates, not supported developer counts."
        )
        if joint:
            detail = (
                f"{joint.required_gb:.2f} / {joint.available_gb:.2f} GB modeled in one shared "
                f"pool for {joint.active_requests} active requests and {joint.parked_sessions} "
                "parked sessions. Physical residency is unverified."
            )
        elif inp.scenario.sizing.joint_memory is not None:
            detail = (
                "Joint memory estimate requires an eligible single-device shared pool and "
                "a declared active/retained overlap."
            )
        checks.append(
            evidence(
                name="joint_memory",
                status="unknown",
                planning_status=("met" if joint.fits else "unmet") if joint else None,
                origin=joint.origin if joint else None,
                detail=detail,
            )
        )
    return tuple(checks)


def apply_hard_filters(
    inp: FilterInput, params: EngineParameters, *, include_evidence: bool = True
) -> FilteredCandidates:
    # Reuse identical immutable disclosures within this call only; no global cache.
    evidence = cache(RequirementEvidence)
    feasible: list[CandidateEvaluation] = []
    rejected: list[CandidateEvaluation] = []
    for candidate in inp.candidates:
        failures = _failures(candidate, inp)
        checked = candidate.model_copy(
            update={
                "failures": failures,
                "requirements": _requirements(candidate, inp, failures, evidence)
                if include_evidence
                else (),
                "notes": candidate.notes
                + (("no quality score available",) if candidate.quality is None else ()),
                "eu_compliant": candidate.eu_compliant
                and not any(f.name in ("eu_license", "eu_sovereignty") for f in failures),
            }
        )
        (rejected if failures else feasible).append(checked)
    return FilteredCandidates(
        feasible=tuple(feasible),
        rejected=tuple(sorted(rejected, key=lambda c: (len(c.failures), c.candidate_id))),
    )
