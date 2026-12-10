import gangImg from "../assets/apartments/3a/3Agang.jpg";
import stueImg from "../assets/apartments/3a/3Astue.jpg";
import kjokkenImg from "../assets/apartments/3a/3Aspisestue.jpg";
import badImg from "../assets/apartments/3a/3Abad.jpg";
import vaskeromImg from "../assets/apartments/3a/3Avaskerom.jpg";
import soveromImg from "../assets/apartments/3a/3Asoverom.jpg";
import balkongDagSommerImg from "../assets/apartments/3a/3Asommerdag.jpg";
import balkongDagVinterImg from "../assets/apartments/3a/3Avinterdag.jpg";
import balkongNattSommerImg from "../assets/apartments/3a/3Asommernatt.jpg";
import balkongNattVinterImg from "../assets/apartments/3a/3Avinternatt.jpg";

export type RoomId =
  "gang" | "stue" | "kjokken" | "bad" | "vaskerom" | "soverom" | "takterrasse";

export type TimeOfDay = "dag" | "natt";
export type Season = "sommer" | "vinter";

export interface RoomHotspot {
  id: string;
  label: string;
  targetRoom: RoomId;
  x: number; // prosent fra venstre (0-100)
  y: number; // prosent fra topp (0-100)
  iconType: "forward" | "turn" | "left" | "right";
}

export interface RoomConfig {
  id: RoomId;
  name: string;
  title: string;
  subtitle: string;
  image: string;
  variants?: Record<`${TimeOfDay}-${Season}`, string>;
  hotspots: RoomHotspot[];
}

export const APARTMENT_3A_ROOMS: Record<RoomId, RoomConfig> = {
  gang: {
    id: "gang",
    name: "Gang",
    title: "Gang",
    subtitle:
      "Du står i inngangen. Klikk på en dør eller pilen for å gå videre.",
    image: gangImg,
    // Under gang:
    hotspots: [
      {
        id: "gang-til-vaskerom",
        label: "Vaskerom",
        targetRoom: "vaskerom",
        x: 29,
        y: 48,
        iconType: "left",
      },
      {
        id: "gang-til-stue",
        label: "Stue og kjøkken",
        targetRoom: "stue",
        x: 42,
        y: 65,
        iconType: "forward",
      },
      {
        id: "gang-til-soverom",
        label: "Soverom",
        targetRoom: "soverom",
        x: 55,
        y: 50,
        iconType: "forward",
      },
      {
        id: "gang-til-bad",
        label: "Bad",
        targetRoom: "bad",
        x: 71,
        y: 48,
        iconType: "right",
      },
    ],
  },
  stue: {
    id: "stue",
    name: "Stue",
    title: "Stue",
    subtitle: "Lys stue med store vinduer og utgang til takterrassen.",
    image: stueImg,
    // Under stue:
    hotspots: [
      {
        id: "stue-til-takterrasse",
        label: "Takterrasse",
        targetRoom: "takterrasse",
        x: 20,
        y: 50,
        iconType: "left",
      },
      {
        id: "stue-til-gang",
        label: "Gang",
        targetRoom: "gang",
        x: 8,
        y: 74,
        iconType: "turn",
      },
      {
        id: "stue-snu-kjokken",
        label: "Snu deg: kjøkken",
        targetRoom: "kjokken",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
  kjokken: {
    id: "kjokken",
    name: "Kjøkken",
    title: "Kjøkken og spisestue",
    subtitle:
      "Åpen løsning med kjøkkenbenk langs veggen, kjøkkenøy og spiseplass.",
    image: kjokkenImg,
    // Under kjokken:
    hotspots: [
      {
        id: "kjokken-til-gang",
        label: "Gang",
        targetRoom: "gang",
        x: 8,
        y: 55,
        iconType: "left",
      },
      {
        id: "kjokken-snu-stue",
        label: "Snu deg: stue",
        targetRoom: "stue",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
  bad: {
    id: "bad",
    name: "Bad",
    title: "Bad",
    subtitle: "Dusj med glassvegg, toalett og servant.",
    image: badImg,
    hotspots: [
      {
        id: "bad-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
  vaskerom: {
    id: "vaskerom",
    name: "Vaskerom",
    title: "Vaskerom",
    subtitle: "Plass til vaskemaskin og tørketrommel, med skap og hyller.",
    image: vaskeromImg,
    hotspots: [
      {
        id: "vaskerom-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
  soverom: {
    id: "soverom",
    name: "Soverom",
    title: "Soverom",
    subtitle: "Soverom med dobbeltseng, nattbord og god skapplass.",
    image: soveromImg,
    hotspots: [
      {
        id: "soverom-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
  takterrasse: {
    id: "takterrasse",
    name: "Takterrasse",
    title: "Takterrasse",
    subtitle: "Bytt mellom dag og natt, sommer og vinter for å se utsikten.",
    image: balkongDagSommerImg,
    variants: {
      "dag-sommer": balkongDagSommerImg,
      "dag-vinter": balkongDagVinterImg,
      "natt-sommer": balkongNattSommerImg,
      "natt-vinter": balkongNattVinterImg,
    },
    hotspots: [
      {
        id: "takterrasse-til-stue",
        label: "Tilbake inn i stua",
        targetRoom: "stue",
        x: 50,
        y: 82,
        iconType: "turn",
      },
    ],
  },
};
