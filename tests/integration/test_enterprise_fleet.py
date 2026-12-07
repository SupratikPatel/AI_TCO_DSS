import pytest
from fastapi.testclient import TestClient

from ai_tco_dss.api.app import app

PAIR = {
    "hardware_id": "rtx-pro-6000-96gb",
    "model_id": "qwen-3-8-flash-next",
    "precision": "INT2",
    "nodes": 4,
}
REFERENCE_ID = "onprem:rtx-pro-6000-96gb:4x:qwen-3-8-flash-next:INT2"
MAC_ID = "onprem:mac-studio-m5-ultra-256gb:1x:glm-5-3-flash:INT2"


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def fleet(client):
    scenario = client.get("/api/v1/scenario/default").json()
    scenario["workload"].update(active_users=2000, peak_concurrent_requests=500)
    return {"scenario": scenario, **PAIR}


def amount(value):
    return {
        "value": value,
        "currency": "USD",
        "source_id": "test-budget",
        "tier": "assumption",
        "accessed": "2026-11-26",
    }


def test_enterprise_memory_bound_and_missing_service_evidence(client, fleet):
    response = client.post("/api/v1/fleet", json=fleet)
    assert response.status_code == 200, response.text
    plan = response.json()
    assert plan["employee_seats"] == 2000
    assert plan["sizing_input"]["peak_concurrent_requests"] == 500
    assert plan["sizing_input"]["retained_sessions"] == 8
    assert plan["sizing_input"]["capacity"]["request_slots"] == 83
    assert plan["sizing_input"]["capacity"]["gpus_per_replica"] == 4
    assert plan["workload"]["monthly_requests"] == 1_760_000
    assert plan["workload"]["monthly_output_demand"] == 6_600_000_000
    assert plan["sizing_input"]["required_output_tps"] == pytest.approx(10_416.6667)
    assert plan["sizing"]["minimum_active_replicas_lower_bound"] == 7
    assert plan["sizing"]["total_gpus_lower_bound"] == 28
    assert plan["sizing"]["replicas_for_retention"] is None
    assert plan["sizing"]["replicas_for_output"] is None
    assert set(plan["sizing"]["unresolved"]) == {"retained_session_slots", "aggregate_output_tps"}
    assert plan["ideal_peak_requests_per_active_replica"] == 72
    assert plan["cost"] is None


def test_fleet_bound_changes_with_load_and_replica_context(client, fleet):
    fleet["scenario"]["workload"].update(
        peak_concurrent_requests=501, concurrent_agent_instances=21
    )
    fleet["scenario"]["sizing"]["target_context_length"] = 64_000
    plan = client.post("/api/v1/fleet", json=fleet).json()
    assert plan["sizing_input"]["retained_sessions"] == 21
    assert plan["sizing_input"]["capacity"]["request_slots"] > 83
    assert plan["sizing"]["minimum_active_replicas_lower_bound"] < 7


def test_fleet_purchase_spares_provenance_and_budget_checks(client, fleet):
    fleet["scenario"]["financials"]["max_tco_budget_usd"] = 930_000
    fleet.update(
        active_replicas=7,
        spare_replicas=2,
        prices={
            "replica_purchase": amount(90_000),
            "shared_setup": amount(10_000),
            "active_replica_monthly": amount(100),
            "spare_replica_monthly": amount(20),
            "shared_monthly": amount(200),
            "employee_monthly": amount(0.5),
        },
    )
    response = client.post("/api/v1/fleet", json=fleet)
    assert response.status_code == 200, response.text
    plan = response.json()
    assert plan["sizing"]["minimum_active_replicas_lower_bound"] == 7
    assert plan["sizing"]["total_gpus_lower_bound"] == 36
    assert plan["deployment"]["active_replicas"] == 7
    cost = plan["cost"]
    assert [row["quantity"] for row in cost["components"]] == [9, 1, 7, 2, 1, 2000]
    assert cost["components"][0]["unit_cost"]["source_id"] == "test-budget"
    assert cost["one_time_usd"] == 820_000
    assert cost["monthly_usd"] == 1940
    assert cost["cost_60m_usd"] == 936_400
    assert [check["status"] for check in plan["budget_checks"]] == ["exceeded", "exceeded"]


