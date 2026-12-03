"""FastF1 session retrieval.

This module is a pipeline skeleton for Phase 1. Visitor requests must not call
FastF1; session downloads belong in GitHub Actions or manual pipeline runs.
"""

from dataclasses import dataclass
from pathlib import Path
from typing import Final


FASTF1_VERSION: Final[str] = "3.10.0"


@dataclass(frozen=True)
class SessionRequest:
    """Describe one historical FastF1 session to refresh."""

    year: int
    round_number: int
    session_name: str
    cache_dir: Path


def create_session_request(
    year: int,
    round_number: int,
    session_name: str,
    cache_dir: Path,
) -> SessionRequest:
    """Create a validated session request."""

    if year < 1950:
        raise ValueError("year must be a valid Formula 1 season")
    if round_number < 1:
        raise ValueError("round_number must be positive")
    if session_name not in {"Race", "Qualifying", "Sprint"}:
        raise ValueError("unsupported session_name")
    return SessionRequest(year, round_number, session_name, cache_dir)
