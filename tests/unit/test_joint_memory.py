"""Spark regressions for joint memory and matched serving evidence."""

import pytest
from pydantic import ValidationError

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.catalog.memory_repository import InMemoryCatalogRepository
from ai_tco_dss.domain import BenchmarkRecord, RecommendRequest, Scenario, SizeRequest
from ai_tco_dss.services.scenario_service import recommend, size

SPARK = "dgx-spark-128gb"
FLASH = "qwen-3-8-flash-next"
SAVED_CANDIDATE = f"onprem:{SPARK}:1x:{FLASH}:INT2"


def _scenario(
    *,
    peak=5,
    overlap=5,
    active_tokens=128_000,
    retained_tokens=128_000,
    workspace="external",
    headroom=0,
    occupied_prompt=None,
):
    saved = default_scenario().model_dump(mode="json")
    saved["decision"]["preset"] = "cheapest"
    saved["workload"].update(
        peak_concurrent_requests=peak,
        retained_active_overlap=overlap,
        occupied_prompt_tokens=occupied_prompt,
    )
    saved["sizing"]["joint_memory"] = {
        "active_context_tokens": active_tokens,
        "retained_context_tokens": retained_tokens,
        "workspace_placement": workspace,
        "additional_headroom_gb": headroom,
    }
    return Scenario.model_validate(saved)


def _spark(scenario, *, nodes=1):
    request = SizeRequest(
        scenario=scenario, hardware_id=SPARK, model_id=FLASH, precision="INT2", nodes=nodes
    )
    return size(request).sizing


def test_four_occupied_128k_requests_share_one_pool_with_four_parked_sessions():
    result = _spark(_scenario(peak=4, overlap=4, workspace="shared-pool", headroom=1.5))
    memory = result.joint_memory
    assert memory is not None
    assert memory.active_requests == 4
    assert memory.parked_sessions == 4
    assert memory.active_kv_gb == pytest.approx(4 * 3.145728)
    assert memory.parked_kv_gb == pytest.approx(4 * 3.145728)
    assert memory.workspace_gb == pytest.approx(8 * 4)
    assert memory.runtime_overhead_gb == 2
    assert memory.system_reserve_gb == pytest.approx(12.8)
    assert memory.additional_headroom_gb == 1.5
    assert memory.available_gb == pytest.approx(115.2)
    assert memory.required_gb == pytest.approx(79.6 + 8 * 3.145728 + 32 + 2 + 1.5)
    assert memory.weights_fit and not memory.fits
    assert result.usable_system_ram_gb is None


def test_saved_spark_overlap_changes_planning_admission_under_same_workspace_policy():
    fit = recommend(RecommendRequest(scenario=_scenario()))
    candidate = next(
        r.evaluation for r in fit.ranked if r.evaluation.candidate_id == SAVED_CANDIDATE
    )
    memory = candidate.sizing.joint_memory
    assert memory.required_gb == pytest.approx(106.765824)
    evidence = next(e for e in candidate.requirements if e.name == "joint_memory")
    assert evidence.status == "unknown" and evidence.planning_status == "met"
    assert evidence.origin is not None and evidence.origin.origin == "formula"
    assert "NVIDIA-DGX-SPARK" in evidence.origin.source_ids
    assert candidate.tco.capacity_formula_streams == 5
    assert candidate.utilization == pytest.approx(0.654467675)
    assert not fit.evidence_backed_ranked

    overflow = recommend(RecommendRequest(scenario=_scenario(overlap=0)))
    candidate = next(c for c in overflow.rejected if c.candidate_id == SAVED_CANDIDATE)
    assert candidate.sizing.joint_memory.required_gb == pytest.approx(122.494464)
    assert any(f.name == "joint_memory" and f.status == "unmet" for f in candidate.failures)
    evidence = next(e for e in candidate.requirements if e.name == "joint_memory")
    assert evidence.status == "unknown" and evidence.planning_status == "unmet"


def test_occupied_tokens_and_external_retained_state_need_no_full_context_kv_reserve():
    memory = _spark(_scenario(active_tokens=48_000, retained_tokens=0)).joint_memory
    assert memory.active_kv_gb == pytest.approx(5 * 3.145728 * 48_000 / 128_000)
    assert memory.parked_sessions == 3 and memory.parked_kv_gb == 0
    assert memory.workspace_gb == 0 and memory.fits


def test_missing_overlap_and_sharded_spark_leave_joint_placement_unknown():
    assert _spark(default_scenario()).joint_memory is None
    assert _spark(_scenario(overlap=None)).joint_memory is None
    assert _spark(_scenario(), nodes=2).joint_memory is None


def test_all_retained_sessions_active_reserves_no_parked_state():
    memory = _spark(_scenario(peak=8, overlap=8, workspace="shared-pool")).joint_memory
    assert memory.parked_sessions == 0 and memory.parked_kv_gb == 0
    assert memory.active_kv_gb == pytest.approx(8 * 3.145728)
    assert memory.workspace_gb == 32


