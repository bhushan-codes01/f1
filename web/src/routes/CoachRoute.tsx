import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from "react";
import { useRaceSelection } from "../RaceContext";

const trace = [
  { distance: 0, lecBrake: 2, piaBrake: 1, lecThrottle: 99, piaThrottle: 100 },
  { distance: 20, lecBrake: 18, piaBrake: 12, lecThrottle: 72, piaThrottle: 91 },
  { distance: 40, lecBrake: 78, piaBrake: 54, lecThrottle: 24, piaThrottle: 48 },
  { distance: 60, lecBrake: 96, piaBrake: 88, lecThrottle: 8, piaThrottle: 14 },
  { distance: 80, lecBrake: 88, piaBrake: 100, lecThrottle: 12, piaThrottle: 7 },
  { distance: 100, lecBrake: 24, piaBrake: 46, lecThrottle: 58, piaThrottle: 38 },
  { distance: 120, lecBrake: 0, piaBrake: 2, lecThrottle: 96, piaThrottle: 82 },
  { distance: 140, lecBrake: 0, piaBrake: 0, lecThrottle: 100, piaThrottle: 100 }
];

export function CoachRoute() {
  const selection = useRaceSelection();
  const [corner, setCorner] = useState("Turn 1");
  const [lapA, setLapA] = useState("39");
  const [lapB, setLapB] = useState("42");

  return (
    <article>
      <p className="eyebrow">AI Driver Coach · Historical telemetry</p>
      <h1>Compare braking, throttle and racing line</h1>
      <section className="stint-control">
        <label><span>Reference lap</span><select value={lapA} onChange={(event) => setLapA(event.target.value)}><option value="39">Lap 39 · {selection.driverA}</option><option value="42">Lap 42 · {selection.driverA}</option></select></label>
        <label><span>Comparison lap</span><select value={lapB} onChange={(event) => setLapB(event.target.value)}><option value="39">Lap 39 · {selection.driverB}</option><option value="42">Lap 42 · {selection.driverB}</option></select></label>
        <label><span>Corner</span><select value={corner} onChange={(event) => setCorner(event.target.value)}><option>Turn 1</option><option>Turn 4</option><option>Turn 11</option></select></label>
      </section>
      <section className="coach-grid">
        <div className="metric-card"><span>Braking point</span><strong>Trace pending</strong><small>Reference: Lap {lapA} · Comparison: Lap {lapB}</small></div>
        <div className="metric-card"><span>Throttle transition</span><strong>Trace pending</strong><small>Compared by distance from {corner}</small></div>
        <div className="metric-card"><span>Approximate racing line</span><strong>XY trace pending</strong><small>Not a simulator-grade measurement</small></div>
      </section>
      <section className="chart-panel">
        <div className="chart-heading"><div><p className="eyebrow">Trace preview · normalized distance</p><h2>{corner} brake application</h2></div></div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trace}>
              <XAxis dataKey="distance" tick={{ fill: "#9da7b8", fontSize: 12 }} label={{ value: "Distance (%)", position: "insideBottom", offset: -4, fill: "#9da7b8" }} />
              <YAxis tick={{ fill: "#9da7b8", fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "#171b23", border: "1px solid #303747" }} />
              <Line type="monotone" dataKey="lecBrake" name={selection.driverA} stroke="#ff625c" strokeWidth={3} />
              <Line type="monotone" dataKey="piaBrake" name={selection.driverB} stroke="#ff8700" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="table-wrap"><table><caption>Historical trace preview evidence</caption><thead><tr><th>Distance</th><th>{selection.driverA} brake</th><th>{selection.driverB} brake</th></tr></thead><tbody>{trace.map((row) => <tr key={row.distance}><th>{row.distance}%</th><td>{row.lecBrake}%</td><td>{row.piaBrake}%</td></tr>)}</tbody></table></div>
      </section>
      <section className="data-note"><strong>Historical only</strong><p>This preview is a trace fixture, not measured FastF1 telemetry and not simulator telemetry. A verified export must provide exact distance, throttle and position samples before observations are treated as facts.</p></section>
    </article>
  );
}
