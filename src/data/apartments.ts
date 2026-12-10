import plan1AImg from "../assets/apartments/1a/1Aplantegning.png";
import plan2AImg from "../assets/apartments/2a/2Aplantegning.png";
import plan3AImg from "../assets/apartments/3a/3Aplantegning.png";
import preview1AImg from "../assets/apartments/1a/1Asommerdag.jpg";
import preview2AImg from "../assets/apartments/2a/2Asommerdag.jpg";
import preview3AImg from "../assets/apartments/3a/3Asommerdag.jpg";

// Info om leilighetene som vises på leilighetssiden, i «Mer informasjon», på favorittsiden og i meld interesse
export interface ApartmentInfo {
  id: string; // "2A"
  floor: number;
  price: number; // totalpris i kroner
  area: number; // BRA i m²
  rooms: number; // totalt antall rom
  bedrooms: number;
  balconyArea: string; // f.eks. "8,46 m²"
  location: string; // full tekst til leilighetssiden, f.eks. "Vendt mot bakgården"
  viewLabel: string; // kort tekst til favorittkort, f.eks. "Bakgård"
  highlights: string[]; // nøkkelpunkter til «Velg leilighet» i meld interesse-flyten
  floorPlan?: string; // importert bilde – mangler = tekst i stedet for bilde
  previewImage?: string; // forhåndsvisningsbilde til favoritt- og valg-kort
  has3D: boolean; // false = knappen "Se leiligheten i 3D" er deaktivert

  // Detaljer til «Mer informasjon» – valgfrie, raden skjules hvis de mangler
  costs?: number; // omkostninger i kroner
  monthlyFee?: number; // felleskostnader per måned
  areaInternal?: number; // BRA-i i m² (bruk punktum: 69.5)
  sunSummer?: string; // f.eks. "09.00–20.00"
  sunWinter?: string;
}

export const APARTMENTS: Record<string, ApartmentInfo> = {
  "1A": {
    id: "1A",
    floor: 1,
    price: 7863330,
    area: 84,
    rooms: 3,
    bedrooms: 2,
    balconyArea: "8,46 m²",
    location: "Vendt mot bakgården",
    viewLabel: "Bakgård",
    highlights: ["Liten hageflekk", "Gode solforhold", "Rolig nabolag"],
    floorPlan: plan1AImg,
    previewImage: preview1AImg,
    has3D: true,
    costs: 69091,
    monthlyFee: 4232,
    areaInternal: 69.5,
    sunSummer: "11.00–19.00",
    sunWinter: "12.00–14.30",
  },
  "2A": {
    id: "2A",
    floor: 2,
    price: 6863330,
    area: 84,
    rooms: 3,
    bedrooms: 2,
    balconyArea: "10,08 m²",
    location: "Sjøutsikt",
    viewLabel: "Sjøutsikt",
    highlights: ["2. etasje", "Utsikt mot sjøen", "Kveldssol"],
    floorPlan: plan2AImg,
    previewImage: preview2AImg,
    has3D: true,
    costs: 70000,
    monthlyFee: 4232,
    areaInternal: 69.5,
    sunSummer: "09.00–21.00",
    sunWinter: "11.00–15.00",
  },
  "3A": {
    id: "3A",
    floor: 3,
    price: 8863330,
    area: 64,
    rooms: 2,
    bedrooms: 1,
    balconyArea: "11,7 m²",
    location: "Panoramautsikt",
    viewLabel: "Panorama",
    highlights: ["Stor balkong", "Topp etasje", "Panoramautsikt"],
    floorPlan: plan3AImg,
    previewImage: preview3AImg,
    has3D: true,
    costs: 52600,
    monthlyFee: 3250,
    areaInternal: 59,
    sunSummer: "09.00–20.00",
    sunWinter: "11.00–14.00",
  },
};

// Slår opp med id fra URL-en, som er med små bokstaver ("2a")
export function getApartment(urlId: string | undefined): ApartmentInfo | null {
  if (!urlId) return null;
  return APARTMENTS[urlId.toUpperCase()] ?? null;
}

// 6863330 → "6 863 330 kr"
export function formatPrice(price: number): string {
  return `${price.toLocaleString("nb-NO")} kr`;
}
