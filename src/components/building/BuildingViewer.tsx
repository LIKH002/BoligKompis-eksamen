import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  BUILDING_VIEWS,
  BUILDING_VIEW_ORDER,
  FLOORS,
  FLOOR_PLAN,
  toPointsString,
  type BuildingViewId,
  type Season,
  type TimeOfDay,
} from "../../data/buildingViews";

export type ApartmentStatus = "ledig" | "solgt";

interface BuildingViewerProps {
  /** Prosjektnavn som vises i venstrepanelet */
  projectName?: string;
  /** Status per leilighet, f.eks. { "1A": "ledig", "1B": "solgt" } */
  statuses: Record<string, ApartmentStatus>;
  /** Kalles når brukeren klikker «Tilbake til kartet» eller trykker Escape */
  onClose: () => void;
  /** Ruten en ledig leilighet skal navigere til */
  getApartmentPath?: (apartmentId: string) => string;
}

const defaultApartmentPath = (apartmentId: string) =>
  `/boligprosjekter/${apartmentId.toLowerCase()}`;

// Alle 12 leiligheter i stigende rekkefølge: 1A–1D, 2A–2D, 3A–3D
const APARTMENT_LETTERS = [...FLOOR_PLAN.flat()].sort();
const ALL_APARTMENTS = [...FLOORS]
  .reverse()
  .flatMap((floor) => APARTMENT_LETTERS.map((letter) => `${floor}${letter}`));

const TIME_SEASON_LABEL: Record<`${TimeOfDay}-${Season}`, string> = {
  "dag-sommer": "sommerdag",
  "dag-vinter": "vinterdag",
  "natt-sommer": "sommernatt",
  "natt-vinter": "vinternatt",
};

