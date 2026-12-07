"""Service_Layer request and output contracts (design.md § "Result contracts")."""

from typing import Literal

from pydantic import Field

from ai_tco_dss.domain.base import Contract, IsoDate
from ai_tco_dss.domain.enums import PrecisionFormat
from ai_tco_dss.domain.results import (
    BaselineResult,
    CandidateEvaluation,
    PerformanceResult,
    QualityScore,
    SizingResult,
    TimelineResult,
    WorkloadResult,
)
from ai_tco_dss.domain.scenario import Scenario


class ScenarioRequest(Contract):
    scenario: Scenario


class RecommendRequest(Contract):
    scenario: Scenario


class SizeRequest(Contract):
    scenario: Scenario
    hardware_id: str
    model_id: str
    precision: PrecisionFormat
    nodes: float = 1.0  # float so that non-integers reach the engine check (Req 18.7)


class MemoryFit(Contract):
    memory_pool: Literal["vram", "unified"]
    usable_memory_basis: str
    model_context_limit_tokens: int
    within_model_context: bool
    single_request_fits: bool
    peak_requests_fit: bool
    declared_peak_requests: int
    plotted_active_requests: int
    unmet_peak_requests: int
    retained_sessions: int
    device_weights_gb: float
    offloaded_weights_gb: float
    weight_offload_budget_gb: float | None
    host_ram_budget_gb: float | None
    memory_only_hardware: bool


class SizeResult(Contract):
    sizing: SizingResult
    performance: PerformanceResult | None
    workload: WorkloadResult
    aa_index_v5: QualityScore | None
    memory_fit: MemoryFit


class SizePairings(Contract):
    items: tuple[SizeResult, ...]


class TcoRequest(Contract):
    scenario: Scenario
    candidate_id: str


class TcoProjection(Contract):
    candidate: CandidateEvaluation
    timeline: TimelineResult | None
    baselines: BaselineResult


class CatalogItem(Contract):
    id: str
    label: str


class FxInfo(Contract):
    rate: float = Field(gt=0)
    source_id: str
    rate_date: IsoDate
    is_override: bool


class CatalogOverview(Contract):
    counts: tuple[tuple[str, int], ...]
    hardware: tuple[CatalogItem, ...]
    models: tuple[CatalogItem, ...]
    use_cases: tuple[CatalogItem, ...]
    presets: tuple[CatalogItem, ...]
    hubs: tuple[CatalogItem, ...]
    tariffs: tuple[CatalogItem, ...]
    default_active_users: int
    fx: FxInfo


class DisplaySettings(Contract):
    currency: Literal["USD", "EUR"] = "USD"
    fx_rate: float = Field(gt=0)
