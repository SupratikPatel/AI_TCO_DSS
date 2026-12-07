"""Phase 4 bounded contract: task evidence must be tied to an exact artifact."""

import pytest
from pydantic import ValidationError

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.decision import generate_candidates
from ai_tco_dss.decision.quality import measured_quality
from ai_tco_dss.domain import (
    BenchmarkMetric,
    BenchmarkRecord,
    CandidateInput,
    QualityScore,
    TaskEvaluation,
    ValueOrigin,
)
from ai_tco_dss.settings import load_engine_parameters


def _task_record(**updates: object) -> BenchmarkRecord:
    base = next(
        record
        for record in get_default_repository().catalog().benchmarks
        if record.metric == BenchmarkMetric.SWE_BENCH
    )
    fields = base.model_dump()
    fields.update(
        {
            "conditions": {
                "artifact_id": "synthetic-flash-next-gguf-q4-k-m",
                "artifact_revision": "sha256:pack-revision-1",
                "model_revision": "revision-27",
                "quantization_pack": "GGUF Q4_K_M",
                "pack_revision": "sha256:pack-revision-1",
            },
            "task_evaluation": {
                "evaluation_id": "swe-bench-pro",
                "evaluation_version": "1.0",
                "harness": "official-harness",
                "sample_count": 731,
                "repetitions": 1,
                "attempt_count": 731,
                "success_count": 400,
                "error_count": 12,
            },
            "value": 54.72,
        }
    )
    fields.update(updates)
    return BenchmarkRecord.model_validate(fields)


def test_task_evidence_round_trips_artifact_and_evaluation_identity() -> None:
    record = _task_record()
    restored = BenchmarkRecord.model_validate_json(record.model_dump_json())
    assert restored.conditions.artifact_id == "synthetic-flash-next-gguf-q4-k-m"
    assert restored.conditions.pack_revision == "sha256:pack-revision-1"
    assert restored.task_evaluation.evaluation_id == "swe-bench-pro"
    assert restored.task_evaluation.success_count == 400


@pytest.mark.parametrize(
    "changes, message",
    [
        ({"conditions": None}, "conditions.artifact_id"),
        ({"conditions": {"artifact_id": "pack"}}, "artifact_revision"),
        ({"metric": BenchmarkMetric.AA_INDEX_V5}, "task-quality benchmark metrics"),
    ],
)
def test_task_evidence_rejects_missing_identity_or_non_task_metric(
    changes: dict[str, object], message: str
) -> None:
    with pytest.raises(ValidationError, match=message):
        _task_record(**changes)


def test_task_attempt_counts_cannot_exceed_declared_repetitions() -> None:
    with pytest.raises(ValidationError, match="attempt_count"):
        TaskEvaluation(
            evaluation_id="suite",
            evaluation_version="1",
            harness="harness",
            sample_count=10,
            repetitions=1,
            attempt_count=11,
            success_count=10,
            error_count=0,
        )


def test_exact_artifact_quality_scope_requires_all_identity_fields() -> None:
    with pytest.raises(ValidationError, match="artifact and evaluation identity"):
        QualityScore(
            value=50,
            benchmark=BenchmarkMetric.SWE_BENCH,
            origin=ValueOrigin(origin="measured", source_ids=("test",)),
            fallback_note=None,
            evidence_scope="exact_artifact_task",
        )


def test_exact_artifact_observation_is_not_resolved_as_model_reference_quality() -> None:
    catalog = get_default_repository().catalog()
    exact = _task_record(model_id="qwen-3-8-flash-next")
    augmented = catalog.model_copy(update={"benchmarks": (*catalog.benchmarks, exact)})
    resolved = measured_quality(
        augmented,
        "qwen-3-8-flash-next",
        BenchmarkMetric.SWE_BENCH,
        load_engine_parameters(),
    )
    assert resolved is not None
    assert resolved.value == 62.5
    assert resolved.evidence_scope == "model_reference"


def test_candidate_matches_pinned_pack_and_exact_suite_without_changing_planning_score():
    catalog = get_default_repository().catalog()
    scenario = default_scenario()
    record = _task_record(model_id="qwen-3-8-flash-next", precision="INT4")
    identity = record.conditions.model_dump(exclude_none=True)
    model = next(m for m in catalog.models if m.id == record.model_id)
    model = type(model).model_validate(
        {
            **model.model_dump(),
            "local_artifacts": [
                {
                    "value": {**identity, "precision": "INT4"},
                    "source_id": record.source_id,
                    "tier": record.tier,
                    "accessed": record.accessed,
                }
            ],
        }
    )
    use_case = next(u for u in catalog.use_cases if u.id == scenario.decision.use_case)
    use_case = type(use_case).model_validate(
        {
            **use_case.model_dump(),
            "matching_benchmark": "swe_bench",
            "task_evaluation": {
                "evaluation_id": "swe-bench-pro",
                "evaluation_version": "1.0",
                "harness": "official-harness",
            },
        }
    )
    mismatches = tuple(
        record.model_copy(
            update={
                "task_evaluation": record.task_evaluation.model_copy(update=changes),
                "value": 99,
                "accessed": record.accessed.replace(year=2027),
            }
        )
        for changes in (
            {"evaluation_id": "other-suite"},
            {"evaluation_version": "2.0"},
            {"harness": "other-harness"},
        )
    )
    catalog = catalog.model_copy(
        update={
            "models": (model,),
            "use_cases": (use_case,),
            "benchmarks": (*catalog.benchmarks, *mismatches, record),
            "rentals": (),
        }
    )
    scenario = scenario.model_copy(
        update={
            "sizing": scenario.sizing.model_copy(update={"benchmark_conditions": record.conditions})
        }
    )
    result = generate_candidates(
        CandidateInput(catalog=catalog, scenario=scenario), load_engine_parameters()
    )
    int4 = next(c for c in result.candidates if c.precision == "INT4")
    int2 = next(c for c in result.candidates if c.precision == "INT2")
    assert int4.artifact_task_evidence == record
    assert int4.artifact.value.artifact_revision == record.conditions.artifact_revision
    assert int2.artifact_task_evidence is None
    assert int4.quality == int2.quality
    assert int4.quality.value == 62.5
