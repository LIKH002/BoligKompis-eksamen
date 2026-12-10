import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

interface LoanCalculatorModalProps {
  /** Prisen på den valgte leiligheten – brukes som startverdi i kalkulatoren */
  price: number;
  /** Kalles når brukeren lukker popupen (knapp, bakgrunnsklikk eller Escape) */
  onClose: () => void;
}

// Grenseverdier for glidebryterne og beregningene
const MIN_PRICE = 1_000_000;
const MIN_RATE = 1;
const MAX_RATE = 10;
const MIN_YEARS = 5;
const MAX_YEARS = 30;
const MAX_LTV = 0.9; // Maks 90 % belåningsgrad (10 % egenkapitalkrav)

// Formaterer beløp med mellomrom og "kr", f.eks. 7863330 → "7 863 330 kr"
function formatKr(value: number): string {
  return `${Math.round(value).toLocaleString("nb-NO")} kr`;
}

// Formaterer prosentsats med norsk komma, f.eks. 4.5 → "4,5"
function formatPercent(value: number, maxDecimals = 2): string {
  return value.toLocaleString("nb-NO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: maxDecimals,
  });
}

export const LoanCalculatorModal: React.FC<LoanCalculatorModalProps> = ({
  price,
  onClose,
}) => {
  // Sikrer at maksverdien på pris-slideren alltid rommer leilighetens pris
  const maxSliderPrice = Math.max(
    15_000_000,
    Math.ceil(price / 500_000) * 500_000,
  );

  // Numeriske verdier som brukes i selve låneberegningen
  const [housePrice, setHousePrice] = useState(price);
  const [loanAmount, setLoanAmount] = useState(Math.round(price * MAX_LTV));
  const [interestRate, setInterestRate] = useState(4.5);
  const [years, setYears] = useState(30);

  // Egne tekstverdier for skrivefeltene slik at brukeren kan slette/redigere
  // fritt uten at formatering får tekstmarkøren til å hoppe mens man skriver
  const [priceInput, setPriceInput] = useState(
    Math.round(price).toLocaleString("nb-NO"),
  );
  const [rateInput, setRateInput] = useState("4,5");
  const [yearsInput, setYearsInput] = useState("30");

  // Gjør det mulig å lukke popupen med Escape-tasten
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Begrenser lånebeløpet til maks 90 % av boligens pris.
  // loanAmount selv endres ikke når prisen endres – taket regnes ut her ved hver
  // rendring, slik at lånet kommer tilbake hvis prisen settes opp igjen
  const maxLoan = Math.round(housePrice * MAX_LTV);
  const clampedLoan = Math.min(loanAmount, maxLoan);
  const equityNeeded = Math.max(0, housePrice - clampedLoan);

  // Annuitetsberegning for månedlig terminbeløp, effektiv rente og totalkostnad
  const months = Math.max(1, years * 12);
  const monthlyRate = interestRate / 100 / 12;

  const monthlyPayment =
    clampedLoan <= 0
      ? 0
      : monthlyRate === 0
        ? clampedLoan / months
        : (clampedLoan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

  const effectiveRate = (Math.pow(1 + monthlyRate, 12) - 1) * 100;
  const totalCost = Math.round(monthlyPayment) * months;

  // --- Håndtering av boligpris ---
  const updateHousePrice = (nextPrice: number) => {
    const safePrice = Math.max(0, Math.round(nextPrice));
    setHousePrice(safePrice);
    setPriceInput(safePrice.toLocaleString("nb-NO"));
  };

  const handlePriceInputChange = (raw: string) => {
    setPriceInput(raw);
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;
    const parsed = Number(digits);
    if (!Number.isNaN(parsed)) {
      setHousePrice(parsed);
    }
  };

  // Når brukeren forlater feltet: formater pent og håndhev minimumsverdi
  const handlePriceBlur = () => {
    updateHousePrice(Math.max(MIN_PRICE, housePrice));
  };

  // --- Håndtering av rente ---
  const handleRateSlider = (nextRate: number) => {
    setInterestRate(nextRate);
    setRateInput(formatPercent(nextRate, 1));
  };

  const handleRateInputChange = (raw: string) => {
    setRateInput(raw);
    const parsed = Number(raw.replace(",", ".").replace(/[^0-9.]/g, ""));
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 20) {
      setInterestRate(parsed);
    }
  };

  const handleRateBlur = () => {
    const clamped = Math.min(MAX_RATE, Math.max(MIN_RATE, interestRate));
    setInterestRate(clamped);
    setRateInput(formatPercent(clamped, 2));
  };

  // --- Håndtering av nedbetalingstid ---
  const handleYearsSlider = (nextYears: number) => {
    setYears(nextYears);
    setYearsInput(String(nextYears));
  };

  const handleYearsInputChange = (raw: string) => {
    setYearsInput(raw);
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;
    const parsed = Number(digits);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 40) {
      setYears(parsed);
    }
  };

  const handleYearsBlur = () => {
    const clamped = Math.min(MAX_YEARS, Math.max(MIN_YEARS, years));
    setYears(clamped);
    setYearsInput(String(clamped));
  };

  return (
    /* Mørk og uskarp bakgrunn – klikk utenfor kortet lukker modalen */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="loan-calculator-title"
      onClick={onClose}
    >
      {/* Selve popup-kortet – stopPropagation hindrer at klikk inni kortet lukker modalen */}
      <div
        className="relative max-h-[92vh] w-full max-w-[860px] overflow-y-auto rounded-[28px] border border-black/10 bg-[#F5F5F5] p-6 text-[#1A1A1A] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Topprad med tittel og lukkeknapp */}
        <div className="flex items-start justify-between gap-4">
          <h2
            id="loan-calculator-title"
            className="text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-[30px]"
          >
            Lånekalkulator
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Lukk lånekalkulator"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[2.25]" />
          </button>
        </div>

        {/* Øvre del: tre kolonner med glidebryter + redigerbart tekstfelt */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Boligens pris */}
          <div className="flex flex-col gap-3">
            <label
              htmlFor="loan-house-price"
              className="text-base font-semibold text-[#1A1A1A]"
            >
              Boligens pris:
            </label>
            <input
              type="range"
              min={MIN_PRICE}
              max={maxSliderPrice}
              step={50_000}
              value={Math.min(Math.max(housePrice, MIN_PRICE), maxSliderPrice)}
              onChange={(e) => updateHousePrice(Number(e.target.value))}
              aria-label="Velg boligens pris"
              className="range-slider"
            />
            <div className="mt-1 flex items-center rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 focus-within:border-[#5768D6] focus-within:ring-2 focus-within:ring-[#5768D6]/20">
              <input
                id="loan-house-price"
                type="text"
                inputMode="numeric"
                value={priceInput}
                onChange={(e) => handlePriceInputChange(e.target.value)}
                onBlur={handlePriceBlur}
                className="w-full bg-transparent text-base text-[#1A1A1A] tabular-nums focus:outline-none"
              />
              <span className="ml-2 shrink-0 text-base text-[#1A1A1A]">kr</span>
            </div>
          </div>

          {/* Rente */}
          <div className="flex flex-col gap-3">
            <label
              htmlFor="loan-interest-rate"
              className="text-base font-semibold text-[#1A1A1A]"
            >
              Rente:
            </label>
            <input
              type="range"
              min={MIN_RATE}
              max={MAX_RATE}
              step={0.1}
              value={Math.min(Math.max(interestRate, MIN_RATE), MAX_RATE)}
              onChange={(e) => handleRateSlider(Number(e.target.value))}
              aria-label="Velg rente"
              className="range-slider"
            />
            <div className="mt-1 flex items-center rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 focus-within:border-[#5768D6] focus-within:ring-2 focus-within:ring-[#5768D6]/20">
              <input
                id="loan-interest-rate"
                type="text"
                inputMode="decimal"
                value={rateInput}
                onChange={(e) => handleRateInputChange(e.target.value)}
                onBlur={handleRateBlur}
                className="w-full bg-transparent text-base text-[#1A1A1A] tabular-nums focus:outline-none"
              />
              <span className="ml-2 shrink-0 text-base text-[#1A1A1A]">%</span>
            </div>
          </div>

          {/* Nedbetalingstid */}
          <div className="flex flex-col gap-3">
            <label
              htmlFor="loan-years"
              className="text-base font-semibold text-[#1A1A1A]"
            >
              Nedbetalingstid:
            </label>
            <input
              type="range"
              min={MIN_YEARS}
              max={MAX_YEARS}
              step={1}
              value={Math.min(Math.max(years, MIN_YEARS), MAX_YEARS)}
              onChange={(e) => handleYearsSlider(Number(e.target.value))}
              aria-label="Velg nedbetalingstid"
              className="range-slider"
            />
            <div className="mt-1 flex items-center rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 focus-within:border-[#5768D6] focus-within:ring-2 focus-within:ring-[#5768D6]/20">
              <input
                id="loan-years"
                type="text"
                inputMode="numeric"
                value={yearsInput}
                onChange={(e) => handleYearsInputChange(e.target.value)}
                onBlur={handleYearsBlur}
                className="w-full bg-transparent text-base text-[#1A1A1A] tabular-nums focus:outline-none"
              />
              <span className="ml-2 shrink-0 text-base text-[#1A1A1A]">år</span>
            </div>
          </div>
        </div>

        {/* Nedre del: hvitt oppsummeringskort med månedskostnad, lånebeløp og totaler */}
        <div className="mt-7 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          {/* Månedlig lånekostnad og nominell/effektiv rente */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-12">
            <div>
              <p className="text-lg font-bold text-[#1A1A1A] sm:text-xl">
                Lånekostnad
              </p>
              <p className="mt-2 text-sm text-[#444444]">
                {formatPercent(interestRate, 2)} % nom. rente
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-3xl font-bold leading-none tracking-tight text-[#1A1A1A] tabular-nums sm:text-[42px]">
                  {Math.round(monthlyPayment).toLocaleString("nb-NO")}
                </span>
                <span className="text-base font-bold text-[#1A1A1A] sm:text-lg">
                  kr pr. mnd.
                </span>
              </div>
              <p className="mt-2 text-sm text-[#444444]">
                {formatPercent(effectiveRate, 2)} % eff. rente
              </p>
            </div>
          </div>

          {/* Glidebryter for ønsket lånebeløp (opptil 90 % av boligens pris) */}
          <div className="mt-6 grid grid-cols-1 items-center gap-3 md:grid-cols-[auto_1fr_auto] md:gap-7">
            <label
              htmlFor="loan-desired-amount"
              className="text-sm font-bold text-[#1A1A1A] sm:text-base"
            >
              Ønsket lånebeløp
            </label>

            <input
              id="loan-desired-amount"
              type="range"
              min={0}
              max={maxLoan}
              step={10_000}
              value={clampedLoan}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="range-slider"
            />

            <span className="text-base font-medium text-[#1A1A1A] tabular-nums sm:text-lg md:min-w-[130px] md:text-right">
              {formatKr(clampedLoan)}
            </span>
          </div>

          <hr className="my-5 border-t border-[#4B5563]/60" />

          {/* Bunnrad: egenkapitalbehov og totalkostnad over låneperioden */}
          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:text-[15px]">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[#1A1A1A]">Egenkapitalbehov:</span>
              <span className="font-bold text-[#1A1A1A] tabular-nums">
                {formatKr(equityNeeded)}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[#1A1A1A]">
                Total kostnad over {years} år:
              </span>
              <span className="font-bold text-[#1A1A1A] tabular-nums">
                {formatKr(totalCost)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
