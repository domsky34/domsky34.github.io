"""Offline DOMSKY proof suite. Synthetic fixture validation, not a live security audit."""
from __future__ import annotations

import argparse
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent


def utc(value: str) -> datetime:
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        raise ValueError("Timestamp must include a timezone")
    return parsed.astimezone(timezone.utc)


def load_json(path: Path):
    with path.open(encoding="utf-8") as file:
        return json.load(file)


def load_events(path: Path):
    with path.open(encoding="utf-8") as file:
        return [json.loads(line) for line in file if line.strip()]


def detect(events):
    """Five failures in five minutes; success following burst; unapproved group changes."""
    seen = set()
    normalized = []
    for event in events:
        if not all(isinstance(event.get(k), str) and event[k] for k in ("id", "time", "kind", "user", "source")):
            raise ValueError("Event missing required string fields")
        if event["id"] in seen:
            raise ValueError("Duplicate event ID")
        seen.add(event["id"])
        normalized.append((utc(event["time"]), event))
    failures = defaultdict(deque)
    alerts = []
    burst_active = set()
    window = timedelta(minutes=5)
    for t, e in sorted(normalized, key=lambda x: (x[0], x[1]["id"])):
        key = (e["user"], e["source"])
        recent = failures[key]
        while recent and t - recent[0][0] > window:
            recent.popleft()
        if len(recent) < 5:
            burst_active.discard(key)
        def alert(rule, ids, level):
            alerts.append({"rule": rule, "event_id": e["id"], "evidence_ids": ids, "level": level})
        if e["kind"] == "auth_failure":
            recent.append((t, e["id"]))
            if len(recent) >= 5 and key not in burst_active:
                alert("AUTH_BURST", [x[1] for x in recent], "review")
                burst_active.add(key)
        elif e["kind"] == "auth_success" and len(recent) >= 5:
            alert("SUCCESS_AFTER_BURST", [x[1] for x in recent] + [e["id"]], "high-review")
            recent.clear()
            burst_active.discard(key)
        elif e["kind"] == "privileged_group_add" and e.get("approved") is not True:
            alert("GROUP_CHANGE_REVIEW", [e["id"]], "high-review" if e.get("approved") is False else "review")
    return alerts


def audit_directory(doc):
    groups = doc["groups"]
    privileged = set(doc["privileged_groups"])
    if not privileged <= groups.keys() or any(parent not in groups for parents in groups.values() for parent in parents):
        raise ValueError("Unknown group reference")
    accounts = doc["accounts"]
    if len({a["id"] for a in accounts}) != len(accounts):
        raise ValueError("Duplicate account")
    results = []
    for account in accounts:
        if any(group not in groups for group in account["groups"]):
            raise ValueError("Unknown direct group")
        if not account["enabled"]:
            continue
        paths = []
        def visit(group, path, seen):
            if group in seen:
                return
            trail = path + [group]
            if group in privileged:
                paths.append(trail)
            for parent in groups[group]:
                visit(parent, trail, seen | {group})
        for group in account["groups"]:
            visit(group, [account["id"]], set())
        if paths and not account["approved_privilege"]:
            results.append({"rule": "UNAPPROVED_PRIVILEGE", "account": account["id"], "paths": paths})
        if account["days_inactive"] > 90:
            results.append({"rule": "STALE_ENABLED_ACCOUNT", "account": account["id"]})
    return results


def audit_cloud(doc):
    """Declarative fixture checks, not effective AWS permissions or compliance."""
    result = []
    for p in doc["profiles"]:
        for key in ("storage_public_access_block", "management_events_logged", "admin_mfa"):
            if not isinstance(p.get(key), bool):
                raise ValueError("Missing or nonboolean configuration: " + key)
        for key, rule in (
            ("storage_public_access_block", "PUBLIC_ACCESS_BLOCK_NOT_DECLARED"),
            ("management_events_logged", "MANAGEMENT_LOGGING_NOT_DECLARED"),
            ("admin_mfa", "ADMIN_MFA_NOT_DECLARED"),
        ):
            if not p[key]:
                result.append({"profile": p["id"], "rule": rule})
        if any("*" in action for action in p["identity_actions"]):
            result.append({"profile": p["id"], "rule": "WILDCARD_ACTION_REVIEW"})
    return result


def verify_evidence(manifest, root):
    """Read only explicitly named fixture files in the supplied evidence directory."""
    base = root.resolve()
    rows = []
    timeline = []
    names = set()
    for entry in manifest["files"]:
        name = entry["name"]
        expected = entry["sha256"]
        if not re.fullmatch(r"[a-zA-Z0-9_-]+\.log", name) or not re.fullmatch(r"[a-f0-9]{64}", expected) or name in names:
            raise ValueError("Invalid manifest entry")
        names.add(name)
        path = base / name
        if path.is_symlink() or path.resolve().parent != base:
            raise ValueError("Evidence must remain inside fixture directory")
        if not path.is_file():
            rows.append({"name": name, "status": "missing", "expected": expected})
            continue
        data = path.read_bytes()
        actual = hashlib.sha256(data).hexdigest()
        match = actual == expected
        rows.append({"name": name, "status": "match" if match else "mismatch", "expected": expected, "actual": actual})
        if match:
            for n, line in enumerate(data.decode("utf-8").splitlines(), 1):
                if not line:
                    continue
                stamp, _, message = line.partition(" ")
                timeline.append({"name": name, "line": n, "source_time": stamp, "utc": utc(stamp).isoformat(), "observation": message})
    return {"files": rows, "timeline": sorted(timeline, key=lambda x: (x["utc"], x["name"], x["line"]))}


def run(root=ROOT):
    events = load_events(root / "events.ndjson")
    return {
        "scope": "Offline synthetic fixtures only; no SIEM, directory, or cloud deployment tested",
        "soc": {"events": len(events), "alerts": detect(events)},
        "ad": {"findings": audit_directory(load_json(root / "directory.json"))},
        "cloud": {"findings": audit_cloud(load_json(root / "cloud.json"))},
        "dfir": verify_evidence(load_json(root / "manifest.json"), root / "evidence"),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="Optional path for JSON report")
    args = parser.parse_args()
    result = json.dumps(run(), indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.write_text(result, encoding="utf-8")
    else:
        print(result, end="")


if __name__ == "__main__":
    main()
