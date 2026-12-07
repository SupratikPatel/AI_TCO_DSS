"""Catalog contracts (design.md § "Catalog contracts"). Collections are tuples (D-03)."""

from math import isclose
from typing import Annotated, Literal, Self

from pydantic import Field, field_validator, model_validator

from ai_tco_dss.domain.base import Contract, IsoDate, Money, Sourced, SourceTier
from ai_tco_dss.domain.benchmark_conditions import LOCAL_ARTIFACT_FIELDS, BenchmarkConditions
from ai_tco_dss.domain.enums import (
    AttentionMechanism,
    BenchmarkMetric,
    DeploymentMode,
    ElectricityTariffTier,
    EuEngineeringHub,
    HarnessType,
    InterconnectType,
    LicenseType,
    MemoryArchitecture,
    PrecisionFormat,
    PresetId,
    UseCaseId,
)
from ai_tco_dss.domain.scenario import CriterionWeights


class SourceEntry(Contract):
    source_id: str = Field(min_length=1)
    title: str = Field(min_length=1)
    url: str | None = None
    reference: str | None = None
    publisher: str = Field(min_length=1)
    tier: SourceTier

    @model_validator(mode="after")
    def _url_or_reference(self) -> Self:
        if not (self.url or "").strip() and not (self.reference or "").strip():
            raise ValueError("a source needs a non-empty url or reference")
        return self


class LifecycleClocks(Contract):
    software_support_years: Sourced[float]
    resale_value_retention_3yr: Sourced[float]
    cuda_or_rocm_status: Literal["active-flagship", "supported", "deprecated-legacy"]
    requires_nvidia_nim_license: bool = False
    warning_notes: str | None = None

    @field_validator("resale_value_retention_3yr")
    @classmethod
    def _retention_range(cls, value: Sourced[float]) -> Sourced[float]:
        if not 0.0 <= value.value <= 1.0:
            raise ValueError("resale_value_retention_3yr must be in [0, 1]")
        return value


class CablingKit(Contract):
    nodes: int = Field(ge=1, le=8)
    price: Money


class HardwareMemoryAlternative(Contract):
    """An evidenced memory configuration for a physical upper-bound comparison."""

    name: str
    advertised_memory_gb: Sourced[float]
    purchase_offer: Money
    purchase_market: str
    product_url: str = Field(pattern=r"^https://")


class HardwareSpec(Contract):
    id: str = Field(min_length=1)
    name: str
    vendor: str
    deployment_mode: DeploymentMode
    memory_architecture: MemoryArchitecture
    interconnect: InterconnectType
    supported_native_precisions: tuple[PrecisionFormat, ...]
    valid_node_counts: Sourced[tuple[int, ...]]
    modeled_node_counts: Sourced[tuple[Annotated[int, Field(ge=1, le=8)], ...]] | None = None
    gpus_per_unit: Sourced[int]
    advertised_memory_gb: Sourced[float]
    memory_alternative: HardwareMemoryAlternative | None = None
    shared_host_device_memory: Sourced[bool] | None = None
    os_reserved_memory_ratio: Sourced[float] | None = None
    tuned_max_usable_memory_gb: Sourced[float] | None = None
    linux_max_usable_memory_gb: Sourced[float] | None = None
    system_ram_offload_gb: Sourced[float] | None = None
    system_ram_total_installed_gb: Sourced[float] | None = None
    memory_bandwidth_gbs: Sourced[float]
    base_prefill_tps_at_32k: Sourced[float] | None = None
    prefill_tps_at_1m: Sourced[float] | None = None
    idle_watts: Sourced[float]
    load_watts: Sourced[float]
    street_price: Money
    msrp: Money | None = None
    datacenter_multiplier: Sourced[float]
    cabling_kits: tuple[CablingKit, ...] = ()
    lifecycle_clocks: LifecycleClocks

    @property
    def simulation_node_counts(self) -> tuple[int, ...]:
        return (self.modeled_node_counts or self.valid_node_counts).value


