from pathlib import Path

import pytest

from pipeline.fetch import create_session_request


def test_create_session_request(tmp_path: Path) -> None:
    request = create_session_request(2024, 16, "Race", tmp_path)

    assert request.year == 2024
    assert request.round_number == 16
    assert request.session_name == "Race"
    assert request.cache_dir == tmp_path


@pytest.mark.parametrize("round_number", [0, -1])
def test_create_session_request_rejects_invalid_round(
    round_number: int,
    tmp_path: Path,
) -> None:
    with pytest.raises(ValueError, match="positive"):
        create_session_request(2024, round_number, "Race", tmp_path)
