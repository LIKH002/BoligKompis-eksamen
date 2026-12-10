import forsideSommerDagImg from "../assets/building/forside-sommer-dag.png";
import forsideSommerNattImg from "../assets/building/forside-sommer-kveld.png";
import forsideVinterDagImg from "../assets/building/forside-vinter-dag.jpg";
import forsideVinterNattImg from "../assets/building/forside-vinter-kveld.jpg";
import side1SommerDagImg from "../assets/building/side1-sommer-dag.png";
import side1SommerNattImg from "../assets/building/side1-sommer-kveld.jpg";
import side1VinterDagImg from "../assets/building/side1-vinter-dag.jpg";
import side1VinterNattImg from "../assets/building/side1-vinter-kveld.jpg";
import bakSommerDagImg from "../assets/building/bak-sommer-dag.png";
import bakSommerNattImg from "../assets/building/bak-sommer-kveld.jpg";
import bakVinterDagImg from "../assets/building/bak-vinter-dag.jpg";
import bakVinterNattImg from "../assets/building/bak-vinter-kveld.jpg";
import side2SommerDagImg from "../assets/building/side2-sommer-dag.png";
import side2SommerNattImg from "../assets/building/side2-sommer-kveld.jpg";
import side2VinterDagImg from "../assets/building/side2-vinter-dag.jpg";
import side2VinterNattImg from "../assets/building/side2-vinter-kveld.jpg";

// Samme verdier som i 3D-visningen av leiligheten, så valget kan sendes videre
export type TimeOfDay = "dag" | "natt";
export type Season = "sommer" | "vinter";

export type BuildingViewId = "forside" | "side1" | "bak" | "side2";

// [x, y] i piksler på et bilde som er 2576 x 1449 (ikke prosent)
export type Point = [number, number];

export interface BuildingViewConfig {
  id: BuildingViewId;
  name: string;
  // Størrelsen koordinatene er målt i – brukes som viewBox i SVG-en.
  // Bildene kan være mindre (f.eks. 1672 x 941), bare forholdet bredde/høyde er det samme.
  width: number;
  height: number;
  variants: Record<`${TimeOfDay}-${Season}`, string>;
  // Leilighets-id → hjørnepunktene til polygonet
  apartments: Record<string, Point[]>;
}

// Inndeling per etasje (sett ovenfra, forsiden ned):
//   C (bak venstre)   D (bak høyre)
//   A (foran venstre) B (foran høyre)
export const FLOORS = [3, 2, 1] as const;
export const FLOOR_PLAN = [
  ["C", "D"],
  ["A", "B"],
] as const;

// Rekkefølgen med høyrepila: forsiden → høyre side → baksiden → venstre side → forsiden
export const BUILDING_VIEW_ORDER: BuildingViewId[] = [
  "forside",
  "side1",
  "bak",
  "side2",
];

