import pytest

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.domain import ScenarioRequest, TcoRequest
from ai_tco_dss.services import evaluate_scenario, project_tco


@pytest.mark.parametrize(
    ("model", "limit", "high"),
    [
        ("gpt-6-1", 272000, (4, 0.2, 15)),
        ("gemini-3-1-pro", 200000, (4, 0.4, 18)),
    ],
)
def test_price_boundary(model, limit, high):
    prices = next(m.api_prices for m in get_default_repository().catalog().models if m.id == model)
    for tokens in (limit - 1, limit, limit + 1, 300000):
        rates = prices.for_prompt(tokens)
        actual = rates.input_per_1m.value, rates.cache_read_per_1m.value, rates.output_per_1m.value
        assert actual == (high if tokens > limit else (2, high[1] / 2, high[2] / 1.5))


def test_hybrid_resale_and_snapshot():
    scenario = default_scenario()
    scenario = scenario.model_copy(
        update={"financials": scenario.financials.model_copy(update={"include_resale_value": True})}
    )
    result = evaluate_scenario(ScenarioRequest(scenario=scenario))
    hybrid = next(
        c
        for c in result.recommendation.rejected
        if c.kind == "hybrid" and c.api_model_id == "claude-sonnet-5-5"
    )
    projection = project_tco(TcoRequest(scenario=scenario, candidate_id=hybrid.local_candidate_id))
    assert hybrid.cost_60m == projection.timeline.points[-1].hybrid_split_cumulative
    gpt = next(
        c
        for c in result.recommendation.rejected
        if c.kind == "hybrid" and c.api_model_id == "gpt-6-1"
    )
    explicit = project_tco(TcoRequest(scenario=scenario, candidate_id=gpt.candidate_id))
    assert explicit.timeline.hybrid_api_model_id == gpt.api_model_id
    assert explicit.timeline.points[-1].hybrid_split_cumulative == gpt.cost_60m
    assert result.engine_parameters.claude_tokenizer_inflation == 1.3


def test_saved_api_audit_uses_original_parameters(monkeypatch):
    from ai_tco_dss.domain.errors import EngineInputError
    from ai_tco_dss.services.audit_export import AuditRequest, candidate_audit

    scenario = default_scenario()
    scenario = scenario.model_copy(
        update={
            "workload": scenario.workload.model_copy(
                update={"min_acceptable_tps": None, "max_acceptable_ttft_seconds": None}
            )
        }
    )
    request = ScenarioRequest(scenario=scenario)
    saved = evaluate_scenario(request)
    candidate = next(
        row.evaluation
        for row in saved.recommendation.ranked
        if row.evaluation.candidate_id == "api:claude-sonnet-5-5"
    )
    audit = AuditRequest(result=saved, candidate_id=candidate.candidate_id)
    original = candidate_audit(audit)
    monkeypatch.setenv("AI_TCO_CLAUDE_TOKENIZER_INFLATION", "1.5")
    new = evaluate_scenario(request)
    assert new.engine_parameters != saved.engine_parameters
    assert new.baselines.c_monthly.value != saved.baselines.c_monthly.value
    assert evaluate_scenario(request, params=saved.engine_parameters) == saved
    assert candidate_audit(audit) == original
    legacy = saved.model_copy(update={"engine_parameters": None})
    with pytest.raises(EngineInputError, match="engine_parameters"):
        candidate_audit(AuditRequest(result=legacy, candidate_id=candidate.candidate_id))


def test_hybrid_budget_uses_combined_net_cost():
    s = default_scenario()
    s = s.model_copy(
        update={
            "workload": s.workload.model_copy(
                update={"min_acceptable_tps": None, "max_acceptable_ttft_seconds": None}
            ),
            "financials": s.financials.model_copy(
                update={"include_resale_value": True, "max_tco_budget_usd": 321000}
            ),
        }
    )
    r = evaluate_scenario(ScenarioRequest(scenario=s))
    c = next(
        row.evaluation
        for row in r.recommendation.ranked
        if row.evaluation.kind == "hybrid" and row.evaluation.api_model_id == "claude-sonnet-5-5"
    )
    assert c.cost_60m == pytest.approx(320652.55177085334)


def test_unpriced_long_band_keeps_other_comparisons_available():
    from ai_tco_dss.domain import Scenario

    base = get_default_repository().catalog()
    model = next(m for m in base.models if m.id == "gpt-6-1")
    band = model.api_prices.long_prompt.model_copy(update={"rates": None})
    prices = model.api_prices.model_copy(update={"long_prompt": band})
    model = model.model_copy(update={"api_prices": prices})
    catalog = base.model_copy(
        update={"models": tuple(model if m.id == model.id else m for m in base.models)}
    )

    class Repository:
        def catalog(self, fx_override=None):
            return catalog

    data = default_scenario().model_dump(mode="json")
    data["workload"].update(
        avg_input_tokens=300000, min_acceptable_tps=None, max_acceptable_ttft_seconds=None
    )
    data["decision"]["reference_api_model_id"] = model.id
    data["financials"]["max_tco_budget_usd"] = 10000000
    result = evaluate_scenario(
        ScenarioRequest(scenario=Scenario.model_validate(data)), repo=Repository()
    )
    assert result.baselines.b_monthly is None and result.baselines.c_monthly is None
    assert result.baselines.pricing_issue
    candidates = [c for c in result.recommendation.rejected if c.api_model_id == model.id]
    assert {c.kind for c in candidates} == {"api", "hybrid"}
    for c in candidates:
        assert c.monthly_cost is None and c.cost_60m is None
        assert ("tco_budget", "unknown") in {(f.name, f.status) for f in c.failures}
    assert result.recommendation.ranked
    assert result.timeline.points[-1].hybrid_split_cumulative is None


@pytest.mark.parametrize(
    ("model", "cached", "output_price"), [("gpt-6-1", 0.2, 15), ("gemini-3-1-pro", 0.4, 18)]
)
def test_long_prompt_costs_through_scenario(model, cached, output_price):
    from ai_tco_dss.domain import Scenario

    data = default_scenario().model_dump(mode="json")
    data["workload"].update(
        avg_input_tokens=300000,
        harness_type="custom-lean",
        min_acceptable_tps=None,
        max_acceptable_ttft_seconds=None,
        custom_scaffolding_tokens=0,
        avg_output_tokens=1500,
        thinking_effort_preset="none",
        mega_session_ratio=0,
        batch_api_eligible_ratio=0,
        prompt_cache_hit_rate=0.5,
        has_verification_agent_layer=False,
    )
    data["decision"]["reference_api_model_id"] = model
    data["financials"]["strict_eu_sovereignty"] = False
    result = evaluate_scenario(ScenarioRequest(scenario=Scenario.model_validate(data)))
    expected = 25 * 40 * 22 * (150000 * 4 + 150000 * cached + 1500 * output_price) / 1e6
    candidates = [
        *[r.evaluation for r in result.recommendation.ranked],
        *result.recommendation.rejected,
    ]
    api = next(c for c in candidates if c.candidate_id == f"api:{model}")
    assert api.monthly_cost == pytest.approx(expected)
    assert result.baselines.b_monthly.value == pytest.approx(expected)
    if model == "gemini-3-1-pro":
        assert result.baselines.c_monthly is None
    else:
        hybrid = next(c for c in candidates if c.kind == "hybrid" and c.api_model_id == model)
        local = hybrid.components[0]
        assert hybrid.monthly_cost == pytest.approx(
            local.monthly_cost + 0.3 * result.baselines.c_monthly.value
        )
