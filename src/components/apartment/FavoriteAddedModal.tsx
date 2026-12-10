import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

interface FavoriteAddedModalProps {
  onClose: () => void;
}

export const FavoriteAddedModal: React.FC<FavoriteAddedModalProps> = ({
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorite-added-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-[24px] border border-[#1A1A1A]/35 bg-[#F5F5F5] p-6 text-[#1A1A1A] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="favorite-added-title"
              className="text-2xl font-bold tracking-tight text-[#1A1A1A]"
            >
              Lagt til i favoritter
            </h2>
            <p className="mt-2 text-base text-[#1A1A1A]">
              Du finner leiligheten under favorittene dine.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Lukk bekreftelse"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[2.25]" />
          </button>
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            to="/favoritter"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3 text-base font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
          >
            Se mine favoritter
          </Link>
        </div>
      </div>
    </div>
  );
};
