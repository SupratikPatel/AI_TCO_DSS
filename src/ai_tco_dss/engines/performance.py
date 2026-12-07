"""Performance_Engine: decode, prefill, TTFT, effective TPS and 1M-token prefill time
(Req 20.1 to 20.7, 21.1 to 21.9; design.md § "Performance_Engine").

Measured Benchmark_Records win over formula values (Req 9.4, Project Rule 4) unless
`use_measured` is False (calibration path, Req 42.1).
Pure: the result depends only on the input contract and `EngineParameters`.
"""

import math
from itertools import pairwise
from typing import Literal

from ai_tco_dss.domain import (
    ApiPerformanceInput,
    BenchmarkMetric,
    BenchmarkQuery,
    BenchmarkRecord,
    EngineParameters,
    FormulaTrace,
    Metric,
    PerformanceInput,
    PerformanceResult,
    PrecisionFormat,
    Sourced,
    ValueOrigin,
    WorkloadResult,
)
from ai_tco_dss.domain.errors import EngineInputError
from ai_tco_dss.engines.resolver import (
    deployment_conditions,
    evidence_gaps,
    select_benchmark,
    uses_offload,
)
from ai_tco_dss.engines.sizing import precision_bits

PREFILL_1M_TOKENS = 1_000_000
BETA_UNOPTIMIZED = 0.035
TPS = "tok/s"
SPECULATIVE_MODES = "none, apple-mtp-dflash, built-in-mtp or external-draft"


def delta_ctx(context: float, breakpoints: tuple[tuple[int, float], ...]) -> float:
    """Context degradation factor: linear in log2(context) between the breakpoints,
    the first factor below the first breakpoint, the last factor above the last (Req 20.6)."""
    if context <= breakpoints[0][0]:
        return breakpoints[0][1]
    for (c0, d0), (c1, d1) in pairwise(breakpoints):
        if context == c1:
            return d1
        if context < c1:
            t = (math.log2(context) - math.log2(c0)) / (math.log2(c1) - math.log2(c0))
            return d0 + t * (d1 - d0)
    return breakpoints[-1][1]


def _origin(origin: Literal["measured", "formula"], *source_ids: str) -> ValueOrigin:
    return ValueOrigin(origin=origin, source_ids=tuple(dict.fromkeys(source_ids)))


def _measured(record: BenchmarkRecord, name: str, unit: str) -> tuple[Metric, FormulaTrace]:
    if record.value <= 0:
        raise EngineInputError(name, f"> 0 {unit} (measured value)", record.source_id)
    metric = Metric(value=record.value, unit=unit, origin=_origin("measured", record.source_id))
    trace = FormulaTrace(
        name=name,
        symbolic=f"{name} = Benchmark_Record value",
        substituted=f"{record.source_id} at {record.prompt_tokens} prompt tokens = {record.value}",
        result=record.value,
        unit=unit,
    )
    return metric, trace


def _formula_decode(inp: PerformanceInput, params: EngineParameters) -> tuple[Metric, FormulaTrace]:
    """BW / (P_active * bits/8 * 1.05) * eta * gamma * delta_ctx * alpha (Req 20.1 to 20.7)."""
    hardware, model, options = inp.hardware, inp.model, inp.options
    bandwidth = hardware.memory_bandwidth_gbs
    if bandwidth.value <= 0:
        raise EngineInputError("memory_bandwidth_gbs", "> 0 GB/s", hardware.id)
    p_active = model.active_parameters_billions
    if p_active is None or p_active.value <= 0:
        raise EngineInputError("active_parameters_billions", "> 0 billion parameters", model.id)
    try:
        bits = precision_bits(PrecisionFormat(inp.precision))
    except ValueError:
        bits = 0
    if bits <= 0:
        raise EngineInputError("bits", "> 0 (a supported precision)", model.id)
    gamma = dict(params.gamma_spec).get(options.speculative_mode)
    if gamma is None:
        raise EngineInputError("speculative_mode", SPECULATIVE_MODES, model.id)
    eta = params.eta_dense if model.architecture == "dense" else params.eta_moe
    delta = delta_ctx(options.target_context_length, params.delta_ctx_breakpoints)
    alpha = inp.sizing.alpha_scaling
    factor = params.weight_overhead_factor
    m_active = p_active.value * bits / 8 * factor
    value = bandwidth.value / m_active * eta * gamma * delta * alpha
    metric = Metric(
        value=value,
        unit=TPS,
        origin=_origin("formula", bandwidth.source_id, p_active.source_id),
    )
    trace = FormulaTrace(
        name="decode_tps",
        symbolic=(
            "TPS_decode = BW / (P_active * bits / 8 * 1.05) * eta_engine * gamma_spec"
            " * delta_ctx * alpha_scaling"
        ),
        substituted=(
            f"{bandwidth.value} / ({p_active.value} * {bits} / 8 * {factor}) * {eta} * {gamma}"
            f" * {delta:.4f} * {alpha}"
        ),
        result=value,
        unit=TPS,
    )
    return metric, trace


