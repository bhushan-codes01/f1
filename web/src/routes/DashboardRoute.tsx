import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { drivers, monzaPace, races } from "../data";
import { useRaceSelection } from "../RaceContext";

export function DashboardRoute() {
  const selection = useRaceSelection();
  const race = races.find((item) => item.id === selection.raceId) ?? races[0];
  const driverA = drivers.find((item) => item.code === selection.driverA) ?? drivers[0];
  const driverB = drivers.find((item) => item.code === selection.driverB) ?? drivers[1];
  const chartData = monzaPace.map((lap) => ({
    lap: lap.lap,
    [selection.driverA]: lap.leclerc / 1000,
    [selection.driverB]: lap.piastri / 1000
  }));
  const first = chartData[0];
  const last = chartData[chartData.length - 1];
  const improvementA = ((first[selection.driverA] - last[selection.driverA]) * 1000).toFixed(0);
  const improvementB = ((first[selection.driverB] - last[selection.driverB]) * 1000).toFixed(0);

  return (
    <article>
      <section className="eyebrow-row">
        <div>
          <p className="eyebrow">Race Data Dashboard · Race pace</p>
          <h1>How did their pace change over the final stint?</h1>
        </div>
        <span className="status-chip">Historical FastF1 data</span>
      </section>

      <section className="metric-grid" aria-label="Pace summary">
        <div className="metric-card">
          <span>{driverA.code} · final stint trend</span>
          <strong>{improvementA} ms faster</strong>
          <small>Lap 39 → 50</small>
        </div>
        <div className="metric-card">
          <span>{driverB.code} · final stint trend</span>
          <strong>{improvementB} ms faster</strong>
          <small>Lap 39 → 50</small>
        </div>
        <div className="metric-card">
          <span>Session</span>
          <strong>Race</strong>
          <small>{race.year} Italian Grand Prix</small>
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
              {monzaPace.map((lap) => (
                <tr key={lap.lap}>
                  <th scope="row">{lap.lap}</th>
                  <td>{(lap.leclerc / 1000).toFixed(3)} s</td>
                  <td>{(lap.piastri / 1000).toFixed(3)} s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="data-note">
        <strong>Data note</strong>
        <p>This Phase 1 fixture demonstrates the shared selection and chart shell. It is not a complete FastF1 export. Missing lap and track-status handling will be added with the pipeline.</p>
      </section>
    </article>
  );
}