def test_missing_overlap_keeps_saved_candidate_in_provisional_list():
    result = recommend(RecommendRequest(scenario=_scenario(overlap=None)))
    candidate = next(
        r.evaluation for r in result.ranked if r.evaluation.candidate_id == SAVED_CANDIDATE
    )
    evidence = next(e for e in candidate.requirements if e.name == "joint_memory")
    assert evidence.status == "unknown" and evidence.planning_status is None


@pytest.mark.parametrize(
    ("settings", "message"),
    [
        ({"active_tokens": 128_001}, "target_context_length"),
        ({"retained_tokens": 128_001}, "target_context_length"),
        ({"active_tokens": 48_000, "occupied_prompt": 48_001}, "occupied_prompt_tokens"),
    ],
)
def test_declared_memory_context_bounds(settings, message):
    with pytest.raises(ValidationError, match=message):
        _scenario(**settings)


QWEN_27B = "qwen-3-8-27b"
LOADED_CANDIDATE = f"onprem:{SPARK}:1x:{QWEN_27B}:INT4"
ARRIVAL = {"burst_requests": 5, "burst_window_seconds": 0.01}
EXECUTION = {
    "runtime": "synthetic-server",
    "runtime_version": "build-1",
    "model_revision": "source-model-1",
    "artifact_id": "synthetic-qwen27b-gguf",
    "artifact_revision": "artifact-1",
    "quantization_pack": "synthetic-q4",
    "pack_revision": "pack-1",
    "quantization": "Q4_K_M",
    "occupied_context_tokens": 128_000,
    "output_tokens": 500,
    "protocol": "synthetic streaming burst v1",
    "cache_state": "cold",
}


def _loaded_scenario():
    saved = _scenario(occupied_prompt=127_500).model_dump(mode="json")
    saved["decision"]["preset"] = "best-fit"
    saved["workload"].update(
        arrival=ARRIVAL, ttft_statistic="p95", prompt_cache_hit_rate=0, min_acceptable_tps=None
    )
    saved["sizing"]["benchmark_conditions"] = EXECUTION
    return Scenario.model_validate(saved)


def _loaded_record(conditions=None, run=None, **updates):
    return BenchmarkRecord.model_validate(
        {
            "metric": "successful_output_tps",
            "value": 100,
            "model_id": QWEN_27B,
            "hardware_id": SPARK,
            "precision": "INT4",
            "context_tokens": 128_000,
            "configured_context_tokens": 128_000,
            "prompt_tokens": 127_500,
            "conditions": {
                **EXECUTION,
                "nodes": 1,
                "accelerator_memory_gb": 128,
                "system_ram_gb": 0,
                "kv_precision": "FP16",
                "speculative_mode": "none",
                "prompt_cache_hit_rate": 0,
                "concurrency": 5,
                "residency": "resident",
                "arrival": ARRIVAL,
                **(conditions or {}),
            },
            "loaded_service": {
                "run_id": "synthetic-run-1",
                "duration_seconds": 20,
                "successful_output_tokens": 2_000,
                "attempt_count": 5,
                "completion_count": 4,
                "error_count": 1,
                "median_decode_tps": 32,
                "p95_ttft_s": 12,
                **(run or {}),
            },
            "source_id": "NVIDIA-DGX-SPARK",
            "tier": "community",
            "accessed": "2026-11-26",
            **updates,
        }
    )


def _loaded_repository(*records):
    catalog = get_default_repository().catalog()
    return InMemoryCatalogRepository(
        catalog.model_copy(update={"benchmarks": (*catalog.benchmarks, *records)}),
        _loaded_scenario().workload,
    )


def _loaded_size(*records, scenario=None):
    return size(
        SizeRequest(
            scenario=scenario or _loaded_scenario(),
            hardware_id=SPARK,
            model_id=QWEN_27B,
            precision="INT4",
            nodes=1,
        ),
        repo=_loaded_repository(*records),
    ).performance


def _loaded_candidate(*records, scenario=None):
    result = recommend(
        RecommendRequest(scenario=scenario or _loaded_scenario()), repo=_loaded_repository(*records)
    )
    all_candidates = (*[r.evaluation for r in result.ranked], *result.rejected)
    assert not result.evidence_backed_ranked
    return next(c for c in all_candidates if c.candidate_id == LOADED_CANDIDATE)


