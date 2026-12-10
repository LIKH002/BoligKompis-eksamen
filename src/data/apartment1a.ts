import gang1Img from "../assets/apartments/1a/1Agang1.jpg";
import gang2Img from "../assets/apartments/1a/1Agang2.jpg";
import stueImg from "../assets/apartments/1a/1Astue.jpg";
import kjokkenImg from "../assets/apartments/1a/1Akjokken.jpg";
import badImg from "../assets/apartments/1a/1Abad.jpg";
import soverom1Img from "../assets/apartments/1a/1Asoverom1.jpg";
import soverom2Img from "../assets/apartments/1a/1Asoverom2.jpg";
import bodImg from "../assets/apartments/1a/1Abod.jpg";
import terrasseDagSommerImg from "../assets/apartments/1a/1Asommerdag.jpg";
import terrasseDagVinterImg from "../assets/apartments/1a/1Avinterdag.jpg";
import terrasseNattSommerImg from "../assets/apartments/1a/1Asommernatt.jpg";
import terrasseNattVinterImg from "../assets/apartments/1a/1Avinternatt.jpg";
import type { Season, TimeOfDay } from "./apartment3a";

export type RoomId1A =
  | "gang1"
  | "gang2"
  | "stue"
  | "kjokken"
  | "bad"
  | "soverom1"
  | "soverom2"
  | "bod"
  | "terrasse";

export interface RoomHotspot1A {
  id: string;
  label: string;
  targetRoom: RoomId1A;
  x: number;
  y: number;
  iconType: "forward" | "turn" | "left" | "right";
}

export interface RoomConfig1A {
  id: RoomId1A;
  name: string;
  title: string;
  subtitle: string;
  image: string;
  variants?: Record<`${TimeOfDay}-${Season}`, string>;
  hotspots: RoomHotspot1A[];
}

export const APARTMENT_1A_ROOMS: Record<RoomId1A, RoomConfig1A> = {
  gang1: {
    id: "gang1",
    name: "Gang",
    title: "Gang – inngangsparti",
    subtitle:
      "Du står i inngangen. Gå inn til stue og kjøkken til høyre, eller videre innover i gangen til venstre.",
    image: gang1Img,
    hotspots: [
      {
        id: "1a-gang1-til-gang2",
        label: "Bad, soverom og bod",
        targetRoom: "gang2",
        x: 36,
        y: 58,
        iconType: "forward",
      },
      {
        id: "1a-gang1-til-stue",
        label: "Stue og kjøkken",
        targetRoom: "stue",
        x: 71,
        y: 58,
        iconType: "right",
      },
    ],
  },
  gang2: {
    id: "gang2",
    name: "Indre gang",
    title: "Gang – indre del",
    subtitle:
      "Herfra har du inngang til bad, begge soverommene og innvendig bod.",
    image: gang2Img,
    hotspots: [
      {
        id: "1a-gang2-til-bad",
        label: "Bad",
        targetRoom: "bad",
        x: 24,
        y: 54,
        iconType: "left",
      },
      {
        id: "1a-gang2-til-soverom2",
        label: "Soverom 2",
        targetRoom: "soverom2",
        x: 42,
        y: 54,
        iconType: "left",
      },
      {
        id: "1a-gang2-til-bod",
        label: "Bod",
        targetRoom: "bod",
        x: 50,
        y: 54,
        iconType: "forward",
      },
      {
        id: "1a-gang2-til-soverom1",
        label: "Soverom 1",
        targetRoom: "soverom1",
        x: 64,
        y: 54,
        iconType: "right",
      },
      {
        id: "1a-gang2-til-gang1",
        label: "Tilbake til inngangen",
        targetRoom: "gang1",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  stue: {
    id: "stue",
    name: "Stue",
    title: "Stue",
    subtitle: "Lys stue med direkte utgang til markterrasse mot bakgården.",
    image: stueImg,
    hotspots: [
      {
        id: "1a-stue-til-gang",
        label: "Gang",
        targetRoom: "gang1",
        x: 11,
        y: 56,
        iconType: "left",
      },
      {
        id: "1a-stue-til-terrasse",
        label: "Terrasse",
        targetRoom: "terrasse",
        x: 48,
        y: 52,
        iconType: "forward",
      },
      {
        id: "1a-stue-snu-kjokken",
        label: "Snu deg: kjøkken",
        targetRoom: "kjokken",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  kjokken: {
    id: "kjokken",
    name: "Kjøkken",
    title: "Kjøkken og spisestue",
    subtitle: "Åpen løsning med kjøkkennisje og spiseplass.",
    image: kjokkenImg,
    hotspots: [
      {
        id: "1a-kjokken-til-gang",
        label: "Gang",
        targetRoom: "gang1",
        x: 74,
        y: 56,
        iconType: "right",
      },
      {
        id: "1a-kjokken-snu-stue",
        label: "Snu deg: stue",
        targetRoom: "stue",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  bad: {
    id: "bad",
    name: "Bad",
    title: "Bad",
    subtitle:
      "Dusj med glassvegg, vegghengt toalett og baderomsinnredning med speil.",
    image: badImg,
    hotspots: [
      {
        id: "1a-bad-til-gang2",
        label: "Tilbake til gangen",
        targetRoom: "gang2",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  soverom1: {
    id: "soverom1",
    name: "Soverom 1",
    title: "Soverom 1",
    subtitle:
      "Romslig hovedsoverom med dobbeltseng, garderobeskap og utsyn mot bakgården.",
    image: soverom1Img,
    hotspots: [
      {
        id: "1a-soverom1-til-gang2",
        label: "Tilbake til gangen",
        targetRoom: "gang2",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  soverom2: {
    id: "soverom2",
    name: "Soverom 2",
    title: "Soverom 2",
    subtitle:
      "Soverom med enkeltseng, garderobeskap og skrivebord mot bakgården.",
    image: soverom2Img,
    hotspots: [
      {
        id: "1a-soverom2-til-gang2",
        label: "Tilbake til gangen",
        targetRoom: "gang2",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  bod: {
    id: "bod",
    name: "Bod",
    title: "Bod",
    subtitle: "Praktisk innvendig bod med reol og god lagringsplass.",
    image: bodImg,
    hotspots: [
      {
        id: "1a-bod-til-gang2",
        label: "Tilbake til gangen",
        targetRoom: "gang2",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
  terrasse: {
    id: "terrasse",
    name: "Terrasse",
    title: "Terrasse",
    subtitle: "Bytt mellom dag og natt, sommer og vinter for å se uteplassen.",
    image: terrasseDagSommerImg,
    variants: {
      "dag-sommer": terrasseDagSommerImg,
      "dag-vinter": terrasseDagVinterImg,
      "natt-sommer": terrasseNattSommerImg,
      "natt-vinter": terrasseNattVinterImg,
    },
    hotspots: [
      {
        id: "1a-terrasse-til-stue",
        label: "Tilbake inn i stua",
        targetRoom: "stue",
        x: 50,
        y: 85,
        iconType: "turn",
      },
    ],
  },
};