def test_fleet_missing_prices_leave_totals_unknown_and_show_known_costs(client, fleet):
    fleet["scenario"]["financials"]["max_tco_budget_usd"] = 2_000_000
    fleet.update(active_replicas=7, prices={"active_replica_monthly": amount(100)})
    plan = client.post("/api/v1/fleet", json=fleet).json()
    assert plan["cost"]["one_time_usd"] is None
    assert plan["cost"]["monthly_usd"] is None
    assert plan["cost"]["cost_60m_usd"] is None
    assert plan["known_monthly_usd"] == 700
    assert plan["known_one_time_usd"] == pytest.approx(500_192)
    assert plan["cost"]["components"][3]["total_usd"] == 0
    assert "spare_replica_monthly" not in plan["cost"]["unresolved"]
    assert [check["status"] for check in plan["budget_checks"]] == ["exceeded", "unknown"]


def test_fleet_rejects_invalid_hardware_count_and_non_usd_price(client, fleet):
    invalid = client.post("/api/v1/fleet", json={**fleet, "nodes": 9})
    assert invalid.status_code == 422
    invalid = client.post(
        "/api/v1/fleet",
        json={**fleet, "prices": {"replica_purchase": {**amount(90_000), "currency": "EUR"}}},
    )
    assert invalid.status_code == 422


@pytest.mark.parametrize("seats,expected", [(188, 1), (189, 0)])
def test_default_agentic_coding_single_deployment_cutoff(client, seats, expected):
    scenario = client.get("/api/v1/scenario/default").json()
    scenario["workload"]["active_users"] = seats
    assert scenario["workload"]["peak_concurrent_requests"] == 5
    assert scenario["decision"]["use_case"] == "agentic-coding"
    response = client.post("/api/v1/recommend", json={"scenario": scenario})
    assert response.status_code == 200
    result = response.json()
    assert len(result["ranked"]) == expected
    if expected:
        assert result["ranked"][0]["evaluation"]["candidate_id"] == REFERENCE_ID
    else:
        candidate = next(row for row in result["rejected"] if row["candidate_id"] == REFERENCE_ID)
        assert "users_served" in {failure["name"] for failure in candidate["failures"]}


def reference_option(recommendation):
    options = recommendation["fleet_options"]
    assert len({option["candidate_id"] for option in options}) == len(options)
    return next(option for option in options if option["candidate_id"] == REFERENCE_ID)


def test_shared_rentals_do_not_hide_the_blackwell_fleet_at_84_requests(client):
    scenario = client.get("/api/v1/scenario/default").json()
    scenario["workload"].update(active_users=500, peak_concurrent_requests=83)
    payload = {"scenario": scenario}
    at_limit = client.post("/api/v1/recommend", json=payload).json()
    assert at_limit["ranked"][0]["evaluation"]["candidate_id"] == REFERENCE_ID

    scenario["workload"]["peak_concurrent_requests"] = 84
    result = client.post("/api/v1/recommend", json=payload).json()
    assert result["ranked"][0]["evaluation"]["candidate_id"].startswith("rental:nebius-h100-8x:")
    rejected = {row["candidate_id"]: row for row in result["rejected"]}
    assert {failure["name"] for failure in rejected[REFERENCE_ID]["failures"]} == {"peak_capacity"}
    eight_gpu = REFERENCE_ID.replace(":4x:", ":8x:")
    assert {failure["name"] for failure in rejected[eight_gpu]["failures"]} == {"capex_budget"}

    option = reference_option(result)
    plan = option["plan"]
    assert plan["deployment"]["active_replicas"] == 2
    assert plan["deployment_gpu_count"] == 8
    assert plan["ideal_peak_requests_per_active_replica"] == 42
    assert plan["known_one_time_usd"] == pytest.approx(142_912)
    assert plan["cost"]["cost_60m_usd"] is None
    assert option["status"] == "budget_exceeded"