class PrecisionValue(Contract):
    precision: PrecisionFormat
    value: Sourced[float]


class TokenRates(Contract):
    input_per_1m: Money
    output_per_1m: Money
    cache_read_per_1m: Money


class LongPromptRates(Contract):
    above_input_tokens: Sourced[Annotated[int, Field(gt=0)]]
    rates: TokenRates | None


class ApiPrices(TokenRates):
    long_prompt: LongPromptRates | None = None

    def for_prompt(self, input_tokens: float) -> TokenRates | None:
        if self.long_prompt and input_tokens > self.long_prompt.above_input_tokens.value:
            return self.long_prompt.rates
        return self


class LocalArtifactProfile(Contract):
    precision: PrecisionFormat
    model_revision: str = Field(min_length=1)
    artifact_id: str = Field(min_length=1)
    artifact_revision: str = Field(min_length=1)
    quantization_pack: str = Field(min_length=1)
    pack_revision: str = Field(min_length=1)

    def matches(self, conditions: BenchmarkConditions | None) -> bool:
        return conditions is not None and all(
            getattr(self, name) == getattr(conditions, name) for name in LOCAL_ARTIFACT_FIELDS
        )


class LatentCacheGeometry(Contract):
    """Resident latent row dimensions, excluding indices and recurrent layers."""

    layers: int = Field(gt=0)
    rank: int = Field(gt=0)


class ModelSpec(Contract):
    id: str = Field(min_length=1)
    name: str
    family: str
    type: Literal["open-weights", "commercial-api"]
    license_type: LicenseType = LicenseType.APACHE_2
    architecture: Literal["dense", "moe"]
    attention_mechanism: AttentionMechanism = AttentionMechanism.STANDARD_MHA_GQA
    total_parameters_billions: Sourced[float] | None = None
    active_parameters_billions: Sourced[float] | None = None
    calibrated_weights_gb: tuple[PrecisionValue, ...] = ()
    local_artifacts: tuple[Sourced[LocalArtifactProfile], ...] = ()
    token_agreement_rates: tuple[PrecisionValue, ...] = ()
    num_layers: Sourced[int] | None = None
    latent_cache_geometry: Sourced[LatentCacheGeometry] | None = None
    active_kv_layer_ratio: Sourced[float] | None = None
    num_kv_heads: Sourced[int] | None = None
    head_dim: Sourced[int] | None = None
    max_context_length: Sourced[int]
    supports_builtin_mtp: bool = False
    open_weights_output_price_per_1m: Money | None = None
    api_prices: ApiPrices | None = None
    eu_pinned_endpoint: Sourced[bool] | None = None
    api_decode_tps: Sourced[float] | None = None
    api_ttft_s: Sourced[float] | None = None

    @model_validator(mode="after")
    def _api_fields(self) -> Self:
        if self.latent_cache_geometry is not None:
            if self.attention_mechanism != AttentionMechanism.MULTI_HEAD_LATENT:
                raise ValueError("latent cache geometry requires multi-head latent attention")
            if self.num_layers and self.latent_cache_geometry.value.layers > self.num_layers.value:
                raise ValueError("latent cache layer count exceeds the model layer count")
        if self.type == "commercial-api" and self.api_prices is None:
            raise ValueError("commercial-api models need api_prices")
        if self.type == "commercial-api" and self.local_artifacts:
            raise ValueError("local_artifacts are only allowed for open-weights models")
        artifact_keys = {
            (a.value.artifact_id, a.value.artifact_revision) for a in self.local_artifacts
        }
        if len(artifact_keys) != len(self.local_artifacts):
            raise ValueError("duplicate local artifact ID and revision")
        if self.type == "open-weights":
            for name in ("api_prices", "eu_pinned_endpoint"):
                if getattr(self, name) is not None:
                    raise ValueError(f"{name} is only allowed for commercial-api models")
        return self


