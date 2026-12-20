import copy
import hashlib
import json
from pathlib import Path
import shutil
import tempfile
import unittest

from audit import ROOT, audit_cloud, audit_directory, detect, load_events, load_json, run, utc, verify_evidence


class Suite(unittest.TestCase):
    def setUp(self):
        self.events = load_events(ROOT / "events.ndjson")
        self.directory = load_json(ROOT / "directory.json")
        self.cloud = load_json(ROOT / "cloud.json")
        self.manifest = load_json(ROOT / "manifest.json")

    def test_soc_exact_alerts(self):
        self.assertEqual([(x["rule"], x["event_id"]) for x in detect(self.events)], [
            ("AUTH_BURST", "a4"), ("SUCCESS_AFTER_BURST", "a5"),
            ("GROUP_CHANGE_REVIEW", "c1"), ("GROUP_CHANGE_REVIEW", "c3")])

    def test_soc_benign_events(self):
        self.assertEqual(detect([x for x in self.events if x["id"] in {"b1","b2","c2","d1","d2"}]), [])

    def test_soc_sorted_independent_input_order(self):
        self.assertEqual(detect(self.events), detect(list(reversed(self.events))))

    def test_soc_duplicate_rejected(self):
        with self.assertRaises(ValueError):
            detect(self.events + [self.events[0]])

    def test_soc_invalid_timestamp_rejected(self):
        e = dict(self.events[0], time="2026-01-15T08:00:00")
        with self.assertRaises(ValueError):
            detect([e])

    def test_soc_window_expiration(self):
        subset = [dict(x) for x in self.events[:5]]
        subset[-1]["time"] = "2026-01-15T08:05:01Z"
        self.assertEqual(detect(subset), [])

    def test_soc_window_boundary(self):
        subset = [dict(x) for x in self.events[:5]]
        subset[-1]["time"] = "2026-01-15T08:05:00Z"
        self.assertEqual(len(detect(subset)), 1)

    def test_soc_separate_sources(self):
        subset = [dict(x) for x in self.events[:5]]
        subset[-1]["source"] = "192.0.2.55"
        self.assertEqual(detect(subset), [])

    def test_ad_indirect_path(self):
        findings = audit_directory(self.directory)
        self.assertEqual(findings[0]["paths"], [["DEMO-SUPPORT", "Operations", "Support-L2", "Domain Admins"]])

    def test_ad_expected_findings(self):
        self.assertEqual([(x["rule"], x["account"]) for x in audit_directory(self.directory)], [
            ("UNAPPROVED_PRIVILEGE","DEMO-SUPPORT"), ("STALE_ENABLED_ACCOUNT","DEMO-LEGACY")])

    def test_ad_cycle_terminates(self):
        doc = copy.deepcopy(self.directory)
        doc["groups"]["Support-L2"].append("Operations")
        self.assertEqual(audit_directory(doc), audit_directory(self.directory))

    def test_ad_unknown_group_rejected(self):
        doc = copy.deepcopy(self.directory)
        doc["accounts"][0]["groups"] = ["Not-A-Group"]
        with self.assertRaises(ValueError):
            audit_directory(doc)

    def test_ad_remediation(self):
        doc = copy.deepcopy(self.directory)
        doc["accounts"][1]["groups"] = ["Users"]
        doc["accounts"][2]["enabled"] = False
        self.assertEqual(audit_directory(doc), [])

    def test_cloud_expected_findings(self):
        self.assertEqual([x["rule"] for x in audit_cloud(self.cloud)], [
            "PUBLIC_ACCESS_BLOCK_NOT_DECLARED", "MANAGEMENT_LOGGING_NOT_DECLARED", "WILDCARD_ACTION_REVIEW"])

    def test_cloud_reference_no_findings(self):
        self.assertEqual(audit_cloud({"profiles":[self.cloud["profiles"][0]]}), [])

    def test_cloud_missing_field_rejected(self):
        doc = copy.deepcopy(self.cloud)
        del doc["profiles"][0]["admin_mfa"]
        with self.assertRaises(ValueError):
            audit_cloud(doc)

    def test_dfir_exact_hashes_and_utc(self):
        result = verify_evidence(self.manifest, ROOT / "evidence")
        self.assertTrue(all(x["status"] == "match" for x in result["files"]))
        self.assertEqual(len(result["timeline"]), 5)
        self.assertEqual(result["timeline"][2]["utc"], "2026-01-15T08:17:12+00:00")
        self.assertEqual(utc("2026-01-15T09:17:12+01:00"), utc("2026-01-15T08:17:12Z"))

    def test_dfir_tamper_excludes_artifact(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for path in (ROOT / "evidence").glob("*.log"):
                shutil.copyfile(path, root / path.name)
            with (root / "endpoint-demo.log").open("ab") as file:
                file.write(b"alteration-demo\n")
            result = verify_evidence(self.manifest, root)
            self.assertEqual([x["name"] for x in result["files"] if x["status"] == "mismatch"], ["endpoint-demo.log"])
            self.assertEqual(len(result["timeline"]), 3)

    def test_dfir_missing_excludes_artifact(self):
        with tempfile.TemporaryDirectory() as tmp:
            result = verify_evidence(self.manifest, Path(tmp))
            self.assertTrue(all(x["status"] == "missing" for x in result["files"]))
            self.assertFalse(result["timeline"])

    def test_dfir_path_traversal_rejected(self):
        manifest = {"files":[{"name":"../demo.log","sha256":"0"*64}]}
        with self.assertRaises(ValueError):
            verify_evidence(manifest, ROOT / "evidence")

    def test_dfir_symlink_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "auth-demo.log").symlink_to(ROOT / "evidence" / "auth-demo.log")
            with self.assertRaises(ValueError):
                verify_evidence(self.manifest, root)

    def test_report_reproducible(self):
        self.assertEqual(run(), load_json(ROOT / "results.json"))


if __name__ == "__main__":
    unittest.main()
