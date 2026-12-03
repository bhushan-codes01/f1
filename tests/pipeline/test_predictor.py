import pytest

from pipeline.predictor import PRE_RACE_FEATURES, EvaluationStatus, validate_pre_race_feature


def test_pre_race_feature_allowlist() -> None:
    for feature in PRE_RACE_FEATURES:
        validate_pre_race_feature(feature)


def test_post_race_feature_is_rejected() -> None:
    with pytest.raises(ValueError, match="unsupported"):
        validate_pre_race_feature("race_finish_time")


def test_evaluation_status_uses_placeholders() -> None:
    status = EvaluationStatus()

    assert status.as_display()["mae"] == "[N]"
    assert status.as_display()["spearman"] == "[N]"
