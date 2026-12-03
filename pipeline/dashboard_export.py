"""Export the small race-lap artifact used by the Race Data Dashboard."""

from pathlib import Path
from typing import Any

import pandas as pd


def lap_rows(session: Any) -> list[dict[str, object]]:
    """Convert a FastF1 race session to validated dashboard lap rows."""

    laps = session.laps.copy()
    rows: list[dict[str, object]] = []
    for lap in laps.itertuples(index=False):
        lap_time = getattr(lap, "LapTime", None)
        if pd.isna(lap_time):
            lap_time_ms = None
        else:
            lap_time_ms = int(lap_time.total_seconds() * 1000)

        tyre_life = getattr(lap, "TyreLife", None)
        pit_in = getattr(lap, "PitInLap", None)
        pit_out = getattr(lap, "PitOutLap", None)
        track_status = getattr(lap, "TrackStatus", "")

        rows.append({
            "race_id": "2024-italy",
            "session": "Race",
            "lap_number": int(getattr(lap, "LapNumber")),
            "driver_id": str(getattr(lap, "Driver")),
            "lap_time_ms": lap_time_ms,
            "tyre_compound": None if pd.isna(getattr(lap, "Compound", None)) else str(getattr(lap, "Compound")),
            "tyre_life": None if pd.isna(tyre_life) else int(tyre_life),
            "track_status": str(track_status),
            "pit_in_lap": None if pd.isna(pit_in) else int(pit_in),
            "pit_out_lap": None if pd.isna(pit_out) else int(pit_out),
            "deleted": bool(getattr(lap, "Deleted", False)),
            "is_personal_best": bool(getattr(lap, "IsPersonalBest", False)),
            "is_accurate": bool(getattr(lap, "IsAccurate", True)),
        })
    return rows


def write_dashboard_data(session: Any, output_dir: Path) -> Path:
    """Write one race dashboard JSON file."""

    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / "2024-italy-laps.json"
    pd.DataFrame(lap_rows(session)).to_json(
        output_file,
        orient="records",
        date_format="iso",
    )
    return output_file
