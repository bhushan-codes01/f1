"""Export FastF1 artifacts into deployable JSON, CSV, Parquet and SQLite files."""

from pathlib import Path


def export_placeholder(output_dir: Path) -> Path:
    """Create an output directory without overwriting verified datasets."""

    output_dir.mkdir(parents=True, exist_ok=True)
    return output_dir
