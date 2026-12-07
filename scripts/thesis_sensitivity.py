"""Evaluate the thesis's Agentic Coding sensitivity cases without running inference."""

import argparse
import gzip
import json
from pathlib import Path
from typing import Any

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.domain import CriterionWeights, RankingMethod, Scenario, ScenarioRequest
from ai_tco_dss.domain.results import RankedCandidate
from ai_tco_dss.services.scenario_service import evaluate_scenario


def scenario_cases() -> dict[str, Scenario]:
    baseline = default_scenario()
    cases = {"baseline": baseline}
    variations = {
        "1-seat": ("workload", "active_users", 1),
        "188-seats": ("workload", "active_users", 188),
        "189-seats": ("workload", "active_users", 189),
        "2000-seats": ("workload", "active_users", 2000),
        "20-calls-per-day": ("workload", "daily_requests_per_user", 20),
        "80-calls-per-day": ("workload", "daily_requests_per_user", 80),
        "1-peak-request": ("workload", "peak_concurrent_requests", 1),
        "10-peak-requests": ("workload", "peak_concurrent_requests", 10),
        "32k-context": ("sizing", "target_context_length", 32_000),
        "256k-context": ("sizing", "target_context_length", 256_000),
        "1-retained-session": ("workload", "concurrent_agent_instances", 1),
        "16-retained-sessions": ("workload", "concurrent_agent_instances", 16),
        "10000-capex-cap": ("financials", "max_capex_budget_usd", 10_000),
        "250000-capex-cap": ("financials", "max_capex_budget_usd", 250_000),
        "100000-tco-cap": ("financials", "max_tco_budget_usd", 100_000),
        "0-devops-fte": ("financials", "devops_fte_allocation", 0),
        "1-devops-fte": ("financials", "devops_fte_allocation", 1),
        "nordic-electricity": ("financials", "electricity_tariff_tier", "eu-nordic"),
        "cost-only-weights": (
            "decision",
            "weights",
            CriterionWeights(tco_60m=1, quality=0, effective_tps=0, ttft=0, risk=0, popularity=0),
        ),
        "service-only-weights": (
            "decision",
            "weights",
            CriterionWeights(tco_60m=0, quality=0, effective_tps=1, ttft=1, risk=0, popularity=0),
        ),
    }
    for label, (section, field, value) in variations.items():
        data = baseline.model_dump(mode="json")
        data[section][field] = value
        cases[label] = Scenario.model_validate(data)
    return cases


def candidate_summary(row: RankedCandidate) -> dict[str, Any]:
    candidate = row.evaluation
    quality = candidate.quality
    performance = candidate.performance
    effective_tps = performance.effective_tps if performance else None
    ttft = performance.ttft_s if performance else None
    return {
        "id": candidate.candidate_id,
        "label": candidate.label,
        "saw_rank": row.saw_rank,
        "topsis_rank": row.topsis_rank,
        "criteria": {score.criterion.value: score.raw for score in row.criteria},
        "origins": {
            "tco_60m": {
                "basis": "modeled cost using the reported price inputs",
                "source_ids": candidate.price_origin.source_ids,
            },
            "quality": (
                {"scope": quality.evidence_scope, **quality.origin.model_dump(mode="json")}
                if quality
                else None
            ),
            "effective_tps": effective_tps.origin.model_dump(mode="json")
            if effective_tps
            else None,
            "ttft": ttft.origin.model_dump(mode="json") if ttft else None,
            "risk": {"basis": "DSS risk formula"},
            "popularity": {"basis": "catalog popularity snapshot with zero fallback"},
        },
    }


def run_case(scenario: Scenario) -> dict[str, Any]:
    result = evaluate_scenario(ScenarioRequest(scenario=scenario))
    topsis_scenario = scenario.model_copy(
        update={"decision": scenario.decision.model_copy(update={"method": RankingMethod.TOPSIS})}
    )
    topsis = evaluate_scenario(
        ScenarioRequest(scenario=topsis_scenario), params=result.engine_parameters
    )
    recommendation = result.recommendation
    comparison = topsis.recommendation
    if (
        result.catalog_fingerprint != topsis.catalog_fingerprint
        or recommendation.ranking_error
        or comparison.ranking_error
        or {row.evaluation.candidate_id for row in recommendation.ranked}
        != {row.evaluation.candidate_id for row in comparison.ranked}
        or recommendation.rejected != comparison.rejected
    ):
        raise RuntimeError("Both ranking methods must evaluate the same candidates and catalog")
    return {
        "scenario": result.scenario.model_dump(mode="json"),
        "engine_version": result.engine_version,
        "engine_parameters": result.engine_parameters.model_dump(mode="json")
        if result.engine_parameters
        else None,
        "catalog_fingerprint": result.catalog_fingerprint,
        "weights": recommendation.weights_normalised.model_dump(mode="json")
        if recommendation.weights_normalised
        else None,
        "ranked": [
            candidate_summary(row)
            for row in sorted(comparison.ranked, key=lambda row: row.saw_rank)
        ],
        "rejected": {
            candidate.candidate_id: [
                {"check": failure.name, "status": failure.status} for failure in candidate.failures
            ]
            for candidate in recommendation.rejected
        },
        "fleet_options": [
            {"id": fleet.candidate_id, "status": fleet.status}
            for fleet in recommendation.fleet_options
        ],
        "evidence_status": recommendation.evidence_status,
        "evidence_backed_ranked": [
            row.evaluation.candidate_id for row in recommendation.evidence_backed_ranked
        ],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("out", type=Path, help="Path for the gzip-compressed JSON results")
    args = parser.parse_args()
    results = {label: run_case(scenario) for label, scenario in scenario_cases().items()}
    payload = json.dumps(results, ensure_ascii=False, allow_nan=False).encode("utf-8") + b"\n"
    args.out.write_bytes(gzip.compress(payload, mtime=0))


if __name__ == "__main__":
    main()
