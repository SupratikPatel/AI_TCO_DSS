from scripts.thesis_sensitivity import run_case, scenario_cases


def test_sensitivity_preserves_inputs_and_compares_both_ranking_methods() -> None:
    cases = scenario_cases()
    baseline = cases["baseline"]
    cost_only = cases["cost-only-weights"]
    assert baseline.decision.weights is None
    assert cost_only.model_dump(exclude={"decision"}) == baseline.model_dump(exclude={"decision"})

    row = run_case(cost_only)
    assert row["scenario"] == cost_only.model_dump(mode="json")
    assert row["catalog_fingerprint"]
    assert row["engine_version"]
    assert row["ranked"] and row["rejected"]
    assert {candidate["saw_rank"] for candidate in row["ranked"]} == set(
        range(1, len(row["ranked"]) + 1)
    )
    assert {candidate["topsis_rank"] for candidate in row["ranked"]} == set(
        range(1, len(row["ranked"]) + 1)
    )
    assert row["ranked"][0]["origins"]["tco_60m"]["source_ids"]
    assert all(failures for failures in row["rejected"].values())
