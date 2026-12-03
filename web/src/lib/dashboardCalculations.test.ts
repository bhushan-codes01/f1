import { describe, expect, it } from "vitest";
import { linearSlope } from "./dashboardCalculations";

describe("linearSlope", () => {
  it("returns a trend for at least five valid laps", () => {
    const slope = linearSlope([
      { x: 1, y: 90 },
      { x: 2, y: 89 },
      { x: 3, y: 88 },
      { x: 4, y: 87 },
      { x: 5, y: 86 }
    ]);
    expect(slope).toBe(-1);
  });

  it("does not infer degradation from fewer than five laps", () => {
    expect(linearSlope([{ x: 1, y: 90 }, { x: 2, y: 89 }])).toBeNull();
  });
});
