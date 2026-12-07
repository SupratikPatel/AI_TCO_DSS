"""Real service parity and rental/timeline reuse: 25.1, 26.1, 35.4, 43.5, 43.7."""

import pytest
from fastapi.testclient import TestClient

from ai_tco_dss.api.app import app
from ai_tco_dss.domain import SizeRequest, TcoRequest
from ai_tco_dss.services import catalog_overview, load_workload, project_tco, size

client = TestClient(app)


def request_body():
    return {
        "scenario": client.get("/api/v1/scenario/default").json(),
        "hardware_id": "rtx-pro-6000-96gb",
        "model_id": "gpt-oss-120b",
        "nodes": 4,
        "precision": "INT4",
    }


def test_req_43_catalog_workload_defaults():
    overview = catalog_overview().model_dump(mode="json")
    assert client.get("/api/v1/catalog").json() == overview
    assert client.get("/api/v1/workloads/default").json() == load_workload().model_dump(mode="json")
    options = client.get("/api/v1/options").json()
    assert "gpt-oss-120b" in options["open_model_ids"]
    assert "claude-sonnet-5-5" not in options["open_model_ids"]
    assert dict(options["node_counts"])["rtx-pro-6000-96gb"] == list(range(1, 9))


def test_req_43_size_tco_parity_determinism_and_26_timeline():
    body = request_body()
    response = client.post("/api/v1/size", json=body)
    assert response.status_code == 200
    assert response.json() == size(SizeRequest.model_validate(body)).model_dump(mode="json")
    tco = {
        "scenario": body["scenario"],
        "candidate_id": "onprem:rtx-pro-6000-96gb:4x:gpt-oss-120b:INT4",
    }
    response = client.post("/api/v1/tco", json=tco)
    assert response.status_code == 200
    result = response.json()
    assert {k: v for k, v in result.items() if k != "accounting"} == project_tco(
        TcoRequest.model_validate(tco)
    ).model_dump(mode="json")
    assert result["accounting"]["candidate_id"] == tco["candidate_id"]
    assert result == client.post("/api/v1/tco", json=tco).json()
    assert result["baselines"]["currency"] == "USD"
    assert len(result["timeline"]["points"]) == 60
    assert result["timeline"]["rental_id"]
    assert result["timeline"]["anchor_candidate_id"] == tco["candidate_id"]


def test_req_43_unknown_and_engine_input_errors():
    body = request_body()
    body["hardware_id"] = "unknown"
    assert client.post("/api/v1/size", json=body).status_code == 404
    body["hardware_id"] = "rtx-pro-6000-96gb"
    body["nodes"] = 1.5
    assert client.post("/api/v1/size", json=body).status_code == 422
    body["scenario"]["workload"]["active_users"] = 0
    assert client.post("/api/v1/size", json=body).json()["code"] == "validation_error"


def test_req_43_browser_scenarios_are_stateless():
    a, b = request_body(), request_body()
    b["scenario"]["workload"]["active_users"] = 70
    first = client.post("/api/v1/size", json=a).json()
    other = client.post("/api/v1/size", json=b).json()
    assert first["workload"]["monthly_requests"] != other["workload"]["monthly_requests"]
    assert client.post("/api/v1/size", json=a).json() == first


@pytest.mark.parametrize(
    ("gpus", "context", "slots", "plotted", "peak_fits", "active_gb"),
    [
        (8, 1_000_000, 10, 5, True, 327.68),
        (1, 1_000_000, 1, 1, False, 65.536),
        (1, 128_000, 7, 5, True, 41.94304),
    ],
)
def test_memory_fit_keeps_context_and_peak_checks_independent(
    gpus, context, slots, plotted, peak_fits, active_gb
):
    body = request_body()
    body.update(nodes=gpus, model_id="qwen-3-8-27b")
    body["scenario"]["sizing"]["target_context_length"] = context
    result = client.post("/api/v1/size", json=body).json()
    fit = result["memory_fit"]
    assert fit["model_context_limit_tokens"] == 262_144
    assert fit["within_model_context"] is (context <= 262_144)
    assert fit["single_request_fits"] is True
    assert fit["peak_requests_fit"] is peak_fits
    assert fit["plotted_active_requests"] == plotted
    assert fit["unmet_peak_requests"] == 5 - plotted
    assert fit["retained_sessions"] == 8
    assert fit["host_ram_budget_gb"] is None
    assert result["sizing"]["max_concurrent_users"] == slots
    assert dict(result["sizing"]["memory_breakdown"])["kv_cache_active"] == pytest.approx(active_gb)
    if context > 262_144:
        assert result["performance"] is None


def test_size_modeled_mac_and_discrete_offload_have_separate_budgets():
    body = request_body()
    body.update(nodes=1, hardware_id="mac-studio-m5-ultra-512gb")
    result = client.post("/api/v1/size", json=body)
    assert result.status_code == 200
    assert result.json()["sizing"]["usable_memory_gb"] == 412.16
    assert result.json()["performance"] is None
    assert "mac-studio-m5-ultra-512gb" not in {
        item["id"] for item in client.get("/api/v1/catalog").json()["hardware"]
    }
    body.update(hardware_id="rtx-5070-strata-64gb")
    offload = client.post("/api/v1/size", json=body).json()
    assert offload["memory_fit"]["device_weights_gb"] == 0
    assert offload["memory_fit"]["offloaded_weights_gb"] > 0
    assert offload["memory_fit"]["weight_offload_budget_gb"] == 64
    assert offload["memory_fit"]["host_ram_budget_gb"] == 1


def test_rtx_range_reprices_each_candidate_before_budget_and_ranking():
    scenario = request_body()["scenario"]
    scenario["workload"].update(active_users=200, peak_concurrent_requests=35)
    scenario["decision"]["max_rtx_pro_6000_gpus"] = 6
    response = client.post("/api/v1/recommend", json={"scenario": scenario})
    assert response.status_code == 200
    result = response.json()
    ranked = [row["evaluation"] for row in result["ranked"]]
    prefix = "onprem:rtx-pro-6000-96gb"
    assert ranked[0]["candidate_id"] == f"{prefix}:2x:glm-5-3-flash:INT2"
    five = next(c for c in ranked if c["candidate_id"] == f"{prefix}:5x:glm-5-3-flash:INT2")
    six = next(
        c for c in result["rejected"] if c["candidate_id"] == f"{prefix}:6x:glm-5-3-flash:INT2"
    )
    assert five["capex"] == pytest.approx(89_320)
    assert six["capex"] == pytest.approx(107_184)
    assert [f["name"] for f in six["failures"]] == ["capex_budget"]
    assert not any(
        c["candidate_id"].startswith(f"{prefix}:8x:") for c in ranked + result["rejected"]
    )
