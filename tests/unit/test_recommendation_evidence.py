"""Milestone A: separate analytical planning from evidence-backed service."""

import pytest

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.domain import RecommendRequest
from ai_tco_dss.services.scenario_service import recommend


@pytest.fixture(scope="module")
def comparison():
    scenario = default_scenario()
    scenario = scenario.model_copy(
        update={"decision": scenario.decision.model_copy(update={"preset": "cheapest"})}
    )
    return recommend(RecommendRequest(scenario=scenario), repo=get_default_repository())


def test_saved_spark_formula_respects_declared_peak(comparison):
    top = comparison.ranked[0].evaluation
    assert top.hardware_id == "dgx-spark-128gb" and top.precision == "INT2"
    assert top.utilization == pytest.approx(0.654467675)
    assert top.workload.monthly_output_demand == 82_500_000
    assert top.workload.t_in_hat == 48_000
    assert top.tco.aggregate_tps.origin.origin == "formula"
    assert top.tco.capacity_tokens_month == pytest.approx(126_056_645.878)
    assert top.tco.output_demand_tokens_month == 82_500_000
    assert top.tco.capacity_formula_streams == 5


def test_a2_a3_model_quality_does_not_validate_quantized_service(comparison):
    assert comparison.evidence_status == "insufficient_evidence"
    assert not comparison.evidence_backed_ranked
    for row in comparison.ranked:
        evidence = {e.name: e for e in row.evaluation.requirements}
        assert evidence["task_quality"].status == "unknown"
        assert "model-level" in evidence["task_quality"].detail
        assert evidence["loaded_service"].status == "unknown"
        assert evidence["joint_memory"].status == "unknown"
        assert evidence["memory_fit"].status == "unknown"
        assert evidence["memory_fit"].planning_status == "met"
        assert evidence["memory_fit"].origin.origin == "formula"


def test_a4_missing_api_timing_is_unknown_and_remains_excluded(comparison):
    apis = [c for c in comparison.rejected if c.kind == "api"]
    assert apis
    for c in apis:
        missing = [f for f in c.failures if f.name in ("min_tps", "max_ttft")]
        assert missing and all(f.status == "unknown" for f in missing)
        requirements = {e.name: e for e in c.requirements}
        assert requirements["min_tps"].status == "unknown"
    known = [f for c in comparison.rejected for f in c.failures if f.name == "peak_capacity"]
    assert known and all(f.status == "unmet" for f in known)


def test_a4_known_failures_distinguish_no_known_feasible_option():
    scenario = default_scenario()
    scenario = scenario.model_copy(
        update={"financials": scenario.financials.model_copy(update={"max_tco_budget_usd": 0})}
    )
    result = recommend(RecommendRequest(scenario=scenario))
    assert not result.ranked
    assert result.evidence_status == "no_known_feasible_option"
    assert all(any(f.status == "unmet" for f in c.failures) for c in result.rejected)
