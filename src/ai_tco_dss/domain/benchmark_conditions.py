"""Execution facts shared by observed benchmarks and requested deployments.

Unknown facts stay null. Zero host RAM explicitly denotes unified/device-only memory.
All observation fields inherit their BenchmarkRecord's source, tier and access date.
"""

from typing import Literal

from pydantic import Field, model_validator

from ai_tco_dss.domain.base import Contract
from ai_tco_dss.domain.enums import GatewayType, PrecisionFormat, SpeculativeMode

ARTIFACT_ID_FIELDS = ("artifact_id", "artifact_revision")
PACK_ID_FIELDS = ("quantization_pack", "pack_revision")
LOCAL_ARTIFACT_FIELDS = (*ARTIFACT_ID_FIELDS, *PACK_ID_FIELDS, "model_revision")


class ArrivalPattern(Contract):
    """Declared load descriptors; monthly demand does not imply any arrival process."""

    requests_per_second: float | None = Field(None, gt=0)
    burst_requests: int | None = Field(None, ge=1)
    burst_window_seconds: float | None = Field(None, gt=0)
    trace_reference: str | None = Field(None, min_length=1)

    @model_validator(mode="after")
    def complete_burst(self) -> "ArrivalPattern":
        if (self.burst_requests is None) != (self.burst_window_seconds is None):
            raise ValueError("burst_requests and burst_window_seconds must be supplied together")
        return self

    @property
    def is_declared(self) -> bool:
        return any((self.requests_per_second, self.burst_requests, self.trace_reference))


class ApiEndpointIdentity(Contract):
    """Identity of a served model on a specific provider route and service tier."""

    model_id: str = Field(min_length=1)
    provider: str = Field(min_length=1)
    endpoint_id: str = Field(min_length=1)
    revision: str = Field(min_length=1)
    region: str = Field(min_length=1)
    route: Literal["global", "eu-pinned"]
    service_tier: str = Field(min_length=1)
    gateway_type: GatewayType


class BenchmarkConditions(Contract):
    nodes: int | None = Field(None, ge=1)
    accelerator_memory_gb: float | None = Field(None, gt=0)
    system_ram_gb: float | None = Field(None, ge=0)
    runtime: str | None = Field(None, min_length=1)
    runtime_version: str | None = Field(None, min_length=1)
    model_revision: str | None = Field(None, min_length=1)
    # Exact local artifact used by this observation.
    # These are deliberately separate from the model family and generic precision.
    artifact_id: str | None = Field(None, min_length=1)
    artifact_revision: str | None = Field(None, min_length=1)
    quantization_pack: str | None = Field(None, min_length=1)
    pack_revision: str | None = Field(None, min_length=1)
    quantization: str | None = Field(None, min_length=1)
    kv_precision: PrecisionFormat | None = None
    optimized_backend: bool | None = None
    prompt_cache_hit_rate: float | None = Field(None, ge=0, le=1)
    speculative_mode: SpeculativeMode | None = None
    speculative_config: str | None = Field(None, min_length=1)
    concurrency: int | None = Field(None, ge=1)
    protocol: str | None = Field(None, min_length=1)
    cache_state: str | None = Field(None, min_length=1)
    residency: Literal["resident", "offload"] | None = None
    output_tokens: int | None = Field(None, ge=1)
    occupied_context_tokens: int | None = Field(None, ge=1)
    arrival: ArrivalPattern | None = None
    api_endpoint: ApiEndpointIdentity | None = None

    def missing_fields(self) -> tuple[str, ...]:
        return tuple(name for name in type(self).model_fields if getattr(self, name) is None)
