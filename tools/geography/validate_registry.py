#!/usr/bin/env python3
"""Validate Cuba Virtual's national territorial registry without third-party packages."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_REGISTRY = ROOT / "data/geography/registry/cuba.json"
DEFAULT_SOURCES = ROOT / "data/geography/registry/sources.json"

ENTITY_TYPES = {
    "country",
    "province",
    "municipality",
    "special_municipality",
    "administrative_district",
    "popular_council",
    "locality",
    "neighborhood",
    "reparto",
    "game_sector",
    "street",
    "block",
    "building",
    "poi",
}
RESEARCH_STATES = {
    "not_started",
    "registered",
    "in_progress",
    "ready_for_implementation",
    "blocked",
}
IMPLEMENTATION_STATES = {"not_started", "in_progress", "completed"}
AUDIT_STATES = {"not_started", "in_progress", "passed", "failed"}
APPROVAL_STATES = {"not_approved", "approved"}


def validate_registry(registry: dict[str, Any], sources_doc: dict[str, Any]) -> list[str]:
    errors: list[str] = []
    entities = registry.get("entities")
    sources = sources_doc.get("sources")

    if not isinstance(entities, list):
        return ["registry.entities must be an array"]
    if not isinstance(sources, list):
        return ["sources.sources must be an array"]

    source_ids = [item.get("id") for item in sources if isinstance(item, dict)]
    source_id_set = set(source_ids)
    if len(source_ids) != len(source_id_set):
        errors.append("sources contains duplicate IDs")

    entity_ids = [item.get("id") for item in entities if isinstance(item, dict)]
    if len(entity_ids) != len(set(entity_ids)):
        errors.append("entities contains duplicate IDs")

    by_id = {
        item.get("id"): item
        for item in entities
        if isinstance(item, dict) and isinstance(item.get("id"), str)
    }

    country_id = registry.get("country_id")
    country = by_id.get(country_id)
    if country is None:
        errors.append(f"country_id {country_id!r} does not identify an entity")
    elif country.get("entity_type") != "country" or country.get("parent_id") is not None:
        errors.append("the country entity must have entity_type=country and parent_id=null")

    for entity in entities:
        if not isinstance(entity, dict):
            errors.append("every entity must be an object")
            continue

        entity_id = entity.get("id", "<missing-id>")
        name = entity.get("name")
        kind = entity.get("entity_type")
        parent_id = entity.get("parent_id")

        if not isinstance(entity.get("id"), str) or not entity.get("id"):
            errors.append(f"{entity_id}: missing or invalid id")
        if not isinstance(name, str) or not name.strip():
            errors.append(f"{entity_id}: name is required")
        if kind not in ENTITY_TYPES:
            errors.append(f"{entity_id}: unsupported entity_type {kind!r}")

        if parent_id is not None and parent_id not in by_id:
            errors.append(f"{entity_id}: parent_id {parent_id!r} does not exist")

        refs = entity.get("source_ids")
        if not isinstance(refs, list) or not refs:
            errors.append(f"{entity_id}: at least one source_id is required")
        else:
            for source_id in refs:
                if source_id not in source_id_set:
                    errors.append(f"{entity_id}: unknown source_id {source_id!r}")

        workflow = entity.get("workflow")
        if not isinstance(workflow, dict):
            errors.append(f"{entity_id}: workflow object is required")
            continue

        research = workflow.get("research_status")
        implementation = workflow.get("implementation_status")
        audit = workflow.get("audit_status")
        approval = workflow.get("approval_status")

        if research not in RESEARCH_STATES:
            errors.append(f"{entity_id}: invalid research_status {research!r}")
        if implementation not in IMPLEMENTATION_STATES:
            errors.append(f"{entity_id}: invalid implementation_status {implementation!r}")
        if audit not in AUDIT_STATES:
            errors.append(f"{entity_id}: invalid audit_status {audit!r}")
        if approval not in APPROVAL_STATES:
            errors.append(f"{entity_id}: invalid approval_status {approval!r}")

        if implementation != "not_started" and research != "ready_for_implementation":
            errors.append(
                f"{entity_id}: implementation cannot start before research_status is ready_for_implementation"
            )
        if audit != "not_started" and implementation != "completed":
            errors.append(f"{entity_id}: audit can start only after implementation_status is completed")
        if approval == "approved" and audit != "passed":
            errors.append(f"{entity_id}: approval requires audit_status=passed")

        parent = by_id.get(parent_id) if parent_id is not None else None
        if kind == "province" and parent_id != country_id:
            errors.append(f"{entity_id}: a province must be directly parented by the country")
        elif kind == "municipality" and (parent is None or parent.get("entity_type") != "province"):
            errors.append(f"{entity_id}: a municipality must be parented by a province")
        elif kind == "special_municipality" and parent_id != country_id:
            errors.append(f"{entity_id}: a special municipality must be directly parented by the country")
        elif kind == "popular_council" and (parent is None or parent.get("entity_type") != "municipality"):
            errors.append(f"{entity_id}: a popular council must be parented by a municipality")

    baseline = registry.get("administrative_baseline", {})
    expected_provinces = baseline.get("expected_province_count")
    expected_municipal_units = baseline.get("expected_municipal_level_unit_count")
    actual_provinces = sum(
        1 for item in entities
        if isinstance(item, dict) and item.get("entity_type") == "province"
    )
    actual_municipal_units = sum(
        1 for item in entities
        if isinstance(item, dict)
        and item.get("entity_type") in {"municipality", "special_municipality"}
    )

    if expected_provinces != 15:
        errors.append("administrative_baseline.expected_province_count must be 15")
    if actual_provinces != expected_provinces:
        errors.append(
            f"expected {expected_provinces} provinces but found {actual_provinces}"
        )
    if expected_municipal_units != 168:
        errors.append("administrative_baseline.expected_municipal_level_unit_count must be 168")
    if actual_municipal_units > expected_municipal_units:
        errors.append("registered municipal-level units exceed the expected national total")
    if baseline.get("municipal_level_count_includes_special_municipality") is not True:
        errors.append("the 168-unit count must explicitly include the special municipality")
    if baseline.get("registered_municipal_level_unit_count") != actual_municipal_units:
        errors.append("registered_municipal_level_unit_count does not match the entities array")

    return errors


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as handle:
        value = json.load(handle)
    if not isinstance(value, dict):
        raise ValueError(f"{path} must contain a JSON object")
    return value


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--registry", type=Path, default=DEFAULT_REGISTRY)
    parser.add_argument("--sources", type=Path, default=DEFAULT_SOURCES)
    args = parser.parse_args()

    try:
        registry = load_json(args.registry)
        sources_doc = load_json(args.sources)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: cannot load registry input: {exc}", file=sys.stderr)
        return 2

    errors = validate_registry(registry, sources_doc)
    if errors:
        print("Geography registry validation FAILED:")
        for error in errors:
            print(f"- {error}")
        return 1

    entities = registry["entities"]
    province_count = sum(item["entity_type"] == "province" for item in entities)
    municipal_count = sum(
        item["entity_type"] in {"municipality", "special_municipality"}
        for item in entities
    )
    target = registry["administrative_baseline"]["expected_municipal_level_unit_count"]
    print("Geography registry validation PASSED")
    print(f"- Provinces registered: {province_count}/15")
    print(f"- Municipal-level units registered: {municipal_count}/{target} (catalogue remains partial)")
    print(f"- Sources registered: {len(sources_doc['sources'])}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())