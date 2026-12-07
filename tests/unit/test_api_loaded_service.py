"""Versioned API evidence uses the same operating-point semantics as local runs."""

import pytest
from pydantic import ValidationError

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.catalog.memory_repository import InMemoryCatalogRepository
from ai_tco_dss.domain import BenchmarkRecord, RecommendRequest, Scenario
from ai_tco_dss.services import recommend

MODEL = "claude-sonnet-5-5"
ENDPOINT = {
    "model_id": MODEL,
    "provider": "synthetic-provider",
    "endpoint_id": "synthetic-messages",
    "revision": "pinned-revision-1",
    "region": "global",
    "route": "global",
    "service_tier": "standard",
    "gateway_type": "litellm-python",
}
ARRIVAL = {"burst_requests": 5, "burst_window_seconds": 0.01}
CONDITIONS = {
    "runtime": "synthetic-streaming-client",
    "runtime_version": "1",
    "protocol": "synthetic-streaming-test",
    "cache_state": "cold",
    "output_tokens": 500,
    "occupied_context_tokens": 128_000,
}


def _scenario(*, endpoint=ENDPOINT, strict_eu=False, workload=None):
    data = default_scenario().model_dump(mode="json")
    data["financials"]["strict_eu_sovereignty"] = strict_eu
    data["workload"].update(
        {
            "occupied_prompt_tokens": 127_500,
            "arrival": ARRIVAL,
            "ttft_statistic": "p95",
            "prompt_cache_hit_rate": 0,
            **(workload or {}),
        }
    )
    if endpoint is not None:
        data["decision"]["api_benchmark_conditions"] = {**CONDITIONS, "api_endpoint": endpoint}
    return Scenario.model_validate(data)


def _record(*, endpoint=ENDPOINT, conditions=None, p95=12, **updates):
    return BenchmarkRecord.model_validate(
        {
            "metric": "successful_output_tps",
            "value": 100,
            "model_id": MODEL,
            "configured_context_tokens": 128_000,
            "prompt_tokens": 127_500,
            "conditions": {
                **CONDITIONS,
                "api_endpoint": endpoint,
                "concurrency": 5,
                "prompt_cache_hit_rate": 0,
                "arrival": ARRIVAL,
                **(conditions or {}),
            },
            "loaded_service": {
                "run_id": "synthetic-api-run",
                "duration_seconds": 20,
                "successful_output_tokens": 2_000,
                "attempt_count": 5,
                "completion_count": 4,
                "error_count": 1,
                "median_decode_tps": 25,
                "p95_ttft_s": p95,
            },
            "source_id": "SYNTHETIC-API",
            "tier": "community",
            "accessed": "2026-11-26",
            **updates,
        }
    )


def _result(scenario, *records):
    initial = get_default_repository().catalog()
    repo = InMemoryCatalogRepository(
        initial.model_copy(update={"benchmarks": (*initial.benchmarks, *records)}),
        scenario.workload,
    )
    result = recommend(RecommendRequest(scenario=scenario), repo=repo)
    assert not result.evidence_backed_ranked
    candidate = next(
        item
        for item in (*[row.evaluation for row in result.ranked], *result.rejected)
        if item.candidate_id == f"api:{MODEL}"
    )
    return candidate, {check.name: check for check in candidate.requirements}


@pytest.mark.parametrize(("p95", "status"), [(12, "met"), (18, "unmet"), (None, "unknown")])
def test_api_loaded_run_is_scoped_to_its_latency_and_outcomes(p95, status):
    exact = _record(p95=p95)
    candidate, checks = _result(_scenario(), exact)
    assert candidate.performance.loaded_service == exact
    assert checks["max_ttft"].status == status
    assert (checks["max_ttft"].origin is not None) == (p95 is not None)
    assert "100 successful output tok/s" in checks["loaded_service"].detail
    assert "Error count 1" in checks["loaded_service"].detail
    assert checks["loaded_service"].status == "unknown"
    assert checks["min_tps"].status == "unknown"


@pytest.mark.parametrize(
    "endpoint_change",
    [
        {"revision": "other"},
        {"provider": "other"},
        {"endpoint_id": "other"},
        {"region": "other"},
        {"service_tier": "other"},
        {"gateway_type": "bifrost-compiled"},
    ],
)
def test_api_loaded_run_requires_exact_endpoint_identity(endpoint_change):
    wrong = _record(endpoint={**ENDPOINT, **endpoint_change})
    candidate, checks = _result(_scenario(), wrong)
    assert candidate.performance.loaded_service is None
    assert checks["max_ttft"].status == "unknown"


@pytest.mark.parametrize(
    "change",
    [
        {"concurrency": 4},
        {"cache_state": "warm"},
        {"runtime_version": None},
        {"output_tokens": 501},
        {"arrival": {"burst_requests": 5, "burst_window_seconds": 1}},
    ],
)
def test_api_loaded_run_requires_exact_client_protocol_and_load(change):
    candidate, _ = _result(_scenario(), _record(conditions=change))
    assert candidate.performance.loaded_service is None


def test_api_global_and_eu_pinned_routes_do_not_share_evidence():
    global_run = _record()
    eu = {**ENDPOINT, "region": "eu", "route": "eu-pinned"}
    eu_run = _record(endpoint=eu)
    candidate, _ = _result(_scenario(strict_eu=True), global_run, eu_run)
    assert candidate.performance.loaded_service is None
    candidate, checks = _result(_scenario(strict_eu=True, endpoint=eu), global_run, eu_run)
    assert candidate.archetype == "Baseline C"
    assert candidate.performance.loaded_service == eu_run
    assert checks["max_ttft"].status == "met"


def test_unselected_api_run_stays_unknown():
    candidate, checks = _result(_scenario(endpoint=None), _record())
    assert candidate.performance.loaded_service is None
    assert checks["max_ttft"].status == "unknown"


def test_api_run_cannot_claim_local_hardware_or_another_model():
    with pytest.raises(ValidationError, match="local hardware"):
        _record(hardware_id="dgx-spark-128gb")
    with pytest.raises(ValidationError, match="model_id"):
        _record(endpoint={**ENDPOINT, "model_id": "other"})
