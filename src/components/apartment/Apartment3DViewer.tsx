import React, { useEffect, useMemo, useState } from "react";
import { ArrowUp, RotateCcw, X, ArrowLeft, ArrowRight } from "lucide-react";
import {
  APARTMENT_3A_ROOMS,
  type RoomConfig,
  type RoomId,
  type Season,
  type TimeOfDay,
} from "../../data/apartment3a";
import {
  APARTMENT_2A_ROOMS,
  type RoomConfig2A,
  type RoomId2A,
} from "../../data/apartment2a";
import {
  APARTMENT_1A_ROOMS,
  type RoomConfig1A,
  type RoomId1A,
} from "../../data/apartment1a";
import { MiniFloorPlan } from "./MiniFloorPlan";
import { MiniFloorPlan2A } from "./MiniFloorPlan2A";
import { MiniFloorPlan1A } from "./MiniFloorPlan1A";
import {
  DEFAULT_KITCHEN_SELECTION,
  Kitchen3ALayers,
  KitchenCustomizerActionButtons,
  KitchenCustomizerControls,
  type KitchenSelection,
} from "./KitchenCustomizer3A";

type ApartmentKey = "3a" | "2a" | "1a";
type AnyRoomId = RoomId | RoomId2A | RoomId1A;
type AnyRoomConfig = RoomConfig | RoomConfig2A | RoomConfig1A;

interface Apartment3DViewerProps {
  apartment?: ApartmentKey;
  initialRoom?: AnyRoomId;
  onClose: () => void;
}