def test_hetzner_packages_can_be_compared_as_complete_replicas(client):
    scenario = client.get("/api/v1/scenario/default").json()
    scenario["workload"].update(active_users=500, peak_concurrent_requests=84)
    result = client.post("/api/v1/recommend", json={"scenario": scenario}).json()
    option = next(
        option
        for option in result["fleet_options"]
        if option["candidate_id"] == "rental:hetzner-gex430:qwen-3-8-flash-next"
    )
    assert option["precision"] == "INT2"
    assert option["status"] == "provisional"
    plan = option["plan"]
    assert plan["sizing_input"]["capacity"]["request_slots"] == 83
    assert plan["deployment"]["active_replicas"] == 2
    assert plan["deployment_gpu_count"] == 8
    assert plan["modeled_output"]["meets_monthly_demand"]
    assert plan["output_at_selected_count"] is None
    assert plan["catalog_hardware_subtotal_usd"] is None
    two_packages = 2 * 3599 * 1.1165
    assert plan["known_one_time_usd"] == pytest.approx(two_packages)
    assert plan["known_monthly_usd"] == pytest.approx(two_packages)
    assert plan["known_60_month_usd"] == pytest.approx(61 * two_packages)
    assert plan["cost"]["cost_60m_usd"] is None
    assert plan["cost"]["components"][0]["unit_cost"]["source_id"] == "HETZNER-GEX430"


@pytest.mark.parametrize("declared,expected_count", [(None, 8), (1, 1), (7, 7), (8, 8)])
def test_shared_mac_screen_and_budget_use_the_evaluated_count(
    client, fleet, declared, expected_count
):
    scenario = fleet["scenario"]
    if declared is not None:
        scenario["deployment"] = {
            "topology": "replica-fleet",
            "active_replicas": declared,
            "spare_replicas": 1,
        }
    response = client.post("/api/v1/recommend", json={"scenario": scenario})
    assert response.status_code == 200, response.text
    option = next(o for o in response.json()["fleet_options"] if o["candidate_id"] == MAC_ID)
    plan = option["plan"]
    assert plan["deployment"]["active_replicas"] == expected_count
    estimate = plan["modeled_output"]
    assert estimate["minimum_active_replicas"] == 8
    assert estimate["single_replica_output_tps"] == pytest.approx(1446.03, rel=0.001)
    assert estimate["meets_monthly_demand"] == (expected_count >= 8)
    if expected_count == 8:
        assert estimate["fleet_output_tps"] == pytest.approx(4 * 1430.54 + 4 * 1438.37, rel=0.001)
    assert (option["status"] == "insufficient_capacity") == (expected_count < 8)
    assert plan["output_at_selected_count"] is None
    assert plan["sizing_input"]["capacity"]["request_slots"] != 837
    assert plan["cost"]["components"][0]["quantity"] == expected_count + (declared is not None)
    assert plan["known_one_time_usd"] == pytest.approx(
        plan["cost"]["components"][0]["quantity"] * plan["catalog_hardware_unit_price"]["value"]
    )
    if declared is None:
        assert plan["known_one_time_usd"] == pytest.approx(8 * 12_429 * 1.1165)
        assert plan["budget_checks"][0]["status"] == "exceeded"
        assert option["status"] == "budget_exceeded"


def test_default_enterprise_recommendation_explains_monthly_output_at_five_peak(client):
    scenario = client.get("/api/v1/scenario/default").json()
    scenario["workload"]["active_users"] = 2000
    response = client.post("/api/v1/evaluate", json={"scenario": scenario})
    assert response.status_code == 200, response.text
    recommendation = response.json()["recommendation"]
    assert recommendation["ranked"] == []
    option = reference_option(recommendation)
    plan = option["plan"]
    assert plan["employee_seats"] == 2000
    assert plan["sizing_input"]["peak_concurrent_requests"] == 5
    assert plan["sizing_input"]["retained_sessions"] == 8
    assert plan["sizing"]["replicas_for_peak"] == 1
    assert plan["workload"]["monthly_output_demand"] == 6_600_000_000
    assert plan["sizing_input"]["required_output_tps"] == pytest.approx(10_416.6667)
    output_bound = plan["sizing"]["replicas_for_output"]
    if output_bound is None:
        assert "aggregate_output_tps" in plan["sizing"]["unresolved"]
    else:
        assert output_bound > 1
        assert plan["sizing"]["minimum_active_replicas_lower_bound"] >= output_bound
    assert option["blockers"]


