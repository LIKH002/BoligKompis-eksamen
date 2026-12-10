import React, { useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
} from "lucide-react";
import { TopNav } from "../components/TopNav";
import { ApartmentInfoModal } from "../components/apartment/ApartmentInfoModal";
import { LoanCalculatorModal } from "../components/apartment/LoanCalculatorModal";
import { Apartment3DViewer } from "../components/apartment/Apartment3DViewer";
import { FavoriteAddedModal } from "../components/apartment/FavoriteAddedModal";
import { InterestStatusModal } from "../components/apartment/InterestStatusModal";
import { formatPrice, getApartment } from "../data/apartments";
import { useSavedApartments } from "../data/savedApartments";
import { APARTMENT_1A_ROOMS } from "../data/apartment1a";
import { APARTMENT_2A_ROOMS } from "../data/apartment2a";
import { APARTMENT_3A_ROOMS } from "../data/apartment3a";

// Standard tilbake-mål dersom man kommer fra byggvisningen eller direkte via URL
const BUILDING_PATH = "/prosjekt/kirkeveien-park";

// Felles stil for de lilla hovedknappene, så de alltid er like store
const PURPLE_BUTTON =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6C7CE6] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:bg-[#5768D6] cursor-pointer";

interface DetailLocationState {
  from?: string;
  backLabel?: string;
  projectId?: string;
}

// Rombildene hentes fra de samme filene som 3D-visningen, så bildene bare ligger ett sted.
// id er rom-id-en (f.eks. "kjokken"), som brukes til å åpne 3D-visningen i riktig rom
interface RoomImage {
  id: string;
  image: string;
  title: string;
}

const toRoomImages = (
  entries: [string, { image: string; title: string }][],
): RoomImage[] =>
  entries.map(([id, room]) => ({ id, image: room.image, title: room.title }));

const ROOM_IMAGES: Record<string, RoomImage[]> = {
  "1A": toRoomImages(Object.entries(APARTMENT_1A_ROOMS)),
  "2A": toRoomImages(Object.entries(APARTMENT_2A_ROOMS)),
  "3A": toRoomImages(Object.entries(APARTMENT_3A_ROOMS)),
};

// Typen 3D-visningen forventer for startrom
type ViewerRoom = React.ComponentProps<typeof Apartment3DViewer>["initialRoom"];

export const ApartmentDetailPage: React.FC = () => {
  const { apartmentId } = useParams();
  const location = useLocation();
  const locationState = location.state as DetailLocationState | null;

  const backTo = locationState?.from ?? BUILDING_PATH;
  const backLabel = locationState?.backLabel ?? "Tilbake til valg av leilighet";
  const backState = locationState?.projectId
    ? { projectId: locationState.projectId }
    : undefined;

  const apartment = getApartment(apartmentId);
  const { isFavorite, toggleFavorite, hasSentInterest, removeInterest } =
    useSavedApartments();
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [is3DOpen, setIs3DOpen] = useState(false);
  // Rommet 3D-visningen skal starte i – undefined = standard startrom (gangen)
  const [startRoom, setStartRoom] = useState<string | undefined>(undefined);
  const [isLoanOpen, setIsLoanOpen] = useState(false);
  const [isFavoriteModalOpen, setIsFavoriteModalOpen] = useState(false);
  const [isInterestStatusOpen, setIsInterestStatusOpen] = useState(false);

  // Ukjent id i URL-en
  if (!apartment) {
    return (
      <div className="bg-[#F5F5F5] text-[#1A1A1A]">
        <TopNav />
        <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <p className="mb-4 text-base">Fant ikke leiligheten.</p>
          <Link
            to={backTo}
            state={backState}
            className="inline-flex items-center gap-2 font-medium text-[#6C7CE6] underline underline-offset-4 hover:text-[#5768D6]"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        </main>
      </div>
    );
  }

  const name = `Leilighet ${apartment.id}`;
  const favorite = isFavorite(apartment.id);
  const interestSent = hasSentInterest(apartment.id);

  // Plantegningen først, deretter bildene av rommene
  const slides: GallerySlide[] = [
    ...(apartment.floorPlan
      ? [{ src: apartment.floorPlan, label: "Plantegning" }]
      : []),
    ...(ROOM_IMAGES[apartment.id] ?? []).map((room) => ({
      src: room.image,
      label: room.title,
      roomId: room.id,
    })),
  ];

  const open3D = (roomId?: string) => {
    setStartRoom(roomId);
    setIs3DOpen(true);
  };

  return (
    <div className="bg-[#F5F5F5] text-[#1A1A1A]">
      <TopNav />

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
        {/* Tilbake-lenke – tilpasser seg om man kom fra Favoritter eller bygget */}
        <Link
          to={backTo}
          state={backState}
          className="mb-5 inline-flex items-center gap-2 text-base font-normal text-[#1A1A1A] transition-colors hover:text-[#6C7CE6]"
        >
          <ArrowLeft className="h-4 w-4 stroke-[2]" />
          {backLabel}
        </Link>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.25fr_1fr] lg:gap-10">
          {/* Venstre: hvitt kort med bildegalleri, 3D-knapp og favoritt-hjerte */}
          <section className="relative flex flex-col rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            {/* Favoritt-hjerte oppe til høyre */}
            <button
              type="button"
              onClick={() => {
                if (!favorite) setIsFavoriteModalOpen(true);
                toggleFavorite(apartment.id);
              }}
              aria-pressed={favorite}
              aria-label={
                favorite ? "Fjern fra favoritter" : "Legg til i favoritter"
              }
              className="absolute top-5 right-5 rounded-full p-1.5 text-[#1A1A1A] transition hover:bg-[#EEEEFD] hover:text-[#E02437] cursor-pointer"
            >
              <Heart
                className={`h-7 w-7 stroke-[1.75] ${
                  favorite ? "fill-[#E02437] text-[#E02437]" : ""
                }`}
              />
            </button>

            {/* key nullstiller galleriet til plantegningen når man bytter leilighet */}
            <ApartmentGallery
              key={apartment.id}
              slides={slides}
              apartmentName={name}
              onOpen3D={apartment.has3D ? open3D : undefined}
            />
          </section>

          {/* Høyre: pris, nøkkeltall-kort og knapper – alt i én kolonne på 300px */}
          <section className="flex flex-col items-start md:pt-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#1A1A1A]">
              {name}
            </h1>

            <p className="mt-2 text-4xl font-bold leading-tight tracking-tight text-[#1A1A1A] sm:text-[42px]">
              {formatPrice(apartment.price)}
            </p>

            <p className="mt-1.5 text-lg font-normal text-[#1A1A1A]">
              {apartment.floor}. etasje
            </p>

            {/* Hvitt nøkkeltall-kort */}
            <div className="mt-6 w-full rounded-2xl bg-white p-6 shadow-sm sm:max-w-[300px]">
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                <div>
                  <p className="text-base font-normal text-[#1A1A1A]">
                    Bruksareal
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#1A1A1A]">
                    {apartment.area} m²
                  </p>
                </div>

                <div>
                  <p className="text-base font-normal text-[#1A1A1A]">
                    Soverom
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#1A1A1A]">
                    {apartment.bedrooms}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-base font-normal text-[#1A1A1A]">
                    Beliggenhet
                  </p>
                  <p className="mt-1 text-2xl font-bold leading-snug text-[#1A1A1A] sm:text-[26px]">
                    {apartment.location}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsInfoOpen(true)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-normal text-[#1A1A1A] transition-colors hover:text-[#6C7CE6] cursor-pointer"
              >
                Mer informasjon
                <ArrowRight className="h-4 w-4 stroke-[1.75]" />
              </button>
            </div>

            {/* To like knapper under kortet, samme bredde som kortet */}
            <div className="mt-6 flex w-full flex-col gap-3 sm:max-w-[300px]">
              <button
                type="button"
                onClick={() => setIsLoanOpen(true)}
                className={PURPLE_BUTTON}
              >
                Sjekk om du har råd
              </button>

              {interestSent ? (
                <button
                  type="button"
                  onClick={() => setIsInterestStatusOpen(true)}
                  className={PURPLE_BUTTON}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#6C7CE6]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  Interesse meldt
                </button>
              ) : (
                <Link
                  to="/prosjekt/kirkeveien-park/meld-interesse"
                  state={{ selectedId: apartment.id }}
                  className={PURPLE_BUTTON}
                >
                  Meld interesse
                </Link>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Popup med all informasjon */}
      {isInfoOpen && (
        <ApartmentInfoModal
          apartment={apartment}
          onClose={() => setIsInfoOpen(false)}
        />
      )}

      {/* 3D-visning i fullskjerm – starter i rommet man så på i galleriet */}
      {is3DOpen && (
        <Apartment3DViewer
          apartment={apartment.id.toLowerCase() as "1a" | "2a" | "3a"}
          initialRoom={startRoom as ViewerRoom}
          onClose={() => setIs3DOpen(false)}
        />
      )}

      {/* Lånekalkulator med prisen til denne leiligheten */}
      {isLoanOpen && (
        <LoanCalculatorModal
          price={apartment.price}
          onClose={() => setIsLoanOpen(false)}
        />
      )}

      {/* Bekreftelse når leiligheten legges til i favoritter */}
      {isFavoriteModalOpen && (
        <FavoriteAddedModal onClose={() => setIsFavoriteModalOpen(false)} />
      )}

      {/* Status-popup når brukeren trykker på "Interesse meldt" */}
      {isInterestStatusOpen && (
        <InterestStatusModal
          apartmentId={apartment.id}
          onWithdraw={() => removeInterest(apartment.id)}
          onClose={() => setIsInterestStatusOpen(false)}
        />
      )}
    </div>
  );
};

/* ---------- Bildegalleri ---------- */

interface GallerySlide {
  src: string;
  label: string;
  roomId?: string; // mangler for plantegningen
}

interface ApartmentGalleryProps {
  slides: GallerySlide[];
  apartmentName: string;
  /** Mangler = leiligheten har ikke 3D, og knappen skjules */
  onOpen3D?: (roomId?: string) => void;
}

// Hvor langt man må sveipe (i px) før bildet byttes på mobil
const SWIPE_THRESHOLD = 40;

const ApartmentGallery: React.FC<ApartmentGalleryProps> = ({
  slides,
  apartmentName,
  onOpen3D,
}) => {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (slides.length === 0) {
    return (
      <div className="mt-8 flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-[#F5F5F5] text-sm text-[#6B6B73]">
        Bilder kommer
      </div>
    );
  }

  const hasMultiple = slides.length > 1;
  const current = slides[index];
  const isFloorPlan = !current.roomId;

  // Går rundt: fra siste bilde tilbake til plantegningen og motsatt
  const goTo = (next: number) =>
    setIndex((next + slides.length) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    goTo(deltaX < 0 ? index + 1 : index - 1);
  };

  return (
    // mt-8 gir plass til hjertet oppe til høyre
    <div className="mt-8 flex flex-col">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5F5F5] select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={current.src}
          alt={
            isFloorPlan
              ? `Plantegning av ${apartmentName}`
              : `${current.label} i ${apartmentName}`
          }
          className={`h-full w-full ${
            isFloorPlan ? "bg-white object-contain" : "object-cover"
          }`}
          draggable={false}
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Forrige bilde"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-md transition hover:bg-[#EEEEFD] hover:text-[#6C7CE6] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5 stroke-[2.25]" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Neste bilde"
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-md transition hover:bg-[#EEEEFD] hover:text-[#6C7CE6] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5 stroke-[2.25]" />
            </button>
          </>
        )}

        {/* 3D-knapp øverst til høyre – samme plass som «Avslutt» i 3D-visningen */}
        {onOpen3D && (
          <button
            type="button"
            onClick={() => onOpen3D(current.roomId)}
            className={`absolute top-3 right-3 inline-flex items-center gap-2 rounded-full px-[18px] py-2 text-[15px] font-semibold shadow-md transition cursor-pointer ${
              isFloorPlan
                ? "bg-[#6C7CE6] text-white hover:bg-[#5768D6]"
                : "bg-white text-[#1A1A1A] hover:bg-[#EEEEFD] hover:text-[#6C7CE6]"
            }`}
          >
            <Box className="h-[18px] w-[18px] stroke-[2]" />
            Se leiligheten i 3D
          </button>
        )}
      </div>

      {/* Bildetekst og teller under bildet */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <p
          className="text-base font-semibold text-[#1A1A1A]"
          aria-live="polite"
        >
          {current.label}
        </p>
        {hasMultiple && (
          <p className="shrink-0 text-sm text-[#6B6B73] tabular-nums">
            {index + 1} / {slides.length}
          </p>
        )}
      </div>

      {/* Prikker – klikk for å hoppe direkte til et bilde */}
      {hasMultiple && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={`${slide.src}-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Vis ${slide.label}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index
                  ? "w-5 bg-[#6C7CE6]"
                  : "w-2 bg-[#D1D5DB] hover:bg-[#B0ACAC]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