export const Apartment3DViewer: React.FC<Apartment3DViewerProps> = ({
  apartment = "3a",
  initialRoom,
  onClose,
}) => {
  const defaultRoom: AnyRoomId =
    initialRoom ?? (apartment === "1a" ? "gang1" : "gang");

  const [currentRoom, setCurrentRoom] = useState<AnyRoomId>(defaultRoom);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("dag");
  const [season, setSeason] = useState<Season>("sommer");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Tilpasning av kjøkken i 3A
  const [isCustomizingKitchen, setIsCustomizingKitchen] = useState(false);
  const [kitchenSelection, setKitchenSelection] = useState<KitchenSelection>(
    DEFAULT_KITCHEN_SELECTION,
  );

  const rooms = (
    apartment === "1a"
      ? APARTMENT_1A_ROOMS
      : apartment === "2a"
        ? APARTMENT_2A_ROOMS
        : APARTMENT_3A_ROOMS
  ) as Record<string, AnyRoomConfig>;

  const room = rooms[currentRoom] ?? Object.values(rooms)[0];
  const hasVariants = Boolean(room.variants);

  const isKitchen3A =
    apartment === "3a" &&
    (currentRoom === "kjokken" || room.title.toLowerCase().includes("kjøkken"));

  const activeImage = useMemo(() => {
    if (room.variants) {
      return room.variants[`${timeOfDay}-${season}`];
    }
    return room.image;
  }, [room, timeOfDay, season]);

  const dynamicTitle = useMemo(() => {
    if (!room.variants) return room.title;
    const suffixMap: Record<`${TimeOfDay}-${Season}`, string> = {
      "dag-sommer": "sommerdag",
      "dag-vinter": "vinterdag",
      "natt-sommer": "sommernatt",
      "natt-vinter": "vinternatt",
    };
    return `${room.title} – ${suffixMap[`${timeOfDay}-${season}`]}`;
  }, [room, timeOfDay, season]);

  // Forhåndslast alle rombilder slik at klikk føles umiddelbare
  useEffect(() => {
    Object.values(rooms).forEach((r) => {
      const img = new Image();
      img.src = r.image;
      if (r.variants) {
        Object.values(r.variants).forEach((variantSrc) => {
          const vImg = new Image();
          vImg.src = variantSrc;
        });
      }
    });
  }, [rooms]);

  // Lukk med Escape-tasten
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleNavigate = (targetRoom: AnyRoomId) => {
    if (targetRoom === currentRoom) return;
    setIsCustomizingKitchen(false);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentRoom(targetRoom);
      setIsTransitioning(false);
    }, 180);
  };

  const renderMiniFloorPlan = () => {
    if (apartment === "1a") {
      return (
        <MiniFloorPlan1A
          activeRoom={currentRoom as RoomId1A}
          onSelectRoom={handleNavigate}
        />
      );
    }
    if (apartment === "2a") {
      return (
        <MiniFloorPlan2A
          activeRoom={currentRoom as RoomId2A}
          onSelectRoom={handleNavigate}
        />
      );
    }
    return (
      <MiniFloorPlan
        activeRoom={currentRoom as RoomId}
        onSelectRoom={handleNavigate}
      />
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-slate-950 select-none md:items-center md:justify-center md:overflow-hidden">
      {/* Mobil topplinje: tittel, beskrivelse og avslutt-knapp over bildet */}
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 md:hidden">
        <div className="min-w-0">
          <h2 className="text-base font-bold tracking-tight text-white">
            {dynamicTitle}
          </h2>
          <p className="mt-0.5 text-xs leading-snug text-white/75">
            {room.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] shadow-md transition hover:bg-[#EEEEFD] hover:text-[#6C7CE6] cursor-pointer"
        >
          <X className="h-3.5 w-3.5 stroke-[2.5]" />
          Avslutt
        </button>
      </div>

      {/* Hovedvisning: 3D-bildet */}
      <div className="relative flex w-full max-w-full aspect-video items-center justify-center bg-black shadow-2xl md:max-h-screen">
        <div
          className={`h-full w-full transition-all duration-300 ease-out overflow-hidden ${
            isTransitioning ? "scale-102 opacity-70" : "scale-100 opacity-100"
          }`}
        >
          {isKitchen3A ? (
            <Kitchen3ALayers
              baseImage={activeImage}
              selection={kitchenSelection}
            />
          ) : (
            <img
              src={activeImage}
              alt={dynamicTitle}
              className="h-full w-full object-cover pointer-events-none"
            />
          )}
        </div>

        {/* Svak vignettering så hvite knapper og piler syns mot lyse bilder */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/15" />

        {/* Klikkbare hotspots (skjules mens man tilpasser kjøkkenet) */}
        {!isCustomizingKitchen &&
          room.hotspots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleNavigate(spot.targetRoom)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 md:gap-1.5 cursor-pointer z-20"
            >
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#1A1A1A] shadow-md transition group-hover:bg-[#EEEEFD] group-hover:scale-105 whitespace-nowrap md:px-3.5 md:py-1 md:text-[11px]">
                {spot.label}
              </span>
              <span className="flex h-7 w-7 items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] transition group-hover:scale-110 md:h-10 md:w-10">
                {spot.iconType === "turn" && (
                  <RotateCcw className="h-5 w-5 stroke-[2.5] md:h-7 md:w-7" />
                )}
                {spot.iconType === "forward" && (
                  <ArrowUp className="h-6 w-6 stroke-[3] md:h-8 md:w-8" />
                )}
                {spot.iconType === "left" && (
                  <ArrowLeft className="h-6 w-6 stroke-[3] md:h-8 md:w-8" />
                )}
                {spot.iconType === "right" && (
                  <ArrowRight className="h-6 w-6 stroke-[3] md:h-8 md:w-8" />
                )}
              </span>
            </button>
          ))}

        {/* Kjøkkentilpasning for 3A */}
        {isKitchen3A && (
          <KitchenCustomizerControls
            isEditing={isCustomizingKitchen}
            onToggleEditing={setIsCustomizingKitchen}
            selection={kitchenSelection}
            onChange={setKitchenSelection}
          />
        )}

        {/* Desktop: Dag/natt og sommer/vinter */}
        {hasVariants && (
          <div className="hidden md:flex absolute bottom-4 left-4 flex-col gap-2 z-30">
            <span className="text-[10px] font-bold text-white tracking-wider uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              Se utsikten
            </span>
            <ToggleGroup
              value={timeOfDay}
              onChange={setTimeOfDay}
              options={[
                { value: "dag", label: "Dag" },
                { value: "natt", label: "Natt" },
              ]}
            />
            <ToggleGroup
              value={season}
              onChange={setSeason}
              options={[
                { value: "sommer", label: "Sommer" },
                { value: "vinter", label: "Vinter" },
              ]}
            />
          </div>
        )}

        {/* Desktop: Bunn-høyre klikkbart minikart */}
        <div className="hidden md:flex absolute bottom-4 right-4 z-30 origin-bottom-right scale-90 flex-col items-start gap-2">
          <span className="text-[11px] font-bold tracking-wider text-white uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            Plantegning – klikk for å gå dit
          </span>
          {renderMiniFloorPlan()}
        </div>

        {/* Desktop: Topp-venstre hvitt infokort */}
        <div className="hidden md:block absolute top-4 left-4 max-w-sm rounded-xl bg-white/95 px-4 py-3 text-[#1A1A1A] shadow-md backdrop-blur-sm z-30">
          <h2 className="text-base font-bold tracking-tight">{dynamicTitle}</h2>
          <p className="mt-0.5 text-xs text-[#444444]">{room.subtitle}</p>
        </div>

        {/* Desktop: Topp-høyre Avslutt-knapp */}
        <button
          type="button"
          onClick={onClose}
          className="hidden md:flex absolute top-4 right-4 items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] shadow-md transition hover:bg-[#EEEEFD] hover:text-[#6C7CE6] cursor-pointer z-30"
        >
          <X className="h-3.5 w-3.5 stroke-[2.5]" />
          Avslutt 3D-visning
        </button>
      </div>

      {/* Mobil bunnpanel: kjøkkentilpasning, utsiktsvalg og minikart under bildet */}
      <div className="flex flex-1 flex-col items-center justify-start gap-4 px-4 pt-4 pb-8 md:hidden">
        {isKitchen3A && (
          <KitchenCustomizerActionButtons
            isEditing={isCustomizingKitchen}
            onToggleEditing={setIsCustomizingKitchen}
            selection={kitchenSelection}
            onChange={setKitchenSelection}
          />
        )}

        {hasVariants && (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider text-white/80 uppercase">
              Se utsikten
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <ToggleGroup
                value={timeOfDay}
                onChange={setTimeOfDay}
                options={[
                  { value: "dag", label: "Dag" },
                  { value: "natt", label: "Natt" },
                ]}
              />
              <ToggleGroup
                value={season}
                onChange={setSeason}
                options={[
                  { value: "sommer", label: "Sommer" },
                  { value: "vinter", label: "Vinter" },
                ]}
              />
            </div>
          </div>
        )}

        <div className="flex w-full flex-col items-center gap-2">
          <span className="text-[10px] font-bold tracking-wider text-white/80 uppercase">
            Plantegning – klikk for å gå dit
          </span>
          {renderMiniFloorPlan()}
        </div>
      </div>
    </div>
  );
};

interface ToggleGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}

// Hvit pille med blå-lilla markering på valgt alternativ
function ToggleGroup<T extends string>({
  value,
  onChange,
  options,
}: ToggleGroupProps<T>) {
  return (
    <div className="inline-flex rounded-full bg-white/95 p-0.5 shadow-md">
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={`flex-1 rounded-full px-4 py-1 text-center text-[10px] font-bold transition cursor-pointer ${
              isSelected
                ? "bg-[#6C7CE6] text-white"
                : "text-[#1A1A1A] hover:bg-[#EEEEFD]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
