import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";

interface InterestStatusModalProps {
  apartmentId: string;
  onWithdraw: () => void;
  onClose: () => void;
}

export const InterestStatusModal: React.FC<InterestStatusModalProps> = ({
  apartmentId,
  onWithdraw,
  onClose,
}) => {
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interest-status-title"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[480px] flex-col items-center rounded-[28px] bg-white px-8 py-12 text-center shadow-2xl sm:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Lukk vindu"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
        >
          <X className="h-5 w-5 stroke-[2.25]" />
        </button>

        {isConfirming ? (
          /* Steg 2: Bekreft tilbaketrekking */
          <>
            <h2
              id="interest-status-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#1A1A1A]"
            >
              Trekke tilbake interesse?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#444444] sm:text-base">
              Er du sikker på at du vil trekke tilbake interessen din for{" "}
              <span className="font-semibold text-[#1A1A1A]">
                Leilighet {apartmentId}
              </span>
              ?
            </p>

            <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsConfirming(false)}
                className="inline-flex min-w-[130px] items-center justify-center rounded-full bg-[#EEEEFD] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#E4E4FB] cursor-pointer"
              >
                Avbryt
              </button>
              <button
                type="button"
                onClick={() => {
                  onWithdraw();
                  onClose();
                }}
                className="inline-flex min-w-[150px] items-center justify-center rounded-full bg-[#6C7CE6] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6] cursor-pointer"
              >
                Ja, trekk tilbake
              </button>
            </div>
          </>
        ) : (
          /* Steg 1: Status for allerede meldt interesse */
          <>
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEEEFD]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#6C7CE6] text-white">
                <Check className="h-7 w-7 stroke-[3]" />
              </div>
            </div>

            <h2
              id="interest-status-title"
              className="mt-6 text-2xl font-bold tracking-tight text-[#1A1A1A]"
            >
              Interesse er allerede meldt
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#444444] sm:text-base">
              Du har allerede registrert interesse for{" "}
              <span className="font-semibold text-[#1A1A1A]">
                Leilighet {apartmentId}
              </span>
              .
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setIsConfirming(true)}
                className="inline-flex items-center justify-center rounded-full bg-[#EEEEFD] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#E4E4FB] cursor-pointer"
              >
                Trekk tilbake interesse
              </button>

              <Link
                to="/profil/interessemeldinger"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
              >
                Se mine interessemeldinger
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
