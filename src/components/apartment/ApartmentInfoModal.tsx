import React, { useEffect } from "react";
import { X } from "lucide-react";
import { type ApartmentInfo, formatPrice } from "../../data/apartments";

interface ApartmentInfoModalProps {
  /** Data for den valgte leiligheten fra apartments.ts */
  apartment: ApartmentInfo;
  /** Kalles når brukeren lukker vinduet (knapp, bakgrunnsklikk eller Escape) */
  onClose: () => void;
}

interface DetailRow {
  label: string;
  value: string;
}

// Formaterer areal med norsk komma, f.eks. 69.5 → "69,5 m²"
function formatArea(value: number): string {
  return `${value.toLocaleString("nb-NO")} m²`;
}

export const ApartmentInfoModal: React.FC<ApartmentInfoModalProps> = ({
  apartment,
  onClose,
}) => {
  // Gjør det mulig å lukke detaljvinduet med Escape-tasten
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const name = `Leilighet ${apartment.id}`;
  // 1. etasje har terrasse, mens etasjene over har balkong/takterrasse
  const outdoorLabel = apartment.floor === 1 ? "terrasse" : "balkong";

  // Bygger listen over detaljer og hopper over valgfrie felter som mangler
  const details: DetailRow[] = [
    { label: "Totalpris", value: formatPrice(apartment.price) },
    ...(apartment.costs !== undefined
      ? [{ label: "Omkostninger", value: formatPrice(apartment.costs) }]
      : []),
    ...(apartment.monthlyFee !== undefined
      ? [
          {
            label: "Felleskostnader",
            value: `${formatPrice(apartment.monthlyFee)}/mnd.`,
          },
        ]
      : []),
    { label: "Etasje", value: `${apartment.floor}. etasje` },
    { label: "Soverom", value: String(apartment.bedrooms) },
    ...(apartment.areaInternal !== undefined
      ? [{ label: "BRA-i", value: formatArea(apartment.areaInternal) }]
      : []),
    { label: "BRA", value: formatArea(apartment.area) },
    ...(apartment.sunSummer
      ? [
          {
            label: `Sol på ${outdoorLabel} sommer`,
            value: apartment.sunSummer,
          },
        ]
      : []),
    ...(apartment.sunWinter
      ? [
          {
            label: `Sol på ${outdoorLabel} vinter`,
            value: apartment.sunWinter,
          },
        ]
      : []),
  ];

  return (
    /* Mørk, uskarp bakgrunn – klikk utenfor kortet lukker modalen */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apartment-info-title"
      onClick={onClose}
    >
      {/* Selve detaljvinduet – stopPropagation hindrer lukking ved klikk inni kortet */}
      <div
        className="relative max-h-[92vh] w-full max-w-[920px] overflow-y-auto rounded-[28px] border border-black/10 bg-[#F5F5F5] p-6 text-[#1A1A1A] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Topprad: tittel, undertittel og lukkeknapp */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="apartment-info-title"
              className="text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-[34px] sm:leading-tight"
            >
              {name}
            </h2>
            <p className="mt-1 text-base font-normal text-[#1A1A1A]">
              Leilighetsinformasjon
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Lukk leilighetsinformasjon"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[2.25]" />
          </button>
        </div>

        {/* Hovedinnhold: hvitt plantegningskort til venstre, detaljliste til høyre */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-7 md:grid-cols-[1.35fr_1fr] lg:gap-9">
          {/* Venstre kolonne: plantegning i hvitt kort */}
          <div className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-1 items-center justify-center">
              {apartment.floorPlan ? (
                <img
                  src={apartment.floorPlan}
                  alt={`Plantegning av ${name}`}
                  className="max-h-[460px] w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-[#F5F5F5] text-sm text-[#6B6B73]">
                  Plantegning kommer
                </div>
              )}
            </div>

            <p className="mt-5 text-center text-base font-semibold text-[#1A1A1A] sm:text-lg">
              {name} · {apartment.floor}. etasje
            </p>
          </div>

          {/* Høyre kolonne: strukturert liste med alle nøkkeltall */}
          <dl className="grid grid-cols-1 content-start gap-x-6 gap-y-3.5 sm:grid-cols-2 md:grid-cols-1">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm font-normal text-[#1A1A1A]">{label}</dt>
                <dd className="mt-0.5 text-xl font-bold leading-snug text-[#1A1A1A] tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};
