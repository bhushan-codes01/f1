"""Leakage-safe race predictor interfaces.

The actual model is trained only after a verified, chronological historical
dataset is available. This module deliberately reports no fabricated metrics.
"""

from dataclasses import dataclass
from typing import Final


PRE_RACE_FEATURES: Final[tuple[str, ...]] = (
    "qualifying_position",
    "grid_position",
    "recent_team_pace",
    "recent_driver_position",
    "circuit_driver_history",
    "circuit_team_history",
)


@dataclass(frozen=True)
class EvaluationStatus:
    """Describe predictor evaluation without inventing results."""

    mae: float | None = None
    spearman: float | None = None
    baseline_mae: float | None = None
    rows_evaluated: int = 0

    def as_display(self) -> dict[str, str | int]:
        """Return UI-safe measured values or explicit placeholders."""

        return {
            "mae": "[N]" if self.mae is None else f"{self.mae:.3f}",
            "spearman": "[N]" if self.spearman is None else f"{self.spearman:.3f}",
            "baseline_mae": "[N]" if self.baseline_mae is None else f"{self.baseline_mae:.3f}",
            "rows_evaluated": self.rows_evaluated,
        }


def validate_pre_race_feature(feature_name: str) -> None:
    """Reject a feature outside the documented pre-race allowlist."""

    if feature_name not in PRE_RACE_FEATURES:
        raise ValueError(f"post-race or unsupported feature: {feature_name}")