def _catalog_value(
    name: str,
    item: Sourced[float],
    unit: str,
    origin: Literal["measured", "formula"] = "formula",
) -> tuple[Metric, FormulaTrace]:
    metric = Metric(value=item.value, unit=unit, origin=_origin(origin, item.source_id))
    trace = FormulaTrace(
        name=name,
        symbolic=f"{name} = catalog value",
        substituted=f"{item.value}",
        result=item.value,
        unit=unit,
    )
    return metric, trace


def _effective(
    decode: Metric, ttft: Metric, workload: WorkloadResult
) -> tuple[Metric, FormulaTrace]:
    """T_out * mu / (TTFT + T_out * mu / TPS_decode); 0 if T_out * mu = 0 (Req 21.4, 21.8)."""
    out = workload.out_think / workload.tau  # T_out * mu_thinking, without tau (Req 21.4)
    value = 0.0 if out == 0 else min(decode.value, out / (ttft.value + out / decode.value))
    metric = Metric(
        value=value,
        unit=TPS,
        origin=_origin("formula", *decode.origin.source_ids, *ttft.origin.source_ids),
    )
    trace = FormulaTrace(
        name="effective_tps",
        symbolic="TPS_eff = T_out * mu / (TTFT + T_out * mu / TPS_decode)",
        substituted=f"{out} / ({ttft.value:.4f} + {out} / {decode.value:.4f})",
        result=value,
        unit=TPS,
    )
    return metric, trace


def match_loaded_service(inp: PerformanceInput) -> BenchmarkRecord | None:
    """Resolve measured successful output at the declared local operating point."""
    options, profile = inp.options, inp.profile
    declared = options.benchmark_conditions
    if (
        not inp.use_measured
        or inp.sizing.requested_nodes != 1
        or declared is None
        or declared.api_endpoint is not None
        or declared.output_tokens is None
        or profile.occupied_prompt_tokens is None
        or not profile.arrival.is_declared
    ):
        return None
    conditions = deployment_conditions(
        inp.hardware,
        inp.sizing.requested_nodes,
        options,
        profile.peak_concurrent_requests,
        profile.prompt_cache_hit_rate,
        declared.output_tokens,
    )
    assert conditions is not None
    policy = options.joint_memory
    occupied = conditions.occupied_context_tokens
    if occupied is None or (policy and occupied > policy.active_context_tokens):
        return None
    return select_benchmark(
        BenchmarkQuery(
            conditions=conditions.model_copy(update={"arrival": profile.arrival}),
            records=inp.benchmarks,
            metric=BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS,
            model_id=inp.model.id,
            hardware_id=inp.hardware.id,
            precision=inp.precision,
            target_context=profile.occupied_prompt_tokens,
            configured_context_tokens=options.target_context_length,
            tolerance=0,
        )
    )