class TaskEvaluationIdentity(Contract):
    evaluation_id: str = Field(min_length=1)
    evaluation_version: str = Field(min_length=1)
    harness: str = Field(min_length=1)


class TaskEvaluation(TaskEvaluationIdentity):
    """Run-linked task counts for a named evaluation and harness."""

    sample_count: int = Field(ge=1)
    repetitions: int = Field(ge=1)
    attempt_count: int = Field(ge=1)
    success_count: int = Field(ge=0)
    error_count: int = Field(ge=0)

    @model_validator(mode="after")
    def _counts_fit_attempts(self) -> Self:
        if self.success_count + self.error_count > self.attempt_count:
            raise ValueError("success_count + error_count cannot exceed attempt_count")
        if self.attempt_count > self.sample_count * self.repetitions:
            raise ValueError("attempt_count cannot exceed sample_count * repetitions")
        return self


class LoadedServiceRun(Contract):
    """One drained run, with client TTFT for successful requests and terminal outcomes."""

    run_id: str = Field(min_length=1)
    duration_seconds: float = Field(gt=0)
    successful_output_tokens: int = Field(ge=0)
    attempt_count: int = Field(ge=1)
    completion_count: int = Field(ge=0)
    error_count: int = Field(ge=0)
    median_decode_tps: float | None = Field(None, gt=0)
    p95_ttft_s: float | None = Field(None, ge=0)

    @model_validator(mode="after")
    def _outcomes(self) -> Self:
        if self.completion_count + self.error_count != self.attempt_count:
            raise ValueError("completion_count + error_count must equal attempt_count")
        if self.completion_count == 0 and (
            self.successful_output_tokens or self.median_decode_tps or self.p95_ttft_s is not None
        ):
            raise ValueError("successful output and timings require a successful completion")
        return self


class BenchmarkRecord(Contract):
    metric: BenchmarkMetric
    value: float
    model_id: str = Field(min_length=1)
    hardware_id: str | None = None
    precision: PrecisionFormat | None = None
    context_tokens: int | None = Field(default=None, ge=1)
    # Legacy context is retained for audit; it is never treated as a measured prompt.
    prompt_tokens: int | None = Field(default=None, ge=1)
    configured_context_tokens: int | None = Field(default=None, ge=1)
    conditions: BenchmarkConditions | None = None
    task_evaluation: TaskEvaluation | None = None
    loaded_service: LoadedServiceRun | None = None
    uncertainty_reasons: tuple[str, ...] = ()
    engine: str | None = None
    source_id: str = Field(min_length=1)
    tier: SourceTier
    accessed: IsoDate
    note: str | None = None

    @model_validator(mode="after")
    def _task_evaluation_identity(self) -> Self:
        if self.task_evaluation is None:
            return self
        if self.metric not in (BenchmarkMetric.TERMINAL_BENCH, BenchmarkMetric.SWE_BENCH):
            raise ValueError("task_evaluation is only valid for task-quality benchmark metrics")
        if self.conditions is None or self.conditions.artifact_id is None:
            raise ValueError("task_evaluation requires conditions.artifact_id")
        if self.conditions.artifact_revision is None:
            raise ValueError("task_evaluation requires conditions.artifact_revision")
        if self.conditions.quantization_pack and not self.conditions.pack_revision:
            raise ValueError("quantization pack task evidence requires pack_revision")
        return self

    @model_validator(mode="after")
    def _loaded_service_identity(self) -> Self:
        run = self.loaded_service
        if self.metric != BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS:
            if run is not None:
                raise ValueError("loaded_service requires the successful_output_tps metric")
            return self
        if run is None or self.conditions is None:
            raise ValueError("successful_output_tps requires a run and conditions")
        conditions = self.conditions
        endpoint = conditions.api_endpoint
        if endpoint is not None:
            if self.hardware_id is not None or self.precision is not None:
                raise ValueError("loaded API service cannot specify local hardware or precision")
            if endpoint.model_id != self.model_id:
                raise ValueError("conditions.api_endpoint.model_id must match model_id")
        else:
            if self.hardware_id is None:
                raise ValueError("loaded local service requires local hardware")
            for name in LOCAL_ARTIFACT_FIELDS:
                if getattr(conditions, name) is None:
                    raise ValueError(f"loaded_service requires conditions.{name}")
        if conditions.arrival is None or not conditions.arrival.is_declared:
            raise ValueError("loaded_service requires declared arrival conditions")
        occupied = conditions.occupied_context_tokens
        if (
            self.prompt_tokens is None
            or occupied is None
            or self.configured_context_tokens is None
            or not self.prompt_tokens <= occupied <= self.configured_context_tokens
        ):
            raise ValueError("loaded_service requires prompt <= occupied <= configured context")
        if self.tier in (SourceTier.ASSUMPTION, SourceTier.FORMULA):
            raise ValueError("loaded_service requires measured evidence")
        if not isclose(
            self.value, run.successful_output_tokens / run.duration_seconds, rel_tol=1e-6
        ):
            raise ValueError("value must equal successful output tokens / duration_seconds")
        return self


