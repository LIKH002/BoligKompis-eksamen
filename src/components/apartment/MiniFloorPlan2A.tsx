import React from "react";
import type { RoomId2A } from "../../data/apartment2a";

interface MiniFloorPlan2AProps {
  activeRoom: RoomId2A;
  onSelectRoom: (room: RoomId2A) => void;
}

// Farger: lyse beige rom, gråe streker, blå-lilla for rommet man står i
const ROOM_BG = "bg-[#F1EDE6]";
const ACTIVE_BG = "bg-[#6C7CE6]";
const LINE = "border-[#CFC8BE]";

export const MiniFloorPlan2A: React.FC<MiniFloorPlan2AProps> = ({
  activeRoom,
  onSelectRoom,
}) => {
  const isLivingOrKitchenActive =
    activeRoom === "stue" || activeRoom === "kjokken";

  const getRoomButtonStyle = (room: RoomId2A) => {
    const isActive = activeRoom === room;
    return `relative z-10 flex items-center justify-center border ${LINE} text-[10px] font-medium transition-colors cursor-pointer select-none ${
      isActive
        ? `${ACTIVE_BG} text-white font-semibold`
        : `${ROOM_BG} text-[#1A1A1A] hover:bg-[#EEEEFD]`
    }`;
  };

  // Tekstfarge for stue/kjøkken, som ligger oppå en samlet bakgrunn
  const zoneTextStyle = (room: RoomId2A) =>
    activeRoom === room
      ? "text-white font-semibold"
      : isLivingOrKitchenActive
        ? "text-white/85 hover:bg-white/10"
        : "text-[#1A1A1A] hover:bg-[#EEEEFD]/70";

  const renderLabel = (room: RoomId2A, label: string) => (
    <span className="flex items-center gap-1 px-1 text-center leading-tight">
      {activeRoom === room && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-white shrink-0" />
      )}
      {label}
    </span>
  );

  return (
    <div className="rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur-sm border border-[#F0F0F0] w-[255px]">
      {/* CSS Grid (12 kolonner x 7 rader) som matcher plantegningen for 2A */}
      <div className="relative grid grid-cols-12 grid-rows-7 h-[175px]">
        {/* Samlet L-formet bakgrunn for Kjøkken og Stue (høyre side) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 grid grid-cols-12 grid-rows-7 ${
            isLivingOrKitchenActive ? "z-[1]" : "z-0"
          }`}
        >
          {/* Kjøkken (øverst til høyre) */}
          <div
            className={`col-start-9 col-span-4 row-start-1 row-span-3 border ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Stue (nederst til høyre) */}
          <div
            className={`col-start-7 col-span-6 row-start-4 row-span-3 border ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Skjuler innvendig skillelinje mellom Kjøkken og Stue */}
          <div
            className={`col-start-9 col-span-4 row-start-4 h-[2px] -mt-[1px] mx-[1px] transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
        </div>

        {/* Bad (øverst til venstre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("bad")}
          className={`${getRoomButtonStyle("bad")} col-start-1 col-span-4 row-start-1 row-span-2`}
        >
          {renderLabel("bad", "Bad")}
        </button>

        {/* Soverom 1 (nederst til venstre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("soverom1")}
          className={`${getRoomButtonStyle("soverom1")} col-start-1 col-span-4 row-start-3 row-span-4`}
        >
          {renderLabel("soverom1", "Sov. 1")}
        </button>

        {/* Gang (øverst/midten) */}
        <button
          type="button"
          onClick={() => onSelectRoom("gang")}
          className={`${getRoomButtonStyle("gang")} col-start-5 col-span-2 row-start-1 row-span-4`}
        >
          {renderLabel("gang", "Gang")}
        </button>

        {/* Soverom 2 (nederst i midten, under gangen) */}
        <button
          type="button"
          onClick={() => onSelectRoom("soverom2")}
          className={`${getRoomButtonStyle("soverom2")} col-start-5 col-span-2 row-start-5 row-span-2`}
        >
          {renderLabel("soverom2", "Sov. 2")}
        </button>

        {/* Vaskerom (øverst til høyre for gangen) */}
        <button
          type="button"
          onClick={() => onSelectRoom("vaskerom")}
          className={`${getRoomButtonStyle("vaskerom")} col-start-7 col-span-2 row-start-1 row-span-3`}
        >
          {renderLabel("vaskerom", "Vask")}
        </button>

        {/* Klikkbar sone: Kjøkken */}
        <button
          type="button"
          onClick={() => onSelectRoom("kjokken")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-9 col-span-4 row-start-1 row-span-3 ${zoneTextStyle(
            "kjokken",
          )}`}
        >
          {renderLabel("kjokken", "Kjøkken")}
        </button>

        {/* Klikkbar sone: Stue */}
        <button
          type="button"
          onClick={() => onSelectRoom("stue")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-7 col-span-6 row-start-4 row-span-3 ${zoneTextStyle(
            "stue",
          )}`}
        >
          {renderLabel("stue", "Stue")}
        </button>

        {/* Balkong / Terrasse (nederst til høyre, under stua) */}
        <button
          type="button"
          onClick={() => onSelectRoom("terrasse")}
          className={`${getRoomButtonStyle("terrasse")} col-start-7 col-span-6 row-start-7 row-span-1`}
        >
          {renderLabel("terrasse", "Balkong")}
        </button>
      </div>
    </div>
  );
};
