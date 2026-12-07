"""Synthetic client-event reconciliation for both arms of the Phase 6 comparison."""

import json
import subprocess
import sys

import pytest

from ai_tco_dss.services.request_trace import reconcile_request_trace

NS = 1_000_000_000


def _attempt(request_id, submit, first, end, output, *, status="completed", attempt=1):
    submit_fields = {
        "prompt_tokens": 127_500,
        "occupied_context_tokens": 128_000,
        "output_budget_tokens": 500,
    }
    events = [dict(event="submit", timestamp_ns=submit, **submit_fields)]
    if first is not None:
        events.append(dict(event="first_token", timestamp_ns=first))
    events.append(dict(event="terminal", timestamp_ns=end, status=status, output_tokens=output))
    return [dict(request_id=request_id, attempt=attempt, **event) for event in events]


def _lines(events, run_id="synthetic"):
    return [json.dumps(dict(run_id=run_id, **event)) for event in events]


def _burst():
    return [
        event
        for index, (ttft, output) in enumerate([(3, 500), (5, 400), (7, 300), (12, 200)])
        for event in _attempt(
            str(index), index * 1_000_000, index * 1_000_000 + ttft * NS, 16 * NS, output
        )
    ]


def test_spark_burst_counts_timeout_in_drain_but_excludes_its_tokens_and_ttft():
    events = _burst() + _attempt("4", 4_000_000, 18 * NS, 20 * NS, 90, status="timeout")
    summary = reconcile_request_trace(reversed(_lines(events, "synthetic-spark")))

    assert summary.value == 70
    assert summary.loaded_service.model_dump() == {
        "run_id": "synthetic-spark",
        "duration_seconds": 20,
        "successful_output_tokens": 1400,
        "attempt_count": 5,
        "completion_count": 4,
        "error_count": 1,
        "median_decode_tps": None,
        "p95_ttft_s": 12,
    }
    assert summary.timeout_count == 1
    assert summary.ttft_sample_count == 4


def test_api_retries_use_own_submission_time_and_keep_failed_attempts():
    events = _burst() + _attempt("4", 4_000_000, None, 17 * NS, 0, status="error")
    events += _attempt("4", 18 * NS, 22 * NS, 25 * NS, 500, attempt=2)
    summary = reconcile_request_trace(_lines(events, "synthetic-api"))

    assert summary.value == 76
    assert summary.loaded_service.duration_seconds == 25
    assert summary.loaded_service.successful_output_tokens == 1900
    assert summary.loaded_service.attempt_count == 6
    assert summary.loaded_service.completion_count == 5
    assert summary.loaded_service.error_count == 1
    assert summary.loaded_service.p95_ttft_s == 12
    assert summary.ttft_sample_count == 5
    assert summary.timeout_count == 0


@pytest.mark.parametrize("status", ["completed", "error", "timeout"])
def test_empty_ttft_cohort_is_unknown(status):
    summary = reconcile_request_trace(_lines(_attempt("a", 0, None, NS, 0, status=status)))

    assert summary.value == 0
    assert summary.loaded_service.completion_count == int(status == "completed")
    assert summary.loaded_service.error_count == int(status != "completed")
    assert summary.loaded_service.p95_ttft_s is None
    assert summary.ttft_sample_count == 0


def test_p95_uses_nearest_rank_and_preserves_subsecond_offsets():
    start = 9_000_000_000_000_000
    events = [
        event
        for count in range(1, 21)
        for event in _attempt(str(count), start, start + count, start + NS, 1)
    ]
    summary = reconcile_request_trace(_lines(events))
    assert summary.loaded_service.p95_ttft_s == 19 / NS
    assert summary.ttft_sample_count == 20


@pytest.mark.parametrize(
    ("change", "message"),
    [
        (lambda e: [*e, e[0]], "duplicate submit"),
        (lambda e: [*e, dict(e[-1], status="timeout")], "duplicate terminal"),
        (lambda e: e[:-1], "missing terminal"),
        (lambda e: e[1:], "missing submit"),
        (lambda e: [e[0], e[-1]], "missing first_token"),
        (lambda e: [*e[:-1], dict(e[-1], timestamp_ns=0)], "first_token outside"),
        (lambda e: [*e[:-1], dict(e[-1], output_tokens=501)], "output budget"),
        (lambda e: [dict(item, attempt=2) for item in e], "missing preceding attempt"),
        (lambda e: e + _attempt("a", NS, NS, 3 * NS, 1, attempt=2), "retry after completion"),
        (
            lambda e: [
                *e[:-1],
                dict(e[-1], status="error"),
                *_attempt("a", 0, NS, 2 * NS, 1, attempt=2),
            ],
            "retry before terminal",
        ),
    ],
)
def test_rejects_invalid_attempts(change, message):
    with pytest.raises(ValueError, match=message):
        reconcile_request_trace(_lines(change(_attempt("a", 0, NS, 2 * NS, 500))))


def test_mixed_run_ids_are_rejected():
    events = _attempt("a", 0, NS, 2 * NS, 500)
    with pytest.raises(ValueError, match="mixed run_id"):
        reconcile_request_trace(_lines(events[:1], "first") + _lines(events[1:], "second"))


@pytest.mark.parametrize("value", ["{", "[]", '{"event":"other"}'])
def test_invalid_jsonl_reports_line_number(value):
    with pytest.raises(ValueError, match="line 2"):
        reconcile_request_trace(["\n", value])


@pytest.mark.parametrize("timestamp", [True, "0", 0.0, -1])
def test_rejects_non_integer_or_negative_timestamp(timestamp):
    events = _attempt("a", timestamp, NS, 2 * NS, 500)
    with pytest.raises(ValueError, match=r"line 1.*timestamp_ns"):
        reconcile_request_trace(_lines(events))


def test_rejects_zero_duration():
    with pytest.raises(ValueError, match="positive duration"):
        reconcile_request_trace(_lines(_attempt("a", 0, 0, 0, 1)))


def test_cli_outputs_json_and_rejects_undrained_trace(tmp_path):
    trace = tmp_path / "trace.jsonl"
    command = [sys.executable, "-m", "ai_tco_dss.services.request_trace", str(trace)]
    events = _attempt("a", 0, NS, 2 * NS, 500)
    trace.write_text("\n".join(_lines(events)), encoding="utf-8")
    result = subprocess.run(command, capture_output=True, text=True, check=True)
    output = json.loads(result.stdout)
    assert output["metric"] == "successful_output_tps"
    assert output["value"] == 250
    assert output["loaded_service"]["p95_ttft_s"] == 1

    trace.write_text("\n".join(_lines(events[:-1])), encoding="utf-8")
    result = subprocess.run(command, capture_output=True, text=True, check=False)
    assert result.returncode == 2
    assert result.stdout == ""
    assert "missing terminal" in result.stderr
