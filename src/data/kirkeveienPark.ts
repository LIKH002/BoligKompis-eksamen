import type { ApartmentStatus } from "../components/building/BuildingViewer";

// Én kilde for status på alle leilighetene i Kirkeveien Park.
// Brukes både av byggvisningen og av prosjektkortet/kartet, så tallene alltid stemmer.
export const KIRKEVEIEN_STATUSES: Record<string, ApartmentStatus> = {
  "1A": "ledig",
  "2A": "ledig",
  "3A": "ledig",
  "1B": "solgt",
  "2B": "solgt",
  "3B": "solgt",
  "1C": "solgt",
  "2C": "solgt",
  "3C": "solgt",
  "1D": "solgt",
  "2D": "solgt",
  "3D": "solgt",
};

export const KIRKEVEIEN_TOTAL = Object.keys(KIRKEVEIEN_STATUSES).length;
export const KIRKEVEIEN_AVAILABLE = Object.values(KIRKEVEIEN_STATUSES).filter(
  (status) => status === "ledig",
).length;