def compute_performance(inp: PerformanceInput, params: EngineParameters) -> PerformanceResult:
    """Speed and latency of one open-weights deployment."""
    hardware, model, options = inp.hardware, inp.model, inp.options
    r_cache = inp.profile.prompt_cache_hit_rate
    if not 0.0 <= r_cache <= 1.0:
        raise EngineInputError("r_cache", f"[0.0, 1.0], got {r_cache}", model.id)
    context = options.target_context_length
    prompt_anchor = inp.profile.occupied_prompt_tokens or options.performance_prompt_tokens
    warnings: list[str] = []
    traces: list[FormulaTrace] = []

    def lookup(metric: BenchmarkMetric, target: int | None) -> BenchmarkRecord | None:
        if not inp.use_measured or target is None:
            return None
        query = BenchmarkQuery(
            conditions=deployment_conditions(
                hardware,
                inp.sizing.requested_nodes,
                options,
                inp.profile.peak_concurrent_requests,
                inp.profile.prompt_cache_hit_rate,
                round(inp.workload.out_think),
            ),
            records=inp.benchmarks,
            metric=metric,
            model_id=model.id,
            hardware_id=hardware.id,
            precision=inp.precision,
            target_context=target,
            tolerance=params.context_match_tolerance,
        )
        return select_benchmark(query)

    # Decode (20.1 to 20.7): formula inputs are checked even when a record matches.
    decode: Metric | None = None
    offload = uses_offload(hardware)
    if not offload:
        decode, trace = _formula_decode(inp, params)
    record = lookup(BenchmarkMetric.DECODE_TPS, prompt_anchor)
    if record is not None:
        decode, trace = _measured(record, "decode_tps", TPS)
    if decode is not None:
        traces.append(trace)
    elif offload:
        warnings.append(
            "Offload performance unavailable: no comparable measurement; the "
            "VRAM bandwidth formula does not model RAM/SSD execution and transfers."
        )
    for observation in inp.benchmarks.records:
        if observation.metric in (
            BenchmarkMetric.DECODE_TPS,
            BenchmarkMetric.PREFILL_TPS,
            BenchmarkMetric.TTFT_S,
        ):
            gaps = evidence_gaps(observation)
            if gaps:
                warnings.append(
                    f"{observation.source_id} {observation.metric.value} excluded: "
                    + "; ".join(gaps)
                )

    # Prefill (21.1, 21.7)
    prefill: Metric | None = None
    record = lookup(BenchmarkMetric.PREFILL_TPS, prompt_anchor)
    base = hardware.base_prefill_tps_at_32k
    if record is not None:
        prefill, trace = _measured(record, "prefill_tps", TPS)
    elif base is not None and not offload:
        if base.value <= 0:
            raise EngineInputError("base_prefill_tps_at_32k", "> 0 tok/s", hardware.id)
        prefill, trace = _catalog_value("prefill_tps", base, TPS)
    else:
        warnings.append(
            f"{hardware.id} with {model.id} lacks prefill data (no prefill Benchmark_Record, "
            "no base_prefill_tps_at_32k): TTFT, effective TPS and the 1M-token prefill time "
            "are not available"
        )
    if prefill is not None:
        traces.append(trace)

    # TTFT (21.2, 21.3, 21.9): a measured TTFT record wins (9.4).
    ttft: Metric | None = None
    # Latency concerns the effective workload prompt, not the decode context/capacity.
    # No contract currently describes an observed eviction/rebuild event, so a plain
    # TTFT observation cannot replace the formula's explicit rebuild term.
    occupied_prompt = inp.profile.occupied_prompt_tokens or inp.workload.t_in_hat
    record = (
        None
        if inp.sizing.context_eviction_risk
        else lookup(BenchmarkMetric.TTFT_S, round(occupied_prompt))
    )
    if record is not None:
        ttft, trace = _measured(record, "ttft_s", "s")
        traces.append(trace)
    elif prefill is not None:
        beta = (
            1.0
            if prefill.origin.origin == "measured" or options.enable_optimized_backend
            else BETA_UNOPTIMIZED
        )
        rate = prefill.value * beta
        value = occupied_prompt * (1 - r_cache) / rate
        prompt_name = "occupied_prompt" if inp.profile.occupied_prompt_tokens else "T_in_hat"
        symbolic = f"TTFT = {prompt_name} * (1 - r_cache) / (prefill_TPS * beta_backend)"
        substituted = f"{occupied_prompt} * (1 - {r_cache}) / ({prefill.value} * {beta})"
        if inp.sizing.context_eviction_risk:
            value += context / rate
            symbolic += " + target_context / (prefill_TPS * beta_backend)"
            substituted += f" + {context} / ({prefill.value} * {beta})"
        ttft = Metric(value=value, unit="s", origin=_origin("formula", *prefill.origin.source_ids))
        traces.append(
            FormulaTrace(
                name="ttft_s", symbolic=symbolic, substituted=substituted, result=value, unit="s"
            )
        )

    # Effective TPS (21.4, 21.8)
    effective: Metric | None = None
    if ttft is not None and decode is not None:
        effective, trace = _effective(decode, ttft, inp.workload)
        traces.append(trace)

    # 1M-token prefill time (21.5)
    prefill_1m: Metric | None = None
    if prefill is not None:
        record = lookup(BenchmarkMetric.PREFILL_TPS, PREFILL_1M_TOKENS)
        catalog_1m = hardware.prefill_tps_at_1m
        if record is not None:
            rate_1m, origin = record.value, _origin("measured", record.source_id)
        elif catalog_1m is not None:
            rate_1m, origin = catalog_1m.value, _origin("formula", catalog_1m.source_id)
        else:
            rate_1m, origin = prefill.value, _origin("formula", *prefill.origin.source_ids)
            warnings.append(
                f"{hardware.id}: the 1,000,000-token prefill time uses the prefill rate at "
                f"{context} tokens; long-context prefill speed is likely overestimated"
            )
        if rate_1m <= 0:
            raise EngineInputError("prefill_tps_1m", "> 0 tok/s", hardware.id)
        minutes = PREFILL_1M_TOKENS / rate_1m / 60
        prefill_1m = Metric(value=minutes, unit="min", origin=origin)
        traces.append(
            FormulaTrace(
                name="prefill_1m_minutes",
                symbolic="t_1M = 1,000,000 / prefill_TPS_1M / 60",
                substituted=f"1000000 / {rate_1m} / 60",
                result=minutes,
                unit="min",
            )
        )

    return PerformanceResult(
        decode_tps=decode,
        prefill_tps=prefill,
        ttft_s=ttft,
        effective_tps=effective,
        prefill_1m_minutes=prefill_1m,
        warnings=tuple(warnings),
        traces=tuple(traces),
        loaded_service=match_loaded_service(inp),
    )


