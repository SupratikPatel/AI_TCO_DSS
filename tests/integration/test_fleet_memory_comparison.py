"""A sourced larger-memory alternative with a physical bound, independent of service."""

from fractions import Fraction

from fastapi.testclient import TestClient

from ai_tco_dss.api.app import app, default_scenario


def test_glm_512gb_comparison_uses_the_applied_kv_footprint():
    scenario = default_scenario().model_dump(mode="json")
    scenario["workload"].update(active_users=2000, peak_concurrent_requests=500)
    request = {
        "scenario": scenario,
        "hardware_id": "mac-studio-m5-ultra-256gb",
        "model_id": "glm-5-3-flash",
        "precision": "INT2",
        "nodes": 1,
    }
    client = TestClient(app)
    response = client.post("/api/v1/fleet", json=request)
    assert response.status_code == 200
    plan = response.json()
    comparison = plan["memory_comparison"]
    alternative = comparison["hardware"]
    assert alternative["advertised_memory_gb"]["value"] == 512
    price = alternative["purchase_offer"]
    assert (price["value"], price["currency"], price["accessed"]) == (22_299, "USD", "2026-11-12")
    assert "1 TB" in alternative["name"]
    kv = Fraction(str(plan["kv_gb_per_request"]))
    weights = Fraction(str(plan["weights_gb"]))
    assert kv == Fraction("1.441792")
    assert comparison["maximum_request_slots"] == (512 - weights) // kv == 279
    assert comparison["minimum_replicas_for_peak"] == 2

    request["hardware_id"] = "rtx-pro-6000-96gb"
    response = client.post("/api/v1/fleet", json=request)
    assert response.status_code == 200
    assert response.json()["memory_comparison"] is None
