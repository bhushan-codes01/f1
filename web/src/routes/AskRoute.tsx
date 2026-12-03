import { useState } from "react";

type ChatResult = {
  answer: string;
  rows: Array<Record<string, string | number>>;
  sql: string | null;
};

const refused: ChatResult = {
  answer: "I can't answer that from the data.",
  rows: [],
  sql: null
};

export function AskRoute() {
  const [question, setQuestion] = useState("Which five drivers set the fastest laps in this race?");
  const [result, setResult] = useState<ChatResult>(refused);

  function ask() {
    const normalized = question.toLowerCase();
    if (!normalized.includes("fastest") || !normalized.includes("lap")) {
      setResult(refused);
      return;
    }
    setResult({
      answer: "Approved template match: fastest laps are returned by the parameterised lap query.",
      rows: [
        { position: "[N]", driver: "LEC", lap_time: "[N]" },
        { position: "[N]", driver: "PIA", lap_time: "[N]" },
        { position: "[N]", driver: "NOR", lap_time: "[N]" }
      ],
      sql: "SELECT driver_id, MIN(lap_time_ms) AS fastest_lap_ms FROM laps WHERE race_id = ? AND lap_time_ms IS NOT NULL GROUP BY driver_id ORDER BY fastest_lap_ms ASC LIMIT ?;"
    });
  }

  return (
    <article>
      <p className="eyebrow">F1 Knowledge Chatbot</p>
      <h1>Ask an approved race question</h1>
      <section className="ask-panel">
        <label htmlFor="question">Your question</label>
        <div className="ask-input"><input id="question" value={question} onChange={(event) => setQuestion(event.target.value)} /><button type="button" className="primary-button" onClick={ask}>Ask</button></div>
      </section>
      <p className="answer" role="status">{result.answer}</p>
      <section className="chart-panel"><div className="chart-heading"><h2>Answer rows</h2></div><div className="table-wrap"><table><thead><tr><th>Position</th><th>Driver</th><th>Lap time</th></tr></thead><tbody>{result.rows.map((row, index) => <tr key={index}><td>{row.position}</td><td>{row.driver}</td><td>{row.lap_time}</td></tr>)}</tbody></table></div></section>
      <section className="code-panel"><h2>Approved SQL</h2><code>{result.sql ?? "No SQL generated for unsupported questions."}</code></section>
      <section className="data-note"><strong>Guardrails</strong><p>Template matching, parameterised values, SELECT allowlist, 200-row limit and read-only SQLite access will be enforced by the Netlify Function.</p></section>
    </article>
  );
}
