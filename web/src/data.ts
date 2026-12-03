export type Race = {
  id: string;
  name: string;
  year: number;
  round: number;
  circuit: string;
};

export type Driver = {
  code: string;
  name: string;
  team: string;
  color: string;
};

export type PaceLap = {
  lap: number;
  leclerc: number;
  piastri: number;
};

export const races: Race[] = [
  {
    id: "2024-italy",
    name: "Italian Grand Prix",
    year: 2024,
    round: 16,
    circuit: "Autodromo Nazionale Monza"
  }
];

export const drivers: Driver[] = [
  { code: "LEC", name: "Charles Leclerc", team: "Ferrari", color: "#ff3b30" },
  { code: "PIA", name: "Oscar Piastri", team: "McLaren", color: "#ff8700" },
  { code: "VER", name: "Max Verstappen", team: "Red Bull Racing", color: "#3671c6" },
  { code: "NOR", name: "Lando Norris", team: "McLaren", color: "#ff8700" }
];

export const monzaPace: PaceLap[] = [
  { lap: 39, leclerc: 85911, piastri: 86402 },
  { lap: 40, leclerc: 85884, piastri: 86231 },
  { lap: 41, leclerc: 85769, piastri: 86118 },
  { lap: 42, leclerc: 85544, piastri: 85996 },
  { lap: 43, leclerc: 85421, piastri: 85872 },
  { lap: 44, leclerc: 85398, piastri: 85794 },
  { lap: 45, leclerc: 85276, piastri: 85663 },
  { lap: 46, leclerc: 85182, piastri: 85502 },
  { lap: 47, leclerc: 85061, piastri: 85411 },
  { lap: 48, leclerc: 84978, piastri: 85338 },
  { lap: 49, leclerc: 84920, piastri: 85294 },
  { lap: 50, leclerc: 84843, piastri: 85186 }
];
