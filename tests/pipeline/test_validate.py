from pipeline.validate import validate_manifest


def test_validate_manifest_accepts_complete_race() -> None:
    race = {"race_id": "2024-italy", "year": 2024, "round": 16}

    assert validate_manifest([race]) == []


def test_validate_manifest_reports_missing_fields() -> None:
    findings = validate_manifest([{"year": 2024}])

    assert "A race is missing race_id" in findings
    assert "A race is missing round" in findings
