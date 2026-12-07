"""Opt-in fleet resource bounds; separate from single-deployment recommendation contracts."""

from pydantic import Field, field_validator

from ai_tco_dss.domain.base import Contract, Money


class ReplicaCapacity(Contract):
    """Caller-established resource ceilings of one complete, workload-matched replica.

    Request slots mean simultaneous resident inference requests, not employee seats,
    workflow/session trees or a configured scheduler limit. Output TPS excludes input
    tokens and covers the complete replica, not each GPU or individual stream.
    The caller must establish these meanings; this contract cannot verify a source.
    """

    gpus_per_replica: int = Field(ge=1)
    request_slots: int | None = Field(default=None, ge=0)
    retained_session_slots: int | None = Field(default=None, ge=0)
    aggregate_output_tps: float | None = Field(default=None, ge=0)
    capacity_basis: str = Field(min_length=1)
    source_ids: tuple[str, ...] = Field(min_length=1)


class FleetSizingInput(Contract):
    capacity: ReplicaCapacity
    peak_concurrent_requests: int = Field(ge=0)
    retained_sessions: int = Field(ge=0)
    required_output_tps: float | None = Field(default=None, ge=0)
    spare_replicas: int = Field(ge=0)


class FleetSizingResult(Contract):
    replicas_for_peak: int | None
    replicas_for_retention: int | None
    replicas_for_output: int | None
    minimum_active_replicas_lower_bound: int | None
    total_replicas_lower_bound: int | None
    total_gpus_lower_bound: int | None
    unresolved: tuple[str, ...]
    impossible: tuple[str, ...]
    capacity_basis: str
    source_ids: tuple[str, ...]
    limitation: str


class FleetDeployment(Contract):
    """Caller-selected complete replicas for accounting; no placement/SLA verdict."""

    active_replicas: int = Field(ge=0)
    spare_replicas: int = Field(ge=0)
    gpus_per_replica: int = Field(ge=1)
    employee_seats: int = Field(ge=0)


class FleetCostInput(Contract):
    """Non-overlapping sourced budgets; explicit zero excludes a cost, None is unknown.

    Replica prices cover the complete replica, including all model-parallel GPUs.
    Monthly budgets must include the caller's applicable energy/rental/licenses,
    personnel and other costs. No existing TcoResult is multiplied automatically.
    """

    deployment: FleetDeployment
    replica_purchase: Money | None
    shared_setup: Money | None
    active_replica_monthly: Money | None
    spare_replica_monthly: Money | None
    shared_monthly: Money | None
    employee_monthly: Money | None

    @field_validator(
        "replica_purchase",
        "shared_setup",
        "active_replica_monthly",
        "spare_replica_monthly",
        "shared_monthly",
        "employee_monthly",
    )
    @classmethod
    def usd_only(cls, amount: Money | None) -> Money | None:
        if amount is not None and amount.currency != "USD":
            raise ValueError("fleet costs must already be converted to USD")
        return amount


class FleetCostComponent(Contract):
    name: str
    quantity: int = Field(ge=0)
    unit_cost: Money | None
    total_usd: float | None = Field(ge=0)


class FleetCostResult(Contract):
    components: tuple[FleetCostComponent, ...]
    one_time_usd: float | None = Field(ge=0)
    monthly_usd: float | None = Field(ge=0)
    cost_60m_usd: float | None = Field(ge=0)
    unresolved: tuple[str, ...]
    limitation: str
