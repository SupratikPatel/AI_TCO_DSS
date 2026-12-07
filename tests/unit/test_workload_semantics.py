"""P3-1 through P3-4: explicit workload, migration and topology boundaries."""

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from tests.unit.test_performance import _inp, _rec

from ai_tco_dss.api.app import app, default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.domain import BenchmarkMetric, BenchmarkSet, Scenario, WorkloadProfile
from ai_tco_dss.engines.performance import compute_performance
from ai_tco_dss.settings import load_engine_parameters

client = TestClient(app)


def payload():
    return default_scenario().model_dump(mode="json")


def size_body(scenario):
    return dict(
        scenario=scenario,
        hardware_id="dgx-spark-128gb",
        model_id="qwen-3-8-27b",
        precision="INT4",
        nodes=1,
    )


def test_p3_1_seats_peak_retained_and_overlap_are_independent():
    p = WorkloadProfile(active_users=25, peak_concurrent_requests=5)
    assert p.retained_sessions_scope == "fleet-wide"
    assert p.retained_active_overlap is None
    assert p.model_copy(update={"active_users": 50}).peak_concurrent_requests == 5
    pilot = WorkloadProfile(
        active_users=4,
        peak_concurrent_requests=4,
        concurrent_agent_instances=8,
        retained_active_overlap=4,
    )
    assert pilot.retained_active_overlap == 4
    for overlap in (-1, 5):
        with pytest.raises(ValidationError):
            WorkloadProfile(peak_concurrent_requests=4, retained_active_overlap=overlap)
    with pytest.raises(ValidationError):
        WorkloadProfile(concurrent_agent_instances=2, retained_active_overlap=3)
    with pytest.raises(ValidationError):
        WorkloadProfile(retained_sessions_scope="per-employee")


def test_p3_2_distribution_arrival_and_context_round_trip():
    data = payload()
    data["workload"].update(
        occupied_prompt_tokens=120000,
        input_token_quantiles={"p50": 12000, "p90": 64000, "p99": 120000},
        output_token_quantiles={"p50": 1000, "p90": 4000, "p99": 8000},
        arrival={
            "requests_per_second": 0.5,
            "burst_requests": 4,
            "burst_window_seconds": 2,
            "trace_reference": "pilot-arrivals-v1",
        },
        ttft_statistic="p95",
    )
    scenario = Scenario.model_validate(data)
    assert Scenario.model_validate_json(scenario.model_dump_json()) == scenario
    assert scenario.workload.avg_input_tokens == 15000
    assert scenario.sizing.target_context_length == 128000
    assert WorkloadProfile().arrival.requests_per_second is None
    for bad in (
        {"input_token_quantiles": {"p50": 100, "p90": 10, "p99": 1000}},
        {"arrival": {"burst_requests": 4}},
        {"occupied_prompt_tokens": 128001},
    ):
        data = payload()
        data["workload"].update(bad)
        with pytest.raises(ValidationError):
            Scenario.model_validate(data)


def test_p3_2_occupied_prompt_changes_ttft_without_monthly_demand_or_context():
    data = payload()
    a = client.post("/api/v1/size", json=size_body(data)).json()
    data["workload"]["occupied_prompt_tokens"] = 96000
    response = client.post("/api/v1/size", json=size_body(data))
    assert response.status_code == 200
    b = response.json()
    assert b["workload"] == a["workload"]
    assert b["sizing"] == a["sizing"]
    assert b["performance"]["ttft_s"]["value"] == pytest.approx(
        2 * a["performance"]["ttft_s"]["value"]
    )


def test_p3_2_percentile_target_cannot_borrow_scalar_ttft():
    data = payload()
    data["workload"]["ttft_statistic"] = "p95"
    result = client.post("/api/v1/recommend", json={"scenario": data})
    assert result.status_code == 200
    result = result.json()
    assert not result["ranked"]
    for candidate in result["rejected"]:
        check = next(f for f in candidate["failures"] if f["name"] == "max_ttft")
        assert check["status"] == "unknown"
        assert "p95" in check["threshold"]


