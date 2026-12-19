"""Record isolated fixture traces and copy policy metrics. See README for environment."""

import json
import sys
from pathlib import Path
from time import perf_counter_ns, time_ns
from unittest.mock import patch

from fastapi.testclient import TestClient

gateway = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(gateway / "backend"))
from app.api.gateway import create_app  # noqa: E402


def capture():
    app = create_app(
        "sqlite:///:memory:", mode="fixture", chaos=True, tenants={"demo": {"name": "demo", "admin": True}}
    )
    # Windows 3.12 wall clock can quantize a whole cache hit to 0 ms.
    # Keep the UTC epoch, measure actual elapsed time on the performance clock.
    base = time_ns() - perf_counter_ns()
    with (
        patch("opentelemetry.sdk.trace.time_ns", lambda: base + perf_counter_ns()),
        TestClient(app, headers={"X-API-Key": "demo"}) as client,
    ):
        for state in ["normal", "cached", "outage"]:
            if state == "outage":
                client.post("/api/v1/config", json={"tier": "fast", "fault": "503"}).raise_for_status()
            response = client.post(
                "/v1/chat/completions",
                headers={"X-Cache-Bypass": "true" if state == "outage" else "false"},
                json={
                    "model": "static_fast",
                    "messages": [{"role": "user", "content": "What is 15% of 200?"}],
                },
            )
            response.raise_for_status()
            tid = response.headers["x-gateway-trace-id"]
            trace = client.get("/api/v1/traces/" + tid).raise_for_status().json()
            assert trace["output"] == "30"
            calls = sum(s["name"] == "upstream.invoke" for s in trace["spans"])
            assert calls == {"normal": 1, "cached": 0, "outage": 3}[state]
            yield {
                "scenario": state,
                "tier": trace["tier"],
                "cache": trace["cache"],
                "spans": [
                    {"stage": s["name"], "ms": round(s["duration_ms"], 4), "start": round(s["start_ms"], 4)}
                    for s in trace["spans"]
                ],
            }


if __name__ == "__main__":
    reports = gateway / "reports"
    summary = json.loads((reports / "pareto_benchmark.json").read_bytes())
    rows = [json.loads(line) for line in (reports / "decisions.jsonl").read_bytes().splitlines()]
    policies = []
    for item in summary["policies"]:
        group = [d for d in rows if d["policy"] == item["policy"]]
        assert len(group) == 76 and len({d["id"] for d in group}) == 76
        counts = {
            kind: sum(d["passed"] for d in group if d["id"].startswith(kind + "-"))
            for kind in ["json", "code", "math"]
        }
        assert abs(sum(counts.values()) / 76 - item["model_accuracy"]) < 1e-9
        policies.append(
            {
                "id": item["policy"],
                **counts,
                "p50": item["p50_ms"],
                "p95": item["p95_ms"],
                "usd": item["usd_per_1k"],
            }
        )
    output = {"policies": policies, "traces": list(capture())}
    (Path(__file__).resolve().parents[1] / "src/data/strata.json").write_text(
        json.dumps(output, indent=2) + "\n", encoding="utf8"
    )
