"""Schema and completeness checks for exported FastF1 artifacts."""

from collections.abc import Iterable, Mapping


def validate_manifest(races: Iterable[Mapping[str, object]]) -> list[str]:
    """Return human-readable validation findings."""

    findings: list[str] = []
    for race in races:
        if not race.get("race_id"):
            findings.append("A race is missing race_id")
        if not race.get("year"):
            findings.append("A race is missing year")
        if not race.get("round"):
            findings.append("A race is missing round")
    return findings