def test_p3_2_occupied_anchor_selects_measured_prefill_before_formula():
    inp = _inp(
        get_default_repository(),
        target_context_length=128000,
        profile=WorkloadProfile(concurrent_agent_instances=1),
    )
    record = _rec(BenchmarkMetric.PREFILL_TPS, value=6000, context_tokens=96000)
    inp = inp.model_copy(
        update={
            "profile": inp.profile.model_copy(update={"occupied_prompt_tokens": 96000}),
            "options": inp.options.model_copy(update={"performance_prompt_tokens": None}),
            "benchmarks": BenchmarkSet(records=(record,)),
        }
    )
    result = compute_performance(inp, load_engine_parameters())
    assert result.prefill_tps.origin.origin == "measured"
    assert result.ttft_s.value == pytest.approx(8)


def test_p3_3_explicit_idempotent_legacy_migration_and_future_rejection():
    data = payload()
    for field in ("schema_version", "deployment", "migration_notes"):
        data.pop(field, None)
    migrated = Scenario.model_validate(data)
    assert migrated.schema_version == 2
    assert migrated.deployment.topology == "legacy-catalog"
    assert migrated.migration_notes
    assert Scenario.model_validate_json(migrated.model_dump_json()) == migrated
    data["schema_version"] = 999
    with pytest.raises(ValidationError):
        Scenario.model_validate(data)


@pytest.mark.parametrize("notes", [None, 42, "invalid"])
def test_p3_3_malformed_legacy_notes_return_validation_error(notes):
    data = payload()
    data.pop("schema_version")
    data["migration_notes"] = notes
    response = client.post("/api/v1/scenario/validate", json=data)
    assert response.status_code == 422


@pytest.mark.parametrize("cost_model", ["enterprise", "self-managed"])
def test_p3_4_shared_topology_is_independent_of_hardware_and_cost_model(cost_model):
    data = payload()
    data["financials"]["cost_model"] = cost_model
    body = {"scenario": data, "candidate_id": "onprem:mac-studio-m5-max-128gb:1x:qwen-3-8-27b:INT4"}
    legacy = client.post("/api/v1/tco", json=body)
    assert legacy.status_code == 200
    data["deployment"] = {"topology": "shared-server"}
    shared = client.post("/api/v1/tco", json=body)
    assert shared.status_code == 200
    a, b = legacy.json()["candidate"], shared.json()["candidate"]
    assert a["tco"]["units"] == 25 and b["tco"]["units"] == 1
    assert b["capex"] == pytest.approx(a["capex"] / 25)
    assert b["monthly_cost"] != a["monthly_cost"]
    assert "Shared" in b["archetype"]


@pytest.mark.parametrize(
    "deployment",
    [
        {"topology": "dedicated-per-employee"},
        {"topology": "replica-fleet", "active_replicas": 2, "spare_replicas": 1},
    ],
)
def test_p3_4_dedicated_and_fleet_topologies_do_not_use_single_deployment_calculations(deployment):
    data = payload()
    data["deployment"] = deployment
    validated = client.post("/api/v1/scenario/validate", json=data)
    assert validated.status_code == 200
    assert validated.json()["deployment"]["topology"] == deployment["topology"]
    requests = [
        ("size", size_body(data)),
        ("tco", {"scenario": data, "candidate_id": "onprem:dgx-spark-128gb:1x:qwen-3-8-27b:INT4"}),
    ]
    if deployment["topology"] == "dedicated-per-employee":
        requests.extend((route, {"scenario": data}) for route in ("recommend", "evaluate"))
    else:
        response = client.post("/api/v1/evaluate", json={"scenario": data})
        assert response.status_code == 200, response.text
        result = response.json()
        assert result["timeline"] is None
        assert result["recommendation"]["ranked"] == []
        assert result["recommendation"]["fleet_evaluated"] is True
    for route, body in requests:
        response = client.post(f"/api/v1/{route}", json=body)
        assert response.status_code == 422
        assert response.json()["fields"] == ["deployment.topology"]


@pytest.mark.parametrize(
    "deployment",
    [
        {"topology": "replica-fleet"},
        {"topology": "replica-fleet", "active_replicas": 0},
        {"topology": "shared-server", "active_replicas": 2},
        {"topology": "dedicated-per-employee", "spare_replicas": 1},
    ],
)
def test_p3_4_replica_counts_cannot_be_confused_with_nodes_or_seats(deployment):
    data = payload()
    data["deployment"] = deployment
    assert client.post("/api/v1/scenario/validate", json=data).status_code == 422
