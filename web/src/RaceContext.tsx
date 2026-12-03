import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { drivers, races } from "./data";

type RaceSelection = {
  raceId: string;
  driverA: string;
  driverB: string;
  setRaceId: (value: string) => void;
  setDriverA: (value: string) => void;
  setDriverB: (value: string) => void;
};

const RaceContext = createContext<RaceSelection | null>(null);

export function RaceProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useSearchParams();
  const raceId = params.get("race") ?? "2024-italy";
  const driverA = params.get("driverA") ?? "LEC";
  const driverB = params.get("driverB") ?? "PIA";

  const selection = useMemo<RaceSelection>(() => {
    const update = (key: string, value: string) => {
      setParams((current) => {
        const next = new URLSearchParams(current);
        next.set(key, value);
        return next;
      }, { replace: true });
    };

    return {
      raceId: races.some((race) => race.id === raceId) ? raceId : "2024-italy",
      driverA: drivers.some((driver) => driver.code === driverA) ? driverA : "LEC",
      driverB: drivers.some((driver) => driver.code === driverB) ? driverB : "PIA",
      setRaceId: (value) => update("race", value),
      setDriverA: (value) => update("driverA", value),
      setDriverB: (value) => update("driverB", value)
    };
  }, [raceId, driverA, driverB, setParams]);

  return <RaceContext.Provider value={selection}>{children}</RaceContext.Provider>;
}

export function useRaceSelection(): RaceSelection {
  const context = useContext(RaceContext);
  if (!context) throw new Error("useRaceSelection must be used inside RaceProvider");
  return context;
}
