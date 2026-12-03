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
  stint: number;
  tyreLifeLeclerc: number;
  tyreLifePiastri: number;
  trackStatus: string;
};

export const races: Race[] = [
  { id: "2024-1", name: "Bahrain Grand Prix", year: 2024, round: 1, circuit: "Bahrain International Circuit" },
  { id: "2024-2", name: "Saudi Arabian Grand Prix", year: 2024, round: 2, circuit: "Jeddah Corniche Circuit" },
  { id: "2024-3", name: "Australian Grand Prix", year: 2024, round: 3, circuit: "Albert Park Circuit" },
  { id: "2024-4", name: "Japanese Grand Prix", year: 2024, round: 4, circuit: "Suzuka Circuit" },
  { id: "2024-5", name: "Chinese Grand Prix", year: 2024, round: 5, circuit: "Shanghai International Circuit" },
  { id: "2024-6", name: "Miami Grand Prix", year: 2024, round: 6, circuit: "Miami International Autodrome" },
  { id: "2024-7", name: "Emilia Romagna Grand Prix", year: 2024, round: 7, circuit: "Imola Circuit" },
  { id: "2024-8", name: "Monaco Grand Prix", year: 2024, round: 8, circuit: "Circuit de Monaco" },
  { id: "2024-italy", name: "Italian Grand Prix", year: 2024, round: 16, circuit: "Autodromo Nazionale Monza" }
];

export const drivers: Driver[] = [
  { code: "LEC", name: "Charles Leclerc", team: "Ferrari", color: "#ff3b30" },
  { code: "PIA", name: "Oscar Piastri", team: "McLaren", color: "#ff8700" },
  { code: "VER", name: "Max Verstappen", team: "Red Bull Racing", color: "#3671c6" },
  { code: "NOR", name: "Lando Norris", team: "McLaren", color: "#ff8700" }
];

export const monzaPace: PaceLap[] = [
  { lap: 39, leclerc: 85911, piastri: 86402, stint: 3, tyreLifeLeclerc: 9, tyreLifePiastri: 9, trackStatus: "1" },
  { lap: 40, leclerc: 85884, piastri: 86231, stint: 3, tyreLifeLeclerc: 10, tyreLifePiastri: 10, trackStatus: "1" },
  { lap: 41, leclerc: 85769, piastri: 86118, stint: 3, tyreLifeLeclerc: 11, tyreLifePiastri: 11, trackStatus: "1" },
  { lap: 42, leclerc: 85544, piastri: 85996, stint: 3, tyreLifeLeclerc: 12, tyreLifePiastri: 12, trackStatus: "1" },
  { lap: 43, leclerc: 85421, piastri: 85872, stint: 3, tyreLifeLeclerc: 13, tyreLifePiastri: 13, trackStatus: "1" },
  { lap: 44, leclerc: 85398, piastri: 85794, stint: 3, tyreLifeLeclerc: 14, tyreLifePiastri: 14, trackStatus: "1" },
  { lap: 45, leclerc: 85276, piastri: 85663, stint: 3, tyreLifeLeclerc: 15, tyreLifePiastri: 15, trackStatus: "1" },
  { lap: 46, leclerc: 85182, piastri: 85502, stint: 3, tyreLifeLeclerc: 16, tyreLifePiastri: 16, trackStatus: "1" },
  { lap: 47, leclerc: 85061, piastri: 85411, stint: 3, tyreLifeLeclerc: 17, tyreLifePiastri: 17, trackStatus: "1" },
  { lap: 48, leclerc: 84978, piastri: 85338, stint: 3, tyreLifeLeclerc: 18, tyreLifePiastri: 18, trackStatus: "1" },
  { lap: 49, leclerc: 84920, piastri: 85294, stint: 3, tyreLifeLeclerc: 19, tyreLifePiastri: 19, trackStatus: "1" },
  { lap: 50, leclerc: 84843, piastri: 85186, stint: 3, tyreLifeLeclerc: 20, tyreLifePiastri: 20, trackStatus: "1" }
];
