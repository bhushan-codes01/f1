"""Approved, parameterised SQLite query templates for the chatbot."""

import re
from dataclasses import dataclass


ALLOWED_TABLES = frozenset({"laps", "classification", "pit_stops", "race_control", "races", "weather"})
REFUSAL = "I can't answer that from the data."


@dataclass(frozen=True)
class ApprovedQuery:
    """A parameterised query and its public SQL text."""

    sql: str
    parameters: tuple[object, ...]


def match_question(question: str, race_id: str = "2024-italy") -> ApprovedQuery | None:
    """Match one supported question and return a safe parameterised query."""

    normalized = re.sub(r"\s+", " ", question.strip().lower())
    if "fastest lap" in normalized or "fastest laps" in normalized:
        limit_match = re.search(r"\b(?:top|five|5)\b", normalized)
        limit = 5 if limit_match else 1
        sql = (
            "SELECT driver_id, MIN(lap_time_ms) AS fastest_lap_ms "
            "FROM laps WHERE race_id = ? AND lap_time_ms IS NOT NULL "
            "GROUP BY driver_id ORDER BY fastest_lap_ms ASC LIMIT ?"
        )
        return ApprovedQuery(sql, (race_id, limit))
    if "classification" in normalized:
        sql = (
            "SELECT position, driver_id, team, status "
            "FROM classification WHERE race_id = ? "
            "ORDER BY position ASC LIMIT 200"
        )
        return ApprovedQuery(sql, (race_id,))
    return None
