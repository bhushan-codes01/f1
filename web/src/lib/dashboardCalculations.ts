import type { PaceLap } from "../data";

export type DashboardLap = {
  lap: number;
  [key: string]: number | string;
};

export function linearSlope(values: Array<{ x: number; y: number }>): number | null {
  if (values.length < 5) return null;
  const meanX = values.reduce((sum, value) => sum + value.x, 0) / values.length;
  const meanY = values.reduce((sum, value) => sum + value.y, 0) / values.length;
  const numerator = values.reduce((sum, value) => sum + (value.x - meanX) * (value.y - meanY), 0);
  const denominator = values.reduce((sum, value) => sum + (value.x - meanX) ** 2, 0);
  return denominator === 0 ? null : numerator / denominator;
}

export function buildDriverChart(
  laps: PaceLap[],
  driverA: string,
  driverB: string,
): DashboardLap[] {
  return laps.map((lap) => ({
    lap: lap.lap,
    [driverA]: lap.leclerc / 1000,
    [driverB]: lap.piastri / 1000,
    trackStatus: lap.trackStatus
  }));
}

export function getPaceDifference(laps: PaceLap[], driverA: string, driverB: string): number {
  const values = laps
    .map((lap) => (driverA === "LEC" ? lap.leclerc : lap.piastri) - (driverB === "LEC" ? lap.leclerc : lap.piastri));
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
