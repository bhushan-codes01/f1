"""Read-only Netlify endpoint for approved F1 knowledge queries."""

import json
import sqlite3
from pathlib import Path


REFUSAL = "I can't answer that from the data."
ALLOWED_INTENTS = ("fastest lap", "classification")


def handler(event: dict[str, object], context: dict[str, object]) -> dict[str, object]:
    """Match an approved query, open SQLite read-only and return bounded rows."""

    del context
    body = event.get("body")
    payload = json.loads(body) if isinstance(body, str) else {}
    question = payload.get("question", "")
    race_id = payload.get("race_id", "2024-italy")
    normalized = str(question).lower()

    if not any(intent in normalized for intent in ALLOWED_INTENTS):
        return {"statusCode": 200, "headers": {"Content-Type": "application/json"}, "body": json.dumps({"answer": REFUSAL, "rows": [], "sql": None})}

    if "classification" in normalized:
        sql = "SELECT position, driver_id, team, status FROM classification WHERE race_id = ? ORDER BY position ASC LIMIT 200"
        parameters = (race_id,)
    else:
        sql = "SELECT driver_id, MIN(lap_time_ms) AS fastest_lap_ms FROM laps WHERE race_id = ? AND lap_time_ms IS NOT NULL GROUP BY driver_id ORDER BY fastest_lap_ms ASC LIMIT ?"
        parameters = (race_id, 5)

    database = Path(__file__).resolve().parents[2] / "web" / "public" / "data" / "race-weekend.sqlite"
    if not database.exists():
        return {"statusCode": 200, "headers": {"Content-Type": "application/json"}, "body": json.dumps({"answer": REFUSAL, "rows": [], "sql": sql})}

    connection = sqlite3.connect(f"file:{database.as_posix()}?mode=ro", uri=True, timeout=2)
    connection.row_factory = sqlite3.Row
    try:
        rows = [dict(row) for row in connection.execute(sql, parameters).fetchmany(200)]
    finally:
        connection.close()
    return {"statusCode": 200, "headers": {"Content-Type": "application/json"}, "body": json.dumps({"answer": "Verified rows returned.", "rows": rows, "sql": sql})}
