import { drivers, races } from "../data";
import { useRaceSelection } from "../RaceContext";

export function RaceSelector() {
  const selection = useRaceSelection();

  return (
    <section className="race-selector" aria-label="Race and driver selection">
      <label>
        <span>Race</span>
        <select value={selection.raceId} onChange={(event) => selection.setRaceId(event.target.value)}>
          {races.map((race) => (
            <option key={race.id} value={race.id}>{race.year} {race.name}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Driver A</span>
        <select value={selection.driverA} onChange={(event) => selection.setDriverA(event.target.value)}>
          {drivers.map((driver) => (
            <option key={driver.code} value={driver.code}>{driver.code} · {driver.name}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Driver B</span>
        <select value={selection.driverB} onChange={(event) => selection.setDriverB(event.target.value)}>
          {drivers.map((driver) => (
            <option key={driver.code} value={driver.code}>{driver.code} · {driver.name}</option>
          ))}
        </select>
      </label>
    </section>
  );
}
