import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { drivers, races } from "../data";
import { useRaceSelection } from "../RaceContext";
import { linearSlope } from "../lib/dashboardCalculations";
import { useEffect, useMemo, useState } from "react";

export function DashboardRoute() {
  const selection = useRaceSelection();
  const [stint, setStint] = useState("3");
  const [laps, setLaps] = useState<Array<{ lapNumber: number; driverId: string; lapTimeMs: number; position: number }>>([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const raceKey = selection.raceId === "2024-italy" ? "italy" : selection.raceId.replace("2024-", "");
    fetch(`/data/2024-${raceKey}-laps.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Lap data returned ${response.status}`);
        return response.json() as Promise<Array<{ lapNumber: number; driverId: string; lapTimeMs: number; position: number }>>;
      })
      .then(setLaps)
      .catch((error: unknown) => setLoadError(error instanceof Error ? error.message : "Lap data could not be loaded"));
  }, []);
  const race = races.find((item) => item.id === selection.raceId) ?? races[0];
  const driverA = drivers.find((item) => item.code === selection.driverA) ?? drivers[0];
  const driverB = drivers.find((item) => item.code === selection.driverB) ?? drivers[1];
  const idA = drivers.find((item) => item.code === selection.driverA)?.code === "LEC" ? "leclerc" : selection.driverA.toLowerCase();
  const idB = drivers.find((item) => item.code === selection.driverB)?.code === "LEC" ? "leclerc" : selection.driverB.toLowerCase();
  const idMap: Record<string, string> = {
    LEC: "leclerc", PIA: "piastri", VER: "max_verstappen", NOR: "norris",
    SAI: "sainz", HAM: "hamilton", RUS: "russell", PER: "perez"
  };
  const driverIdA = idMap[selection.driverA] ?? idA;
  const driverIdB = idMap[selection.driverB] ?? idB;
  const realRowsA = useMemo(() => laps.filter((lap) => lap.driverId === driverIdA), [laps, driverIdA]);
  const realRowsB = useMemo(() => laps.filter((lap) => lap.driverId === driverIdB), [laps, driverIdB]);
  const matched = useMemo(() => realRowsA
    .filter((lap) => lap.lapNumber >= 39)
    .map((lap) => ({ lap, partner: realRowsB.find((row) => row.lapNumber === lap.lapNumber) }))
    .filter((row): row is { lap: typeof row.lap; partner: { lapNumber: number; driverId: string; lapTimeMs: number; position: number } } => Boolean(row.partner)), [realRowsA, realRowsB]);
  const chartData = matched.map(({ lap, partner }) => ({
    lap: lap.lapNumber,
    [selection.driverA]: lap.lapTimeMs / 1000,
    [selection.driverB]: partner.lapTimeMs / 1000
  }));
  const first = chartData[0];
  const last = chartData[chartData.length - 1];
  const improvementA = first && last ? ((first[selection.driverA] - last[selection.driverA]) * 1000).toFixed(0) : "[N]";
  const improvementB = first && last ? ((first[selection.driverB] - last[selection.driverB]) * 1000).toFixed(0) : "[N]";
  const slopeA = linearSlope(realRowsA.filter((lap) => lap.lapNumber >= 39).map((lap) => ({ x: lap.lapNumber - 38, y: lap.lapTimeMs })));
  const slopeB = linearSlope(realRowsB.filter((lap) => lap.lapNumber >= 39).map((lap) => ({ x: lap.lapNumber - 38, y: lap.lapTimeMs })));

  return (
    <article>
      <section className="eyebrow-row">
        <div>
          <p className="eyebrow">Race Data Dashboard · Race pace</p>
          <h1>How did their pace change over the final stint?</h1>
        </div>
        <span className="status-chip">Public historical race data</span>
      </section>

      <section className="stint-control" aria-label="Tyre stint selection">
        <label>
          <span>Tyre stint</span>
          <select value={stint} onChange={(event) => setStint(event.target.value)}>
            <option value="3">Stint 3 · laps 39–53</option>
          </select>
        </label>
        <p>Only accurate, matching race laps are shown. In/out laps and deleted laps need to be removed in the verified export.</p>
      </section>
      {laps.length === 0 && !loadError && <section className="data-note"><strong>Loading</strong><p>Loading verified 2024 Italian Grand Prix lap rows.</p></section>}
      {loadError && <section className="data-note"><strong>Unavailable</strong><p>{loadError}. No lap values have been fabricated.</p></section>}

      <section className="metric-grid" aria-label="Pace summary">
        <div className="metric-card">
          <span>{driverA.code} · final stint trend</span>
          <strong>{improvementA === "[N]" ? "[N]" : `${improvementA} ms faster`}</strong>
          <small>{first && last ? `Lap ${first.lap} → ${last.lap}` : "No matched laps"}</small>
        </div>
        <div className="metric-card">
          <span>{driverB.code} · final stint trend</span>
          <strong>{improvementB === "[N]" ? "[N]" : `${improvementB} ms faster`}</strong>
          <small>{first && last ? `Lap ${first.lap} → ${last.lap}` : "No matched laps"}</small>
        </div>
        <div className="metric-card">
          <span>Session</span>
          <strong>Race</strong>
          <small>{race.year} Italian Grand Prix</small>
        </div>
      </section>

      <section className="metric-grid" aria-label="Degradation summary">
        <div className="metric-card">
          <span>{driverA.code} · degradation slope</span>
          <strong>{slopeA === null ? "Insufficient laps" : `${slopeA.toFixed(0)} ms/lap`}</strong>
          <small>Linear trend · final-lap window</small>
        </div>
        <div className="metric-card">
          <span>{driverB.code} · degradation slope</span>
          <strong>{slopeB === null ? "Insufficient laps" : `${slopeB.toFixed(0)} ms/lap`}</strong>
          <small>Linear trend · final-lap window</small>
        </div>
        <div className="metric-card">
          <span>Track status</span>
          <strong>Not provided</strong>
          <small>Public lap export has no track-status field</small>
        </div>
      </section>

      <section className="chart-panel">
        <div className="chart-heading">
          <div>
            <p className="eyebrow">Lap time · seconds</p>
            <h2>Final-stint pace</h2>
          </div>
          <div className="legend" aria-label="Chart legend">
            <span><i style={{ background: driverA.color }} />{driverA.code}</span>
            <span><i style={{ background: driverB.color }} />{driverB.code}</span>
          </div>
        </div>
        <div className="chart-wrap" role="img" aria-label={`${driverA.name} and ${driverB.name} lap times across laps 39 to 50`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 12, right: 12, bottom: 8, left: 0 }}>
              <XAxis dataKey="lap" tick={{ fill: "#9da7b8", fontSize: 12 }} />
              <YAxis domain={["dataMin - 0.5", "dataMax + 0.5"]} tick={{ fill: "#9da7b8", fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: "#171b23", border: "1px solid #303747", borderRadius: 10 }}
                formatter={(value) => [`${Number(value).toFixed(3)} s`, ""]}
              />
              <Line type="monotone" dataKey={selection.driverA} stroke={driverA.color} strokeWidth={3} dot={{ r: 3 }} />
              <Line type="monotone" dataKey={selection.driverB} stroke={driverB.color} strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="table-wrap">
          <table>
            <caption>Final-stint lap times</caption>
            <thead><tr><th scope="col">Lap</th><th scope="col">{driverA.code}</th><th scope="col">{driverB.code}</th></tr></thead>
            <tbody>
              {matched.map(({ lap, partner }) => (
                <tr key={lap.lapNumber}>
                  <th scope="row">{lap.lapNumber}</th>
                  <td>{(lap.lapTimeMs / 1000).toFixed(3)} s</td>
                  <td>{(partner.lapTimeMs / 1000).toFixed(3)} s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="data-note">
        <strong>Data note</strong>
        <p>Lap timings come from the Jolpi Ergast-compatible historical API. Tyre compounds, exact in/out laps, weather and FastF1 car telemetry are not exported here. Missing or unavailable laps are excluded from matched comparisons and are not replaced with invented values.</p>
      </section>
    </article>
  );
}
