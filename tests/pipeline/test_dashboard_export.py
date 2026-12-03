from pipeline.dashboard_export import lap_rows


class _Lap:
    LapTime = None
    LapNumber = 39
    Driver = "LEC"
    Compound = "HARD"
    TyreLife = 12
    TrackStatus = "1"
    PitInLap = None
    PitOutLap = None
    Deleted = False
    IsPersonalBest = True
    IsAccurate = True


class _Laps:
    def copy(self) -> "_Laps":
        return self

    def itertuples(self, index: bool) -> tuple[_Lap, ...]:
        del index
        return (_Lap(),)


class _Session:
    laps = _Laps()


def test_lap_rows_handles_missing_lap_time() -> None:
    rows = lap_rows(_Session())

    assert rows[0]["lap_number"] == 39
    assert rows[0]["driver_id"] == "LEC"
    assert rows[0]["lap_time_ms"] is None
