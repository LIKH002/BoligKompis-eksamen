import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, X } from "lucide-react";
import { TopNav } from "../components/TopNav";
import { APARTMENTS } from "../data/apartments";
import { useSavedApartments } from "../data/savedApartments";

const APARTMENT_LIST = Object.values(APARTMENTS).sort((a, b) =>
  a.id.localeCompare(b.id),
);

export const InterestPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showSelectionModal, setShowSelectionModal] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const { sendInterest } = useSavedApartments();

  // Lukk aktiv popup med Escape-tasten
  useEffect(() => {
    if (!showSelectionModal && !confirmedId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSelectionModal(false);
        setConfirmedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showSelectionModal, confirmedId]);

  const handleCardClick = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
    setShowSelectionModal(false);
  };

  const handleSubmit = () => {
    if (!selectedId) {
      setShowSelectionModal(true);
      return;
    }
    sendInterest(selectedId);
    setConfirmedId(selectedId);
  };

  return (
    <div className="flex min-h-[54rem] flex-col bg-[#F5F5F5] text-[#1A1A1A]">
      <TopNav />

      {/* Velg leilighet */}
      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Velg leilighet
          </h1>
          <p className="mt-2 text-base text-[#1A1A1A] sm:text-lg">
            Trykk på en leilighet og velg en.
          </p>

          {/* Tre leilighetskort */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {APARTMENT_LIST.map((apt) => {
              const isSelected = selectedId === apt.id;

              return (
                <button
                  key={apt.id}
                  type="button"
                  onClick={() => handleCardClick(apt.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col overflow-hidden rounded-[20px] border-2 bg-white text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[#6C7CE6] shadow-md"
                      : "border-transparent shadow-sm hover:border-[#6C7CE6]/40"
                  }`}
                >
                  {/* Forhåndsvisningsbilde øverst */}
                  <div className="aspect-[16/11] w-full overflow-hidden bg-[#EDEDED]">
                    {apt.previewImage ? (
                      <img
                        src={apt.previewImage}
                        alt={`Utsikt fra Leilighet ${apt.id}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-[#6B6B73]">
                        Bilde kommer
                      </div>
                    )}
                  </div>

                  {/* Tittel og egenskapspiller */}
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                      Leilighet {apt.id}
                    </h2>

                    <ul className="mt-3 flex flex-col items-start gap-2">
                      {apt.highlights.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-[#EEEEFD] px-3.5 py-1 text-xs font-normal text-[#1A1A1A] sm:text-[13px]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Handlingsrad nederst til høyre */}
        <div className="mt-10 flex flex-wrap items-center justify-end gap-5 sm:gap-7">
          {selectedId && (
            <Link
              to={`/prosjekt/kirkeveien-park/${selectedId.toLowerCase()}`}
              className="inline-flex items-center gap-2 text-sm font-normal text-[#1A1A1A] transition-colors hover:text-[#6C7CE6] sm:text-base"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2]" />
              Se leilighet {selectedId}
            </Link>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6C7CE6] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:bg-[#5768D6] sm:text-base cursor-pointer"
          >
            {selectedId ? `Meld interesse for ${selectedId}` : "Meld interesse"}
          </button>
        </div>
      </main>

      {/* Popup: Bekreftelse etter meldt interesse */}
      {confirmedId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-confirmed-title"
          onClick={() => setConfirmedId(null)}
        >
          <div
            className="relative flex w-full max-w-[540px] flex-col items-center rounded-[28px] bg-white px-8 py-14 text-center shadow-2xl sm:px-14 sm:py-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lukkeknapp oppe til høyre */}
            <button
              type="button"
              onClick={() => setConfirmedId(null)}
              aria-label="Lukk bekreftelse"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[2.25]" />
            </button>

            {/* Rundt ikon med myk lys lavendel-ring */}
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EEEEFD]">
              <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#6C7CE6] text-white">
                <Check className="h-9 w-9 stroke-[3]" />
              </div>
            </div>

            <h2
              id="interest-confirmed-title"
              className="mt-6 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl"
            >
              Alt er i orden!
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#1A1A1A] sm:text-base">
              Interessen din er registrert.
              <br />
              Du får en bekreftelse på e-post om kort tid.
            </p>

            <Link
              to="/"
              onClick={() => setConfirmedId(null)}
              className="mt-8 inline-flex min-w-[210px] items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:bg-[#5768D6] sm:text-base"
            >
              Tilbake til start
            </Link>
          </div>
        </div>
      )}

      {/* Popup hvis brukeren trykker "Meld interesse" uten å ha valgt leilighet */}
      {showSelectionModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="missing-apartment-title"
          onClick={() => setShowSelectionModal(false)}
        >
          <div
            className="relative flex w-full max-w-[480px] flex-col items-center rounded-[28px] bg-white px-8 py-12 text-center shadow-2xl sm:px-12 sm:py-14"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lukkeknapp oppe til høyre */}
            <button
              type="button"
              onClick={() => setShowSelectionModal(false)}
              aria-label="Lukk melding"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[2.25]" />
            </button>

            {/* Utropstegn i lys lavendel-sirkel */}
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEEEFD]">
              <span
                aria-hidden="true"
                className="text-4xl font-bold leading-none text-[#6C7CE6]"
              >
                !
              </span>
            </div>

            <h2
              id="missing-apartment-title"
              className="mt-6 text-xl font-semibold tracking-tight text-[#1A1A1A] sm:text-2xl"
            >
              Oops! Du har glemt noe
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A] sm:text-base">
              Trykk på en leilighet før du
              <br />
              melder interesse. Prøv igjen!
            </p>

            <button
              type="button"
              onClick={() => setShowSelectionModal(false)}
              className="mt-7 inline-flex min-w-[190px] items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.22)] transition hover:bg-[#5768D6] sm:text-base cursor-pointer"
            >
              Prøv igjen
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
