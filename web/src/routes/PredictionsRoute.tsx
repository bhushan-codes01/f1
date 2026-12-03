import { useRaceSelection } from "../RaceContext";

export function PredictionsRoute() {
  const selection = useRaceSelection();
  return (
    <article>
      <p className="eyebrow">Race Outcome Predictor</p>
      <h1>Pre-race forecast versus held-out reality</h1>
      <section className="metric-grid">
        <div className="metric-card"><span>Held-out MAE</span><strong>[N]</strong><small>Not yet evaluated</small></div>
        <div className="metric-card"><span>Spearman correlation</span><strong>[N]</strong><small>Not yet evaluated</small></div>
        <div className="metric-card"><span>Baseline MAE</span><strong>[N]</strong><small>Grid-position baseline</small></div>
      </section>
      <section className="chart-panel"><div className="chart-heading"><h2>Evaluation status</h2></div><div className="report-body"><p>The model is not trained or forecasted here. Phase 5 implementation requires chronological race splits, pre-race-only features and audited held-out outcomes.</p><p>Selected race: <strong>{selection.raceId}</strong>. Drivers: <strong>{selection.driverA} / {selection.driverB}</strong>.</p></div></section>
      <section className="data-note"><strong>Not a promise</strong><p>This evaluated system will never claim to predict future races. Actual-measurement numbers remain [N] until training and validation complete.</p></section>
    </article>
  );
}
