import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  // Hvor man havner hvis siden ble åpnet direkte (ingen historikk å gå tilbake i)
  fallbackPath?: string;
  className?: string;
}

export function BackButton({
  fallbackPath = "/boligprosjekter",
  className = "",
}: BackButtonProps) {
  const navigate = useNavigate();

  function handleClick() {
    // React Router lagrer posisjonen i historikken som idx
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackPath);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-[#1B2A38] transition hover:bg-slate-200 cursor-pointer ${className}`}
    >
      <ArrowLeft className="h-4 w-4" />
      Tilbake
    </button>
  );
}