def test_enterprise_recommendation_prices_peak_bound_and_matches_evaluation(client, fleet):
    payload = {"scenario": fleet["scenario"]}
    response = client.post("/api/v1/recommend", json=payload)
    assert response.status_code == 200, response.text
    recommendation = response.json()
    option = reference_option(recommendation)
    plan = option["plan"]
    assert plan["sizing_input"]["capacity"]["request_slots"] == 83
    assert plan["sizing"]["replicas_for_peak"] == 7
    assert plan["deployment"]["active_replicas"] == 7
    assert plan["deployment"]["spare_replicas"] == 0
    assert plan["deployment_gpu_count"] == 28
    assert plan["ideal_peak_requests_per_active_replica"] == 72
    assert plan["known_one_time_usd"] == pytest.approx(500_192)
    assert plan["budget_checks"][0] == {
        "period": "one_time",
        "limit_usd": 100_000,
        "status": "exceeded",
    }
    assert plan["cost"]["one_time_usd"] is None
    assert "replica_purchase" in plan["cost"]["unresolved"]
    assert option["status"] == "budget_exceeded"
    assert option["blockers"]
    response = client.post("/api/v1/evaluate", json=payload)
    assert response.status_code == 200, response.text
    assert response.json()["recommendation"]["fleet_options"] == recommendation["fleet_options"]


def test_explicit_enterprise_recommendation_preserves_spares_and_applied_budget(client, fleet):
    scenario = fleet["scenario"]
    scenario["deployment"] = {
        "topology": "replica-fleet",
        "active_replicas": 7,
        "spare_replicas": 2,
    }
    scenario["financials"]["max_capex_budget_usd"] = 1_000_000
    response = client.post("/api/v1/evaluate", json={"scenario": scenario})
    assert response.status_code == 200, response.text
    option = reference_option(response.json()["recommendation"])
    plan = option["plan"]
    assert plan["sizing"]["replicas_for_peak"] == 7
    assert plan["ideal_peak_requests_per_active_replica"] == 72
    assert plan["deployment_gpu_count"] == 36
    assert plan["known_one_time_usd"] == pytest.approx(643_104)
    assert plan["budget_checks"][0] == {
        "period": "one_time",
        "limit_usd": 1_000_000,
        "status": "unknown",
    }
    assert plan["cost"]["monthly_usd"] is None
    assert "spare_replica_monthly" in plan["cost"]["unresolved"]
    assert option["blockers"]


def test_underprovisioned_fleet_explains_capacity_and_evidence_even_with_large_budget(
    client, fleet
):
    scenario = fleet["scenario"]
    scenario["deployment"] = {
        "topology": "replica-fleet",
        "active_replicas": 2,
        "spare_replicas": 6,
    }
    scenario["financials"]["max_capex_budget_usd"] = 10_000_000
    response = client.post("/api/v1/recommend", json={"scenario": scenario})
    assert response.status_code == 200
    option = reference_option(response.json())
    assert option["status"] == "insufficient_capacity"
    explanation = " ".join(option["blockers"]).lower()
    for term in (
        "2 active",
        "7 active",
        "throughput",
        "latency",
        "retained",
        "task quality",
        "failover",
    ):
        assert term in explanation
    assert option["plan"]["budget_checks"][0]["status"] == "unknown"
    assert response.json()["ranked"] == []


def test_fleet_browsing_groups_by_decision_status_without_ranking_partial_prices(client, fleet):
    scenario = fleet["scenario"]
    scenario["deployment"] = {"topology": "replica-fleet", "active_replicas": 8}
    scenario["financials"]["max_capex_budget_usd"] = 120_000
    result = client.post("/api/v1/recommend", json={"scenario": scenario}).json()
    statuses = [option["status"] for option in result["fleet_options"]]
    order = ("provisional", "budget_exceeded", "insufficient_capacity")
    assert set(statuses) == set(order)
    assert statuses == sorted(statuses, key=order.index)
    assert result["ranked"] == []
    assert result["evidence_backed_ranked"] == []
