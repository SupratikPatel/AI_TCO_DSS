"""Decision results for individual deployments and complete replica fleets."""

from typing import Literal

from ai_tco_dss.domain.base import Contract, IsoDate
from ai_tco_dss.domain.catalog import SourceEntry
from ai_tco_dss.domain.enums import PrecisionFormat, RankingMethod, UseCaseId
from ai_tco_dss.domain.fleet import FleetPlanResult
from ai_tco_dss.domain.results import (
    BaselineResult,
    CandidateEvaluation,
    RankedCandidate,
    TimelineResult,
)
from ai_tco_dss.domain.scenario import CriterionWeights, EngineParameters, Scenario


class FleetOption(Contract):
    candidate_id: str
    label: str
    hardware_id: str
    model_id: str
    nodes: int
    precision: PrecisionFormat
    plan: FleetPlanResult
    status: Literal["budget_exceeded", "insufficient_capacity", "provisional"]
    blockers: tuple[str, ...]


class Recommendation(Contract):
    use_case: UseCaseId
    method: RankingMethod
    weights_normalised: CriterionWeights | None
    ranked: tuple[RankedCandidate, ...]
    rejected: tuple[CandidateEvaluation, ...]
    explanation: str | None
    ranking_error: str | None
    warnings: tuple[str, ...]
    # `ranked` preserves the provisional planning comparison and its literal presets.
    # Full service admission still needs joint state and loaded SLA evidence.
    fleet_evaluated: bool = False
    fleet_options: tuple[FleetOption, ...] = ()
    fleet_blockers: tuple[str, ...] = ()
    evidence_backed_ranked: tuple[RankedCandidate, ...] = ()
    evidence_status: Literal["insufficient_evidence", "no_known_feasible_option"] = (
        "insufficient_evidence"
    )


class ScenarioResult(Contract):
    engine_parameters: EngineParameters | None = None
    catalog_fingerprint: str | None = None
    engine_version: str = "0.1.13"
    scenario: Scenario
    recommendation: Recommendation
    baselines: BaselineResult
    timeline: TimelineResult | None
    fx_rate: float
    fx_source_id: str
    fx_rate_date: IsoDate
    fx_is_override: bool
    sources: tuple[SourceEntry, ...]
    warnings: tuple[str, ...]
