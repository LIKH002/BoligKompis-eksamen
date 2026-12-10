import React from "react";
import type { RoomId } from "../../data/apartment3a";

interface MiniFloorPlanProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
}

// Farger: lyse beige rom, gråe streker, blå-lilla for rommet man står i
const ROOM_BG = "bg-[#F1EDE6]";
const ACTIVE_BG = "bg-[#6C7CE6]";
const LINE = "border-[#CFC8BE]";

export const MiniFloorPlan: React.FC<MiniFloorPlanProps> = ({
  activeRoom,
  onSelectRoom,
}) => {
  const isLivingOrKitchenActive =
    activeRoom === "stue" || activeRoom === "kjokken";

  const getRoomButtonStyle = (room: RoomId) => {
    const isActive = activeRoom === room;
    return `relative z-10 flex items-center justify-center border ${LINE} text-[10px] font-medium transition-colors cursor-pointer select-none ${
      isActive
        ? `${ACTIVE_BG} text-white font-semibold`
        : `${ROOM_BG} text-[#1A1A1A] hover:bg-[#EEEEFD]`
    }`;
  };

  const renderLabel = (room: RoomId, label: string) => (
    <span className="flex items-center gap-1 px-1 text-center leading-tight">
      {activeRoom === room && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-white shrink-0" />
      )}
      {label}
    </span>
  );

  return (
    <div className="rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur-sm border border-[#F0F0F0] w-[245px]">
      {/* CSS Grid (12 kolonner x 6 rader) som speiler planløsningen for 3A */}
      <div
        className={`relative grid grid-cols-12 grid-rows-6 h-[160px] border ${LINE} ${ROOM_BG}`}
      >
        {/* Samlet L-formet bakgrunn for Kjøkken og stue */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 grid grid-cols-12 grid-rows-6 ${
            isLivingOrKitchenActive ? "z-[1]" : "z-0"
          }`}
        >
          {/* Øvre del av Kjøkken/stue (kolonne 8-12, rad 1-4) */}
          <div
            className={`col-start-8 col-span-5 row-start-1 row-span-4 border ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
          {/* Nedre del av Kjøkken/stue (kolonne 6-12, rad 5-6) */}
          <div
            className={`col-start-6 col-span-7 row-start-5 row-span-2 border ${LINE} transition-colors ${
              isLivingOrKitchenActive ? ACTIVE_BG : ROOM_BG
            }`}
          />
        </div>

        {/* Bad (øverst til venstre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("bad")}
          className={`${getRoomButtonStyle("bad")} col-start-1 col-span-3 row-start-1 row-span-2`}
        >
          {renderLabel("bad", "Bad")}
        </button>

        {/* Gang (øverst midt-venstre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("gang")}
          className={`${getRoomButtonStyle("gang")} col-start-4 col-span-2 row-start-1 row-span-2`}
        >
          {renderLabel("gang", "Gang")}
        </button>

        {/* Vaskerom (øverst midt-høyre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("vaskerom")}
          className={`${getRoomButtonStyle("vaskerom")} col-start-6 col-span-2 row-start-1 row-span-2`}
        >
          {renderLabel("vaskerom", "Vask")}
        </button>

        {/* Soverom (nederst til venstre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("soverom")}
          className={`${getRoomButtonStyle("soverom")} col-start-1 col-span-5 row-start-3 row-span-4`}
        >
          {renderLabel("soverom", "Soverom")}
        </button>

        {/* Klikkbar sone: Kjøkken */}
        <button
          type="button"
          onClick={() => onSelectRoom("kjokken")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-8 col-span-5 row-start-1 row-span-4 ${
            activeRoom === "kjokken"
              ? "text-white font-semibold"
              : isLivingOrKitchenActive
                ? "bg-transparent text-white/90 hover:bg-white/10"
                : "bg-transparent text-[#1A1A1A] hover:bg-[#EEEEFD]/70"
          }`}
        >
          {renderLabel("kjokken", "Kjøkken")}
        </button>

        {/* Klikkbar sone: Stue */}
        <button
          type="button"
          onClick={() => onSelectRoom("stue")}
          className={`relative z-10 flex items-center justify-center text-[10px] font-medium transition-colors cursor-pointer select-none col-start-6 col-span-3 row-start-5 row-span-2 ${
            activeRoom === "stue"
              ? "text-white font-semibold"
              : isLivingOrKitchenActive
                ? "bg-transparent text-white/90 hover:bg-white/10"
                : "bg-transparent text-[#1A1A1A] hover:bg-[#EEEEFD]/70"
          }`}
        >
          {renderLabel("stue", "Stue")}
        </button>

        {/* Takterrasse (nederst til høyre) */}
        <button
          type="button"
          onClick={() => onSelectRoom("takterrasse")}
          className={`${getRoomButtonStyle("takterrasse")} col-start-9 col-span-4 row-start-5 row-span-2`}
        >
          {renderLabel("takterrasse", "Takterrasse")}
        </button>
      </div>
    </div>
  );
};
