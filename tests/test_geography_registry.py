"""Tests for the national geography registry validator."""

from __future__ import annotations

import copy
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "geography"))

from validate_registry import validate_registry  # noqa: E402


class GeographyRegistryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        registry_path = ROOT / "data/geography/registry/cuba.json"
        sources_path = ROOT / "data/geography/registry/sources.json"
        cls.registry = json.loads(registry_path.read_text(encoding="utf-8"))
        cls.sources = json.loads(sources_path.read_text(encoding="utf-8"))

    def test_seed_registry_is_valid(self) -> None:
        self.assertEqual(validate_registry(self.registry, self.sources), [])

    def test_implementation_cannot_start_before_research_approval(self) -> None:
        registry = copy.deepcopy(self.registry)
        boyeros = next(item for item in registry["entities"] if item["id"] == "CU-MUN-BOYEROS")
        boyeros["workflow"]["implementation_status"] = "in_progress"
        errors = validate_registry(registry, self.sources)
        self.assertTrue(any("implementation cannot start before" in error for error in errors))

    def test_special_municipality_must_not_be_assigned_to_a_province(self) -> None:
        registry = copy.deepcopy(self.registry)
        isla = next(
            item for item in registry["entities"]
            if item["id"] == "CU-MUN-ISLA-DE-LA-JUVENTUD"
        )
        isla["parent_id"] = "CU-PROV-LA-HABANA"
        errors = validate_registry(registry, self.sources)
        self.assertTrue(any("special municipality must be directly parented" in error for error in errors))

    def test_approval_requires_passed_post_implementation_audit(self) -> None:
        registry = copy.deepcopy(self.registry)
        boyeros = next(item for item in registry["entities"] if item["id"] == "CU-MUN-BOYEROS")
        boyeros["workflow"]["approval_status"] = "approved"
        errors = validate_registry(registry, self.sources)
        self.assertTrue(any("approval requires audit_status=passed" in error for error in errors))

    def test_unknown_source_reference_is_rejected(self) -> None:
        registry = copy.deepcopy(self.registry)
        boyeros = next(item for item in registry["entities"] if item["id"] == "CU-MUN-BOYEROS")
        boyeros["source_ids"] = ["SOURCE-THAT-DOES-NOT-EXIST"]
        errors = validate_registry(registry, self.sources)
        self.assertTrue(any("unknown source_id" in error for error in errors))

    def test_wajay_is_a_popular_council_under_boyeros(self) -> None:
        wajay = next(item for item in self.registry["entities"] if item["id"] == "CU-CP-WAJAY")
        parent = next(item for item in self.registry["entities"] if item["id"] == wajay["parent_id"])
        self.assertEqual(wajay["entity_type"], "popular_council")
        self.assertEqual(parent["name"], "Boyeros")
        self.assertEqual(parent["entity_type"], "municipality")
        self.assertEqual(wajay["workflow"]["research_status"], "in_progress")
        self.assertEqual(wajay["workflow"]["implementation_status"], "not_started")

    def test_popular_council_must_not_be_attached_directly_to_a_province(self) -> None:
        registry = copy.deepcopy(self.registry)
        wajay = next(item for item in registry["entities"] if item["id"] == "CU-CP-WAJAY")
        wajay["parent_id"] = "CU-PROV-LA-HABANA"
        errors = validate_registry(registry, self.sources)
        self.assertTrue(any("popular council must be parented by a municipality" in error for error in errors))


if __name__ == "__main__":
    unittest.main()