@pytest.mark.parametrize(
    ("conditions", "updates"),
    [
        ({"concurrency": 4}, {}),
        ({"concurrency": 10}, {}),
        ({"pack_revision": "pack-2"}, {}),
        ({"runtime_version": None}, {}),
        ({"runtime_version": "build-2"}, {}),
        ({"cache_state": "warm"}, {}),
        ({"prompt_cache_hit_rate": 0.5}, {}),
        ({"arrival": {"burst_requests": 5, "burst_window_seconds": 1}}, {}),
        ({"output_tokens": 501}, {}),
        ({"occupied_context_tokens": 127_999}, {}),
        ({}, {"configured_context_tokens": 262_144}),
        ({}, {"prompt_tokens": 127_499}),
        ({}, {"uncertainty_reasons": ["no trace window"]}),
    ],
)
def test_loaded_run_requires_exact_declared_operating_point(conditions, updates):
    mismatch = _loaded_record(conditions, tier="official", **updates)
    exact = _loaded_record()
    assert _loaded_size(mismatch).loaded_service is None
    evidence = _loaded_size(mismatch, exact).loaded_service
    assert evidence == exact
    assert evidence.value == 100
    assert evidence.loaded_service.median_decode_tps == 32
    assert evidence.loaded_service.p95_ttft_s == 12
    assert evidence.loaded_service.error_count == 1


def test_loaded_run_prefers_higher_tier_at_the_same_operating_point():
    preferred = _loaded_record(run={"run_id": "synthetic-preferred"}, tier="official")
    assert _loaded_size(_loaded_record(), preferred).loaded_service == preferred


def test_loaded_run_requires_an_explicit_prompt_and_arrival():
    saved = _loaded_scenario().model_dump(mode="json")
    for changes in ({"occupied_prompt_tokens": None}, {"arrival": {}}):
        scenario = Scenario.model_validate({**saved, "workload": {**saved["workload"], **changes}})
        assert _loaded_size(_loaded_record(), scenario=scenario).loaded_service is None


def test_measured_scalar_ttft_cannot_satisfy_p95():
    data = _loaded_record().model_dump()
    scalar = BenchmarkRecord.model_validate(
        {**data, "metric": "ttft_s", "value": 1, "loaded_service": None}
    )
    candidate = _loaded_candidate(scalar)
    assert candidate.performance.ttft_s.origin.origin == "measured"
    assert candidate.performance.loaded_service is None
    ttft = next(item for item in candidate.requirements if item.name == "max_ttft")
    assert ttft.status == "unknown"
    assert ttft.origin is None


def test_p95_is_specific_to_the_declared_percentile():
    scenario = _loaded_scenario()
    scenario = scenario.model_copy(
        update={"workload": scenario.workload.model_copy(update={"ttft_statistic": "p50"})}
    )
    candidate = _loaded_candidate(_loaded_record(), scenario=scenario)
    assert candidate.performance.loaded_service is not None
    assert next(item for item in candidate.requirements if item.name == "max_ttft").status == (
        "unknown"
    )


@pytest.mark.parametrize(
    ("record", "expected"),
    [
        (None, "unknown"),
        ({"p95_ttft_s": None}, "unknown"),
        ({"p95_ttft_s": 12}, "met"),
        ({"p95_ttft_s": 18}, "unmet"),
    ],
)
def test_p95_verdict_uses_loaded_run_with_p95_and_retains_planning_capacity(record, expected):
    records = () if record is None else (_loaded_record(run=record),)
    candidate = _loaded_candidate(*records)
    checks = {item.name: item for item in candidate.requirements}
    ttft = checks["max_ttft"]
    assert ttft.status == expected
    assert (ttft.origin.origin if ttft.origin else None) == (
        None if expected == "unknown" else "measured"
    )
    if expected != "unknown":
        assert ttft.planning_status is None
    assert checks["loaded_service"].status == "unknown"
    if record is not None:
        detail = checks["loaded_service"].detail
        assert "100 successful output tok/s" in detail
        assert "5 attempts and 4 successful completions" in detail
        assert "Error count 1" in detail
    assert candidate.performance.ttft_s.origin.origin == "formula"
    assert candidate.tco.aggregate_tps.origin.origin == "formula"
    assert candidate.tco.capacity_formula_streams == 5
    assert candidate.sizing.joint_memory is not None


@pytest.mark.parametrize(
    ("conditions", "run", "message"),
    [
        ({"pack_revision": None}, {}, "pack_revision"),
        ({"arrival": {}}, {}, "arrival"),
        ({}, {"error_count": 0}, "attempt_count"),
        ({}, {"successful_output_tokens": 1}, "successful output"),
    ],
)
def test_loaded_record_rejects_incomplete_identity_or_inconsistent_counts(conditions, run, message):
    with pytest.raises(ValidationError, match=message):
        _loaded_record(conditions, run)


def test_all_error_run_reports_zero_successful_throughput_and_no_p95():
    failed = _loaded_record(
        run={
            "successful_output_tokens": 0,
            "completion_count": 0,
            "error_count": 5,
            "median_decode_tps": None,
            "p95_ttft_s": None,
        },
        value=0,
    )
    assert _loaded_size(failed).loaded_service == failed