export const BuildingViewer: React.FC<BuildingViewerProps> = ({
  projectName = "Kirkeveien Park",
  statuses,
  onClose,
  getApartmentPath = defaultApartmentPath,
}) => {
  const navigate = useNavigate();
  const listRef = useRef<HTMLUListElement | null>(null);
  const [viewId, setViewId] = useState<BuildingViewId>("forside");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("dag");
  const [season, setSeason] = useState<Season>("sommer");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [inputType, setInputType] = useState<"mouse" | "touch">("mouse");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const view = BUILDING_VIEWS[viewId];
  const timeSeasonKey = `${timeOfDay}-${season}` as const;
  const activeImage = view.variants[timeSeasonKey];
  const imageAlt = `${projectName} – ${view.name.toLowerCase()}, ${TIME_SEASON_LABEL[timeSeasonKey]}`;
  const activeId = hoveredId ?? selectedId;

  // Forrige og neste side rundt bygget (går i ring)
  const viewCount = BUILDING_VIEW_ORDER.length;
  const viewIndex = BUILDING_VIEW_ORDER.indexOf(viewId);
  const prevViewId =
    BUILDING_VIEW_ORDER[(viewIndex - 1 + viewCount) % viewCount];
  const nextViewId = BUILDING_VIEW_ORDER[(viewIndex + 1) % viewCount];

  // Ukjent status behandles alltid som solgt for sikkerhets skyld
  const statusOf = (id: string): ApartmentStatus => statuses[id] ?? "solgt";

  // Sjekker om leilighetslisten har flere rader under synlig område
  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollListDown = () => {
    listRef.current?.scrollBy({ top: 150, behavior: "smooth" });
  };

  // Forhåndslast alle bildevariantene slik at skifte av side/tid/årstid går umiddelbart
  useEffect(() => {
    Object.values(BUILDING_VIEWS).forEach((config) => {
      Object.values(config.variants).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  const handleChangeView = useCallback(
    (target: BuildingViewId) => {
      if (target === viewId) return;
      setHoveredId(null);
      setSelectedId(null);
      setIsTransitioning(true);
      window.setTimeout(() => {
        setViewId(target);
        setIsTransitioning(false);
      }, 150);
    },
    [viewId],
  );

  // Tastaturnavigasjon: Escape går tilbake, piltaster går rundt bygget
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handleChangeView(prevViewId);
      if (e.key === "ArrowRight") handleChangeView(nextViewId);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, prevViewId, nextViewId, handleChangeView]);

  const openApartment = (id: string) => {
    if (statusOf(id) === "ledig") navigate(getApartmentPath(id));
  };

  const handlePolygonClick = (id: string) => {
    // Mus: ett klikk åpner. Touch: første trykk markerer og viser knapp, andre trykk åpner.
    if (
      statusOf(id) === "ledig" &&
      (inputType === "mouse" || selectedId === id)
    ) {
      openApartment(id);
      return;
    }
    setSelectedId(id);
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:mx-0 lg:max-w-none lg:pt-6 lg:pr-20 lg:pb-9 lg:pl-20">
      <div className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-white shadow-sm lg:h-[calc(100vh-12rem)] lg:min-h-[480px] lg:max-h-[720px] lg:grid-cols-[360px_1fr] lg:grid-rows-[auto_minmax(0,1fr)_auto]">
        {/* 1. Topp i venstrekolonnen: tilbake-lenke, tittel og instruksjon */}
        <div className="px-6 pt-6 pb-4 lg:col-start-1 lg:row-start-1 lg:px-7 lg:pt-7 lg:pb-4">
          <button
            type="button"
            onClick={onClose}
            className="mb-4 inline-flex items-center gap-2 text-sm font-normal text-[#1A1A1A] transition-colors hover:text-[#6C7CE6] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2]" />
            Tilbake til kartet
          </button>

          <h1 className="text-2xl font-bold tracking-tight text-[#1A1A1A]">
            {projectName}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#444444]">
            Trykk på en leilighet for å se mer informasjon.
          </p>
        </div>

        {/* 2. Interaktiv byggvisning (høyre på desktop, rett under tittelen på mobil) */}
        <section
          aria-label="Interaktiv visning av bygget"
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A] select-none lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:aspect-auto lg:h-full"
        >
          {/* Byggbilde + klikkbare polygoner i samme lag så de alltid treffer likt */}
          <div
            className={`relative h-full w-full transition-opacity duration-200 ease-out ${
              isTransitioning ? "opacity-65" : "opacity-100"
            }`}
          >
            <img
              src={activeImage}
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <svg
              viewBox={`0 0 ${view.width} ${view.height}`}
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              onClick={() => setSelectedId(null)}
            >
              {Object.entries(view.apartments).map(([id, points]) => {
                const isActive = activeId === id;
                const isAvailable = statusOf(id) === "ledig";
                const colorClass = !isActive
                  ? "fill-transparent stroke-transparent"
                  : isAvailable
                    ? "fill-[#87C263]/45 stroke-[#87C263]"
                    : "fill-[#F13A15]/40 stroke-[#F13A15]";

                return (
                  <polygon
                    key={id}
                    points={toPointsString(points)}
                    strokeWidth={view.width / 380}
                    strokeLinejoin="round"
                    className={`transition-colors duration-150 ${
                      isAvailable ? "cursor-pointer" : "cursor-default"
                    } ${colorClass}`}
                    onPointerDown={(e) =>
                      setInputType(
                        e.pointerType === "mouse" ? "mouse" : "touch",
                      )
                    }
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHoveredId(id);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHoveredId(null);
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePolygonClick(id);
                    }}
                  />
                );
              })}
            </svg>
          </div>

          {/* Diskré sideindikator oppe til høyre (kan også klikkes for å hoppe til en side) */}
          <div className="absolute top-3 right-3 flex items-center gap-2.5 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#1A1A1A] shadow-sm backdrop-blur-sm sm:top-4 sm:right-4">
            <span>{view.name}</span>
            <div className="flex items-center gap-1.5">
              {BUILDING_VIEW_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleChangeView(id)}
                  aria-label={`Vis ${BUILDING_VIEWS[id].name.toLowerCase()}`}
                  aria-current={id === viewId ? "true" : undefined}
                  className={`h-2 w-2 rounded-full transition cursor-pointer ${
                    id === viewId
                      ? "bg-[#6C7CE6]"
                      : "bg-[#1A1A1A]/25 hover:bg-[#1A1A1A]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Diskré piler for å gå rundt bygget */}
          <button
            type="button"
            onClick={() => handleChangeView(prevViewId)}
            aria-label={`Gå til ${BUILDING_VIEWS[prevViewId].name.toLowerCase()}`}
            title={`Gå til ${BUILDING_VIEWS[prevViewId].name.toLowerCase()}`}
            className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#1A1A1A] shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white sm:left-4 sm:h-10 sm:w-10 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.25]" />
          </button>

          <button
            type="button"
            onClick={() => handleChangeView(nextViewId)}
            aria-label={`Gå til ${BUILDING_VIEWS[nextViewId].name.toLowerCase()}`}
            title={`Gå til ${BUILDING_VIEWS[nextViewId].name.toLowerCase()}`}
            className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#1A1A1A] shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white sm:right-4 sm:h-10 sm:w-10 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 stroke-[2.25]" />
          </button>

          {/* Status-merke nederst når man holder over eller trykker på en leilighet */}
          {activeId && (
            <div
              className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#1A1A1A] shadow-lg backdrop-blur-sm sm:bottom-4 ${
                selectedId && statusOf(activeId) === "ledig"
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  statusOf(activeId) === "ledig"
                    ? "bg-[#87C263]"
                    : "bg-[#F13A15]"
                }`}
              />
              <span>
                Leilighet {activeId} ·{" "}
                {statusOf(activeId) === "ledig" ? "Ledig" : "Solgt"}
              </span>

              {statusOf(activeId) === "ledig" && selectedId === activeId ? (
                <button
                  type="button"
                  onClick={() => openApartment(activeId)}
                  className="ml-1 rounded-full bg-[#6C7CE6] px-2.5 py-0.5 text-[11px] font-semibold text-white transition hover:bg-[#5768D6] cursor-pointer"
                >
                  Åpne
                </button>
              ) : (
                <span className="hidden font-normal text-[#6B6B73] sm:inline">
                  {statusOf(activeId) === "ledig"
                    ? "· Klikk for detaljer"
                    : "· Ikke tilgjengelig"}
                </span>
              )}
            </div>
          )}
        </section>

        {/* 3. Solforhold (nederst til venstre på desktop, rett under bildet på mobil) */}
        <div className="border-b border-[#F0F0F0] px-6 py-5 lg:col-start-1 lg:row-start-3 lg:border-b-0 lg:px-7 lg:pt-4 lg:pb-7">
          <p className="mb-3 text-sm font-medium text-[#1A1A1A]">
            Velg solforhold
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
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

        {/* 4. Leilighetsliste (midten til venstre på desktop, nederst på mobil) */}
        <div className="px-6 py-5 lg:col-start-1 lg:row-start-2 lg:min-h-0 lg:px-7 lg:py-2">
          <div className="relative overflow-hidden rounded-2xl bg-[#EEEEFD] lg:h-full">
            <ul
              ref={listRef}
              onScroll={updateScrollState}
              className="subtle-scrollbar divide-y divide-white lg:h-full lg:overflow-y-auto"
            >
              {ALL_APARTMENTS.map((id) => {
                const isAvailable = statusOf(id) === "ledig";
                const isHighlighted = activeId === id;

                return (
                  <li key={id}>
                    <button
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => openApartment(id)}
                      onMouseEnter={() => setHoveredId(id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={`Leilighet ${id}, ${isAvailable ? "ledig" : "solgt"}`}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                        isAvailable
                          ? isHighlighted
                            ? "bg-[#E4E4FB] font-semibold text-[#1A1A1A] cursor-pointer"
                            : "font-medium text-[#1A1A1A] hover:bg-[#E4E4FB] cursor-pointer"
                          : "cursor-not-allowed text-[#6B6B73]/75"
                      }`}
                    >
                      <span>Leilighet {id}</span>

                      {isAvailable ? (
                        <span className="rounded-full bg-[#87C263] px-2.5 py-0.5 text-[11px] font-medium text-white">
                          Ledig
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold tracking-wide text-[#909194]">
                          Solgt
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Uttoning + klikkbar knapp så lenge det finnes flere leiligheter lenger ned */}
            {canScrollDown && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-14 items-end justify-center bg-gradient-to-t from-[#EEEEFD] via-[#EEEEFD]/90 to-transparent pb-1.5">
                <button
                  type="button"
                  onClick={scrollListDown}
                  aria-label="Skroll ned for flere leiligheter"
                  className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#6B6B73] shadow-xs ring-1 ring-[#E4E4FB] transition hover:text-[#6C7CE6] cursor-pointer"
                >
                  Flere
                  <ChevronDown className="h-3.5 w-3.5 stroke-[2.25]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

interface ToggleGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}

function ToggleGroup<T extends string>({
  value,
  onChange,
  options,
}: ToggleGroupProps<T>) {
  return (
    <div className="grid grid-cols-2 rounded-full bg-[#EEEEFD] p-1">
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-1.5 text-xs transition cursor-pointer ${
              isSelected
                ? "bg-[#6C7CE6] font-semibold text-white shadow-xs"
                : "font-medium text-[#1A1A1A] hover:text-[#6C7CE6]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
