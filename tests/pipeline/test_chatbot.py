from pipeline.chatbot import match_question


def test_fastest_lap_template_is_parameterised() -> None:
    approved = match_question("Which five drivers set the fastest laps?", "2024-italy")

    assert approved is not None
    assert approved.parameters == ("2024-italy", 5)
    assert "race_id = ?" in approved.sql


def test_unsupported_question_is_rejected() -> None:
    assert match_question("How will the next race end?") is None
