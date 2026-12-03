import { useRaceSelection } from "../RaceContext";

type PlaceholderRouteProps = {
  title: string;
  description: string;
  phase: number;
};

export function PlaceholderRoute({ title, description, phase }: PlaceholderRouteProps) {
  const selection = useRaceSelection();
  return (
    <article className="placeholder-page">
      <p className="eyebrow">Phase {phase}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="selection-summary">
        <span>Race: <strong>{selection.raceId}</strong></span>
        <span>Drivers: <strong>{selection.driverA} / {selection.driverB}</strong></span>
      </div>
      <div className="placeholder-card">
        <span>Coming in a later implementation phase</span>
      </div>
    </article>
  );
}