class RentalSpec(Contract):
    id: str = Field(min_length=1)
    name: str
    provider: str
    region: str
    gpu_hardware_id: str
    gpu_count: Sourced[int]
    system_ram_total_installed_gb: Sourced[float]
    monthly_price: Money
    setup_fee: Money


class ElectricityTariff(Contract):
    id: ElectricityTariffTier
    price_per_kwh: Money


class StaffingHub(Contract):
    id: EuEngineeringHub
    base_salary: Money
    employer_social_tax_pct: Sourced[float]
    recruiting_delay_months: Sourced[int]


class HarnessEntry(Contract):
    id: HarnessType
    scaffolding_tokens_per_turn: Sourced[int]


class UseCaseSpec(Contract):
    id: UseCaseId
    label: str
    matching_benchmark: BenchmarkMetric
    second_choice_benchmark: BenchmarkMetric | None = None
    quality_floor: Sourced[float]
    task_evaluation: TaskEvaluationIdentity | None = None


class PresetSpec(Contract):
    id: PresetId
    weights: CriterionWeights
    source_id: str = Field(min_length=1)
    tier: SourceTier
    accessed: IsoDate


class PopularityEntry(Contract):
    model_id: str
    value: float = Field(ge=0)


class PopularitySnapshot(Contract):
    snapshot_date: IsoDate
    source_id: str = Field(min_length=1)
    tier: SourceTier
    accessed: IsoDate
    entries: tuple[PopularityEntry, ...]


class SubscriptionPlan(Contract):
    id: str
    name: str
    price_per_seat_month: Money


class BaselineDefaults(Contract):
    plans: tuple[SubscriptionPlan, ...]
    default_plan_id: str
    gateway_fee_per_month: Money
    reference_api_model_id: str


class FxRate(Contract):
    eur_to_usd: float = Field(gt=0)
    rate_date: IsoDate
    source_id: str = Field(min_length=1)
    tier: SourceTier
    accessed: IsoDate


class Catalog(Contract):
    sources: tuple[SourceEntry, ...]
    hardware: tuple[HardwareSpec, ...]
    models: tuple[ModelSpec, ...]
    benchmarks: tuple[BenchmarkRecord, ...]
    rentals: tuple[RentalSpec, ...]
    tariffs: tuple[ElectricityTariff, ...]
    hubs: tuple[StaffingHub, ...]
    harnesses: tuple[HarnessEntry, ...]
    use_cases: tuple[UseCaseSpec, ...]
    presets: tuple[PresetSpec, ...]
    popularity: PopularitySnapshot
    baseline_defaults: BaselineDefaults
    fx: FxRate
    fx_active_rate: float = Field(gt=0)
    fx_is_override: bool