def _api_loaded_service(inp: ApiPerformanceInput) -> BenchmarkRecord | None:
    conditions, profile = inp.conditions, inp.profile
    endpoint = conditions.api_endpoint if conditions else None
    if (
        conditions is None
        or endpoint is None
        or endpoint.model_id != inp.model.id
        or endpoint.route != ("eu-pinned" if inp.eu_pinned else "global")
        or endpoint.gateway_type != profile.gateway_type
        or profile.occupied_prompt_tokens is None
        or not profile.arrival.is_declared
    ):
        return None
    return select_benchmark(
        BenchmarkQuery(
            conditions=conditions.model_copy(
                update={
                    "arrival": profile.arrival,
                    "concurrency": profile.peak_concurrent_requests,
                    "prompt_cache_hit_rate": profile.prompt_cache_hit_rate,
                }
            ),
            records=inp.benchmarks,
            metric=BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS,
            model_id=inp.model.id,
            hardware_id=None,
            precision=None,
            target_context=profile.occupied_prompt_tokens,
            configured_context_tokens=inp.configured_context_tokens,
            tolerance=0,
        )
    )


def compute_api_performance(
    inp: ApiPerformanceInput, params: EngineParameters
) -> PerformanceResult:
    """Catalog reference speed and an optional matched API operating point."""
    model = inp.model
    traces: list[FormulaTrace] = []
    decode: Metric | None = None
    ttft: Metric | None = None
    effective: Metric | None = None
    if model.api_decode_tps is not None:
        decode, trace = _catalog_value("decode_tps", model.api_decode_tps, TPS, "measured")
        traces.append(trace)
    if model.api_ttft_s is not None:
        ttft, trace = _catalog_value("ttft_s", model.api_ttft_s, "s", "measured")
        traces.append(trace)
    if decode is not None and ttft is not None:
        effective, trace = _effective(decode, ttft, inp.workload)
        traces.append(trace)
    return PerformanceResult(
        decode_tps=decode,
        prefill_tps=None,
        ttft_s=ttft,
        effective_tps=effective,
        warnings=(),
        traces=tuple(traces),
        loaded_service=_api_loaded_service(inp),
    )
