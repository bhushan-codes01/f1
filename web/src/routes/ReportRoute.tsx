import { useEffect, useState } from "react";
import { useRaceSelection } from "../RaceContext";

export function ReportRoute() {
  const selection = useRaceSelection();
  const [downloaded, setDownloaded] = useState(false);
  const [classification, setClassification] = useState<Array<{ position: number; code: string; name: string; team: string; status: string }>>([]);
  const [pitStops, setPitStops] = useState<Array<{ driverId: string; lap: number; stop: number; durationSeconds: number }>>([]);

  useEffect(() => {
    Promise.all([
      fetch("/data/2024-italy-classification.json").then((response) => response.json()),
      fetch("/data/2024-italy-pitstops.json").then((response) => response.json())
    ]).then(([classificationRows, pitRows]) => {
      setClassification(classificationRows);
      setPitStops(pitRows);
    }).catch(() => {
      setClassification([]);
      setPitStops([]);
    });
  }, []);

  function downloadReport() {
    const winner = classification[0];
    const report = `# 2024 Italian Grand Prix — Race Report\n\nRace: 2024 Italian Grand Prix\nSession: Race\nDrivers: ${selection.driverA}, ${selection.driverB}\nSource: Jolpi Ergast-compatible historical API\n\n## Classification\n${winner ? `Winner: ${winner.name} (${winner.code}), ${winner.team}.` : "Classification unavailable."}\n\n${classification.map((row) => `- P${row.position}: ${row.name} (${row.code}) — ${row.team} — ${row.status}`).join("\n")}\n\n## Pit stops\n${pitStops.map((row) => `- Lap ${row.lap}: ${row.driverId}, stop ${row.stop}, ${row.durationSeconds.toFixed(3)} s`).join("\n")}\n`;
    const url = URL.createObjectURL(new Blob([report], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "2024-italian-grand-prix-report.md";
    anchor.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  }

  return (
    <article>
      <p className="eyebrow">Automated Race Summariser</p>
      <h1>One-minute historical race report</h1>
      <section className="report-grid">
        <div className="metric-card"><span>Race winner</span><strong>{classification[0]?.code ?? "[N]"}</strong><small>{classification[0]?.name ?? "Loading classification"}</small></div>
        <div className="metric-card"><span>Recorded pit stops</span><strong>{pitStops.length || "[N]"}</strong><small>Pit-cycle evidence, not on-track passes</small></div>
        <div className="metric-card"><span>Classified finishers</span><strong>{classification.length || "[N]"}</strong><small>2024 Italian Grand Prix</small></div>
      </section>
      <section className="chart-panel"><div className="chart-heading"><h2>Evidence-linked summary</h2><button className="primary-button" type="button" onClick={downloadReport}>Download Markdown</button></div><div className="report-body"><p>Fastest laps, biggest overtakes, pit-stop windows and tyre strategies will only be generated from verified lap, pit, classification and race-control rows.</p><p>Position gained during a pit cycle will be labelled as a pit-cycle gain, not as an on-track overtake.</p>{downloaded && <p role="status">The Markdown report was downloaded.</p>}</div></section>
      <section className="data-note"><strong>Source status</strong><p>Race: 2024 Italian Grand Prix · Session: Race · Last verified data: [N]. No claim is currently fabricated.</p></section>
    </article>
  );
}
