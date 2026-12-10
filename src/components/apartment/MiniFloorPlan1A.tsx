import React from "react";
import type { RoomId1A } from "../../data/apartment1a";

interface MiniFloorPlan1AProps {
  activeRoom: RoomId1A;
  onSelectRoom: (room: RoomId1A) => void;
}

// Farger: lyse beige rom, gråe streker, blå-lilla for rommet man står i
const ROOM_BG = "bg-[#F1EDE6]";
const ACTIVE_BG = "bg-[#6C7CE6]";
const LINE = "border-[#CFC8BE]";

export const MiniFloorPlan1A: React.FC<MiniFloorPlan1AProps> = ({
  activeRoom,
  onSelectRoom,
}) => {
  const isLivingOrKitchenActive =
    activeRoom === "stue" || activeRoom === "kjokken";
  const isGangActive = activeRoom === "gang1" || activeRoom === "gang2";

  const getRoomButtonStyle = (room: RoomId1A) => {
    const isActive = activeRoom === room;
    return `relative z-10 flex items-center justify-center border ${LINE} text-[10px] font-medium transition-colors cursor-pointer select-none ${
      isActive
        ? `${ACTIVE_BG} text-white font-semibold`
        : `${ROOM_BG} text-[#1A1A1A] hover:bg-[#EEEEFD]`
    }`;
  };

  // Tekstfarge for soner som ligger oppå en samlet bakgrunn (stue/kjøkken og gang)
  const zoneTextStyle = (room: RoomId1A, groupActive: boolean) =>
    activeRoom === room
      ? "text-white font-semibold"
      : groupActive
        ? "text-white/85 hover:bg-white/10"
        : "text-[#1A1A1A] hover:bg-[#EEEEFD]/70";

  const renderLabel = (room: RoomId1A, label: string) => (
    <span className="flex items-center gap-1 px-1 text-center leading-tight">
      {activeRoom === room && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-white shrink-0" />
      )}
      {label}
    </span>
  );

  return (
    <div className="rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur-sm border border-[#F0F0F0] w-[255px]">
      {/* CSS Grid (12 kolonner x 7 rader) som matcher plantegningen for 1A */}
      <div className="relative grid grid-cols-12 grid-rows-7 h-[175px]">
        {/* Samlet bakgrunn for Kjøkken og Stue (venstre side) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 grid grid-cols-12 grid-rows-7 ${
            isLivingOrKitchenActive ? "z-[1]" : "z-0"
          }`}
        >
          {/* Kjøkkennisje (øverst) */}
          <div
            className={`col-start-3 col-span-3 row-start-1 row-span-2 border-t border-l border-r ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Spisestue + Stue (nedre del) */}
          <div
            className={`col-start-1 col-span-5 row-start-3 row-span-4 border ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Skjuler innvendig skillelinje mellom kjøkkennisje og spiseplass */}
          <div
            className={`col-start-3 col-span-3 row-start-3 h-[2px] -mt-[1px] mx-[1px] transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
        </div>

        {/* Samlet L-formet bakgrunn for Gang */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 grid grid-cols-12 grid-rows-7 ${
            isGangActive ? "z-[1]" : "z-0"
          }`}
        >
          {/* Inngangsparti (vertikal del) */}
          <div
            className={`col-start-6 col-span-2 row-start-1 row-span-4 border ${LINE} transition-colors ${
              isGangActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Indre gang (horisontal arm) */}
          <div
            className={`col-start-6 col-span-5 row-start-4 row-span-1 border ${LINE} transition-colors ${
              isGangActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Skjuler innvendig skillelinje i L-hjørnet */}
          <div
            className={`col-start-6 col-span-2 row-start-4 h-[2px] -mt-[1px] mx-[1px] transition-colors ${
              isGangActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
        </div>

        {/* Klikkbar sone: Kjøkken */}
        <button
          type="button"
          onClick={() => onSelectRoom("kjokken")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-3 col-span-3 row-start-1 row-span-3 ${zoneTextStyle(
            "kjokken",
            isLivingOrKitchenActive,
          )}`}
        >
          {renderLabel("kjokken", "Kjøkken")}
        </button>

        {/* Klikkbar sone: Stue */}
        <button
          type="button"
          onClick={() => onSelectRoom("stue")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-1 col-span-5 row-start-4 row-span-3 ${zoneTextStyle(
            "stue",
            isLivingOrKitchenActive,
          )}`}
        >
          {renderLabel("stue", "Stue")}
        </button>

        {/* Klikkbar sone: Gang (inngangsparti) */}
        <button
          type="button"
          onClick={() => onSelectRoom("gang1")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-6 col-span-2 row-start-1 row-span-3 ${zoneTextStyle(
            "gang1",
            isGangActive,
          )}`}
        >
          {renderLabel("gang1", "Gang")}
        </button>

        {/* Klikkbar sone: Gang (indre del) */}
        <button
          type="button"
          onClick={() => onSelectRoom("gang2")}
          className={`relative z-10 flex items-center justify-center text-[9px] font-medium transition-colors cursor-pointer select-none col-start-6 col-span-5 row-start-4 row-span-1 ${zoneTextStyle(
            "gang2",
            isGangActive,
          )}`}
        >
          {renderLabel("gang2", "Indre gang")}
        </button>

        {/* Bad */}
        <button
          type="button"
          onClick={() => onSelectRoom("bad")}
          className={`${getRoomButtonStyle("bad")} col-start-8 col-span-2 row-start-1 row-span-3`}
        >
          {renderLabel("bad", "Bad")}
        </button>

        {/* Soverom 2 */}
        <button
          type="button"
          onClick={() => onSelectRoom("soverom2")}
          className={`${getRoomButtonStyle("soverom2")} col-start-10 col-span-3 row-start-1 row-span-3`}
        >
          {renderLabel("soverom2", "Sov. 2")}
        </button>

        {/* Bod */}
        <button
          type="button"
          onClick={() => onSelectRoom("bod")}
          className={`${getRoomButtonStyle("bod")} col-start-11 col-span-2 row-start-4 row-span-1`}
        >
          {renderLabel("bod", "Bod")}
        </button>

        {/* Soverom 1 */}
        <button
          type="button"
          onClick={() => onSelectRoom("soverom1")}
          className={`${getRoomButtonStyle("soverom1")} col-start-6 col-span-7 row-start-5 row-span-2`}
        >
          {renderLabel("soverom1", "Sov. 1")}
        </button>

        {/* Terrasse */}
        <button
          type="button"
          onClick={() => onSelectRoom("terrasse")}
          className={`${getRoomButtonStyle("terrasse")} col-start-1 col-span-5 row-start-7 row-span-1`}
        >
          {renderLabel("terrasse", "Terrasse")}
        </button>
      </div>
    </div>
  );
};
