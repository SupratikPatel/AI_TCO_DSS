"""Reconcile one drained client request trace without accessing a service or catalog."""

import argparse
from collections.abc import Iterable, Sequence
from pathlib import Path
from typing import Annotated, Literal

from pydantic import Field, TypeAdapter, ValidationError

from ai_tco_dss.domain.base import Contract
from ai_tco_dss.domain.catalog import LoadedServiceRun
from ai_tco_dss.domain.enums import BenchmarkMetric

_NS_PER_SECOND = 1_000_000_000
_Count = Annotated[int, Field(ge=0, le=2**63 - 1)]
_PositiveCount = Annotated[int, Field(gt=0, le=2**63 - 1)]


class _ClientEvent(Contract):
    run_id: str = Field(min_length=1, pattern=r"\S")
    request_id: str = Field(min_length=1, pattern=r"\S")
    attempt: _PositiveCount
    timestamp_ns: _Count


class _Submit(_ClientEvent):
    event: Literal["submit"]
    prompt_tokens: _PositiveCount
    occupied_context_tokens: _PositiveCount
    output_budget_tokens: _PositiveCount


class _FirstToken(_ClientEvent):
    event: Literal["first_token"]


class _Terminal(_ClientEvent):
    event: Literal["terminal"]
    status: Literal["completed", "error", "timeout"]
    output_tokens: _Count


type _Event = _Submit | _FirstToken | _Terminal
_EVENT = TypeAdapter(Annotated[_Submit | _FirstToken | _Terminal, Field(discriminator="event")])


class TraceSummary(Contract):
    """Benchmark arithmetic plus the size of the timing cohort and timeout subset."""

    metric: Literal[BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS] = BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS
    value: float
    loaded_service: LoadedServiceRun
    ttft_sample_count: int
    timeout_count: int


def reconcile_request_trace(lines: Iterable[str]) -> TraceSummary:
    """Derive one run from UTF-8 JSONL text with distinct client attempt events."""
    run_id = None
    attempts: dict[tuple[str, int], dict[str, _Event]] = {}
    for line_number, line in enumerate(lines, start=1):
        if not line.strip():
            continue
        try:
            event = _EVENT.validate_json(line, strict=True)
        except ValidationError as exc:
            error = exc.errors(include_input=False)[0]
            field = ".".join(map(str, error["loc"])) or "event"
            raise ValueError(f"line {line_number} ({field}): {error['msg']}") from exc
        if run_id is None:
            run_id = event.run_id
        if event.run_id != run_id:
            raise ValueError(f"line {line_number}: mixed run_id values")
        events = attempts.setdefault((event.request_id, event.attempt), {})
        if event.event in events:
            raise ValueError(f"line {line_number}: duplicate {event.event} for an attempt")
        events[event.event] = event
    if run_id is None:
        raise ValueError("trace has no request events")

    submits, terminals, ttft_ns = [], [], []
    completions = successful_tokens = timeouts = 0
    for (request_id, number), events in sorted(attempts.items()):
        label = f"request {request_id!r} attempt {number}"
        submit, terminal, first = (
            events.get("submit"),
            events.get("terminal"),
            events.get("first_token"),
        )
        if not isinstance(submit, _Submit):
            raise ValueError(f"{label}: missing submit")
        if not isinstance(terminal, _Terminal):
            raise ValueError(f"{label}: missing terminal")
        if terminal.timestamp_ns < submit.timestamp_ns:
            raise ValueError(f"{label}: terminal before submit")
        if isinstance(first, _FirstToken) and not (
            submit.timestamp_ns <= first.timestamp_ns <= terminal.timestamp_ns
        ):
            raise ValueError(f"{label}: first_token outside attempt window")
        if submit.prompt_tokens > submit.occupied_context_tokens:
            raise ValueError(f"{label}: prompt exceeds occupied context")
        if terminal.output_tokens > submit.output_budget_tokens:
            raise ValueError(f"{label}: output exceeds output budget")
        if number > 1:
            preceding = attempts.get((request_id, number - 1), {}).get("terminal")
            if not isinstance(preceding, _Terminal):
                raise ValueError(f"{label}: missing preceding attempt")
            if preceding.status == "completed":
                raise ValueError(f"{label}: retry after completion")
            if submit.timestamp_ns < preceding.timestamp_ns:
                raise ValueError(f"{label}: retry before terminal of preceding attempt")

        submits.append(submit.timestamp_ns)
        terminals.append(terminal.timestamp_ns)
        timeouts += terminal.status == "timeout"
        if terminal.status == "completed":
            completions += 1
            successful_tokens += terminal.output_tokens
            if terminal.output_tokens > 0:
                if not isinstance(first, _FirstToken):
                    raise ValueError(f"{label}: missing first_token for a nonempty completion")
                ttft_ns.append(first.timestamp_ns - submit.timestamp_ns)
            elif first is not None:
                raise ValueError(f"{label}: first_token with zero completed output tokens")

    duration_ns = max(terminals) - min(submits)
    if duration_ns <= 0:
        raise ValueError("drained run must have a positive duration")
    duration_seconds = duration_ns / _NS_PER_SECOND
    # Nearest-rank p95, using integer arithmetic for ceil(95 * n / 100).
    rank = (95 * len(ttft_ns) + 99) // 100
    p95_ttft_s = sorted(ttft_ns)[rank - 1] / _NS_PER_SECOND if rank else None
    return TraceSummary(
        value=successful_tokens / duration_seconds,
        loaded_service=LoadedServiceRun(
            run_id=run_id,
            duration_seconds=duration_seconds,
            successful_output_tokens=successful_tokens,
            attempt_count=len(attempts),
            completion_count=completions,
            error_count=len(attempts) - completions,
            p95_ttft_s=p95_ttft_s,
        ),
        ttft_sample_count=len(ttft_ns),
        timeout_count=timeouts,
    )


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("trace", type=Path, help="UTF-8 JSONL file for one measured run")
    args = parser.parse_args(argv)
    try:
        with args.trace.open(encoding="utf-8-sig") as trace:
            summary = reconcile_request_trace(trace)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    print(summary.model_dump_json(indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
