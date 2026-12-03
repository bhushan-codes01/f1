import { useState } from "react";
import { useRaceSelection } from "../RaceContext";

export function ReportRoute() {
  const selection = useRaceSelection();
  const [downloaded, setDownloaded] = useState(false);

  function downloadReport() {
    const report = `# 2024 Italian Grand Prix — Race Report\n\nRace: 2024 Italian Grand Prix\nSession: Race\nDrivers: ${selection.driverA}, ${selection.driverB}\nLast updated: [N] — not a verified live refresh\n\n## Report status\nThis is a pending pipeline report. No fastest lap, overtake or pit-stop claim is shown until verified source rows are exported.\n`;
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
        <div className="metric-card"><span>Fastest laps</span><strong>Pending export</strong><small>Valid lap-time rows required</small></div>
        <div className="metric-card"><span>Pit cycles</span><strong>Pending export</strong><small>Pit-cycle gains, not on-track passes</small></div>
        <div className="metric-card"><span>Key events</span><strong>Pending export</strong><small>Race-control evidence required</small></div>
      </section>
      <section className="chart-panel"><div className="chart-heading"><h2>Evidence-linked summary</h2><button className="primary-button" type="button" onClick={downloadReport}>Download Markdown</button></div><div className="report-body"><p>Fastest laps, biggest overtakes, pit-stop windows and tyre strategies will only be generated from verified lap, pit, classification and race-control rows.</p><p>Position gained during a pit cycle will be labelled as a pit-cycle gain, not as an on-track overtake.</p>{downloaded && <p role="status">The Markdown report was downloaded.</p>}</div></section>
      <section className="data-note"><strong>Source status</strong><p>Race: 2024 Italian Grand Prix · Session: Race · Last verified data: [N]. No claim is currently fabricated.</p></section>
    </article>
  );
}