export const BUILDING_VIEWS: Record<BuildingViewId, BuildingViewConfig> = {
  forside: {
    id: "forside",
    name: "Forsiden",
    width: 2576,
    height: 1449,
    variants: {
      "dag-sommer": forsideSommerDagImg,
      "dag-vinter": forsideVinterDagImg,
      "natt-sommer": forsideSommerNattImg,
      "natt-vinter": forsideVinterNattImg,
    },
    apartments: {
      // A = venstre halvdel, B = høyre halvdel. Inngangen i 1. etasje hører ikke til A.
      "3A": [
        [310, 365],
        [1190, 365],
        [1190, 705],
        [310, 705],
      ],
      "2A": [
        [310, 705],
        [1190, 705],
        [1190, 951],
        [310, 951],
      ],
      "1A": [
        [310, 951],
        [805, 951],
        [805, 1185],
        [310, 1185],
      ],
      "3B": [
        [1190, 365],
        [2252, 365],
        [2252, 705],
        [1190, 705],
      ],
      "2B": [
        [1190, 705],
        [2252, 705],
        [2252, 951],
        [1190, 951],
      ],
      "1B": [
        [1190, 951],
        [2252, 951],
        [2252, 1185],
        [1190, 1185],
      ],
    },
  },
  side1: {
    id: "side1",
    name: "Høyre side",
    width: 2576,
    height: 1449,
    variants: {
      "dag-sommer": side1SommerDagImg,
      "dag-vinter": side1VinterDagImg,
      "natt-sommer": side1SommerNattImg,
      "natt-vinter": side1VinterNattImg,
    },
    apartments: {
      // Høyre gavl til venstre i bildet (B foran, D bak med balkong), baksiden til høyre (D nærmest, C lengst unna)
      "3B": [
        [261, 453],
        [569, 313],
        [569, 668],
        [261, 696],
      ],
      "2B": [
        [261, 696],
        [569, 668],
        [569, 919],
        [261, 921],
      ],
      "1B": [
        [261, 921],
        [569, 919],
        [569, 1163],
        [261, 1130],
      ],
      "3D": [
        [569, 313],
        [987, 123],
        [1801, 407],
        [1801, 710],
        [987, 630],
        [569, 668],
      ],
      "2D": [
        [569, 668],
        [987, 630],
        [1801, 710],
        [1801, 912],
        [987, 916],
        [569, 919],
      ],
      "1D": [
        [569, 919],
        [987, 916],
        [1801, 912],
        [1801, 1137],
        [987, 1207],
        [569, 1163],
      ],
      "3C": [
        [1801, 407],
        [2203, 547],
        [2203, 750],
        [1801, 710],
      ],
      "2C": [
        [1801, 710],
        [2203, 750],
        [2203, 910],
        [1801, 912],
      ],
      "1C": [
        [1801, 912],
        [2203, 910],
        [2203, 1102],
        [1801, 1137],
      ],
    },
  },
  bak: {
    id: "bak",
    name: "Baksiden",
    width: 2576,
    height: 1449,
    variants: {
      "dag-sommer": bakSommerDagImg,
      "dag-vinter": bakVinterDagImg,
      "natt-sommer": bakSommerNattImg,
      "natt-vinter": bakVinterNattImg,
    },
    apartments: {
      // Sett bakfra: D til venstre, C til høyre. Gavlbalkongene stikker ut på hver side.
      "3D": [
        [318, 373],
        [1290, 373],
        [1290, 624],
        [250, 624],
        [250, 520],
        [318, 520],
      ],
      "2D": [
        [250, 624],
        [1290, 624],
        [1290, 833],
        [250, 833],
      ],
      "1D": [
        [250, 833],
        [1290, 833],
        [1290, 1037],
        [250, 1037],
      ],
      "3C": [
        [1290, 373],
        [2153, 373],
        [2153, 530],
        [2351, 530],
        [2351, 624],
        [1290, 624],
      ],
      "2C": [
        [1290, 624],
        [2351, 624],
        [2351, 833],
        [1290, 833],
      ],
      "1C": [
        [1290, 833],
        [2351, 833],
        [2351, 1037],
        [1290, 1037],
      ],
    },
  },
  side2: {
    id: "side2",
    name: "Venstre side",
    width: 2576,
    height: 1449,
    variants: {
      "dag-sommer": side2SommerDagImg,
      "dag-vinter": side2VinterDagImg,
      "natt-sommer": side2SommerNattImg,
      "natt-vinter": side2VinterNattImg,
    },
    apartments: {
      // Baksiden til venstre i bildet (D lengst unna, C nærmest), venstre gavl til høyre (C bak med balkong, A foran)
      "3D": [
        [382, 530],
        [795, 384],
        [795, 676],
        [382, 712],
      ],
      "2D": [
        [382, 712],
        [795, 676],
        [795, 894],
        [382, 893],
      ],
      "1D": [
        [382, 893],
        [795, 894],
        [795, 1114],
        [382, 1064],
      ],
      "3C": [
        [795, 384],
        [1554, 116],
        [2026, 331],
        [2026, 668],
        [1554, 610],
        [795, 676],
      ],
      "2C": [
        [795, 676],
        [1554, 610],
        [2026, 668],
        [2026, 898],
        [1554, 895],
        [795, 894],
      ],
      "1C": [
        [795, 894],
        [1554, 895],
        [2026, 898],
        [2026, 1134],
        [1554, 1207],
        [795, 1114],
      ],
      "3A": [
        [2026, 331],
        [2294, 453],
        [2294, 701],
        [2026, 668],
      ],
      "2A": [
        [2026, 668],
        [2294, 701],
        [2294, 899],
        [2026, 898],
      ],
      "1A": [
        [2026, 898],
        [2294, 899],
        [2294, 1092],
        [2026, 1134],
      ],
    },
  },
};

// Gjør om punktene til strengen som <polygon points="..."> forventer
export function toPointsString(points: Point[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}
