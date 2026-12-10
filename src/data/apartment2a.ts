import gangImg from "../assets/apartments/2a/2Agang.jpg";
import stueImg from "../assets/apartments/2a/2Astue.jpg";
import kjokkenImg from "../assets/apartments/2a/2Akjokken.jpg";
import badImg from "../assets/apartments/2a/2Abad.jpg";
import vaskeromImg from "../assets/apartments/2a/2Avaskerom.jpg";
import soverom1Img from "../assets/apartments/2a/2Asoverom1.jpg";
import soverom2Img from "../assets/apartments/2a/2Asoverom2.jpg";
import terrasseDagSommerImg from "../assets/apartments/2a/2Asommerdag.jpg";
import terrasseDagVinterImg from "../assets/apartments/2a/2Avinterdag.jpg";
import terrasseNattSommerImg from "../assets/apartments/2a/2Asommernatt.jpg";
import terrasseNattVinterImg from "../assets/apartments/2a/2Avinternatt.jpg";
import type { Season, TimeOfDay } from "./apartment3a";

export type RoomId2A =
  | "gang"
  | "stue"
  | "kjokken"
  | "bad"
  | "vaskerom"
  | "soverom1"
  | "soverom2"
  | "terrasse";

export interface RoomHotspot2A {
  id: string;
  label: string;
  targetRoom: RoomId2A;
  x: number;
  y: number;
  iconType: "forward" | "turn" | "left" | "right";
}

export interface RoomConfig2A {
  id: RoomId2A;
  name: string;
  title: string;
  subtitle: string;
  image: string;
  variants?: Record<`${TimeOfDay}-${Season}`, string>;
  hotspots: RoomHotspot2A[];
}

export const APARTMENT_2A_ROOMS: Record<RoomId2A, RoomConfig2A> = {
  // Under GANG:
  gang: {
    id: "gang",
    name: "Gang",
    title: "Gang",
    subtitle:
      "Du står i inngangen. Klikk på en pil eller et rom i plantegningen for å gå videre.",
    image: gangImg,
    hotspots: [
      {
        id: "2a-gang-til-vaskerom",
        label: "Vaskerom",
        targetRoom: "vaskerom",
        x: 23.5, // Litt justert inn mot dørbladet til venstre
        y: 53.5,
        iconType: "left", // Peker mot døra til venstre
      },
      {
        id: "2a-gang-til-stue",
        label: "Stue og kjøkken",
        targetRoom: "stue",
        x: 35.5,
        y: 61.5,
        iconType: "left", // Peker inn og til venstre mot stueåpningen
      },
      {
        id: "2a-gang-til-soverom2",
        label: "Soverom 2",
        targetRoom: "soverom2",
        x: 49.5,
        y: 54.5,
        iconType: "forward", // Peker rett frem inn døra i enden
      },
      {
        id: "2a-gang-til-soverom1",
        label: "Soverom 1",
        targetRoom: "soverom1",
        x: 63.5,
        y: 54.5,
        iconType: "right", // Peker mot første dør til høyre
      },
      {
        id: "2a-gang-til-bad",
        label: "Bad",
        targetRoom: "bad",
        x: 75.5,
        y: 53.5,
        iconType: "right", // Peker mot badet til høyre
      },
    ],
  },

  // Under STUE:
  stue: {
    id: "stue",
    name: "Stue",
    title: "Stue",
    subtitle: "Lys stue med store vinduer og utgang til terrassen.",
    image: stueImg,
    hotspots: [
      {
        id: "2a-stue-til-terrasse",
        label: "Terrasse",
        targetRoom: "terrasse",
        x: 49,
        y: 48,
        iconType: "forward", // Rett frem ut skyvedøra
      },
      {
        id: "2a-stue-til-gang",
        label: "Snu deg: gang",
        targetRoom: "gang",
        x: 8,
        y: 62,
        iconType: "turn", // "Snu-pil" siden man skal snu seg 180° for å se ut i gangen igjen
      },
      {
        id: "2a-stue-snu-kjokken",
        label: "Snu deg: kjøkken",
        targetRoom: "kjokken",
        x: 50,
        y: 84,
        iconType: "turn", // "Snu-pil" siden man skal "se bakover" på kjøkkenbenken
      },
    ],
  },
  kjokken: {
    id: "kjokken",
    name: "Kjøkken",
    title: "Kjøkken og spisestue",
    subtitle: "Åpen løsning med kjøkkenbenk langs veggen og spiseplass.",
    image: kjokkenImg,
    hotspots: [
      {
        id: "2a-kjokken-til-gang",
        label: "Gang",
        targetRoom: "gang",
        x: 12,
        y: 64,
        iconType: "turn",
      },
      {
        id: "2a-kjokken-snu-stue",
        label: "Snu deg: stue",
        targetRoom: "stue",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
  bad: {
    id: "bad",
    name: "Bad",
    title: "Bad",
    subtitle:
      "Dusj med glassvegg, vegghengt toalett og plass til vaskemaskin og tørketrommel.",
    image: badImg,
    hotspots: [
      {
        id: "2a-bad-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
  vaskerom: {
    id: "vaskerom",
    name: "Vaskerom",
    title: "Vaskerom",
    subtitle:
      "Plass til vaskemaskin og tørketrommel, med hyller og oppbevaring.",
    image: vaskeromImg,
    hotspots: [
      {
        id: "2a-vaskerom-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
  soverom1: {
    id: "soverom1",
    name: "Soverom 1",
    title: "Soverom 1",
    subtitle: "Hovedsoverom med dobbeltseng og utsikt mot fjorden.",
    image: soverom1Img,
    hotspots: [
      {
        id: "2a-soverom1-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
  soverom2: {
    id: "soverom2",
    name: "Soverom 2",
    title: "Soverom 2",
    subtitle: "Soverom med enkeltseng, garderobeskap og arbeidsplass.",
    image: soverom2Img,
    hotspots: [
      {
        id: "2a-soverom2-til-gang",
        label: "Tilbake til gangen",
        targetRoom: "gang",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
  terrasse: {
    id: "terrasse",
    name: "Terrasse",
    title: "Terrasse",
    subtitle: "Bytt mellom dag og natt, sommer og vinter for å se utsikten.",
    image: terrasseDagSommerImg,
    variants: {
      "dag-sommer": terrasseDagSommerImg,
      "dag-vinter": terrasseDagVinterImg,
      "natt-sommer": terrasseNattSommerImg,
      "natt-vinter": terrasseNattVinterImg,
    },
    hotspots: [
      {
        id: "2a-terrasse-til-stue",
        label: "Tilbake inn i stua",
        targetRoom: "stue",
        x: 50,
        y: 84,
        iconType: "turn",
      },
    ],
  },
};
