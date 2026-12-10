import React, { useEffect, useState } from "react";
import { Check, Paintbrush, Pencil, RotateCcw, X } from "lucide-react";

import benkeplateMarmor from "../../assets/kitchen3a/benkeplate-marmor.jpg";
import benkeplateEik from "../../assets/kitchen3a/benkeplate-eik.jpg";
import benkeplateSvart from "../../assets/kitchen3a/benkeplate-svart.jpg";

import gulvGyllen from "../../assets/kitchen3a/gulv-gyllen.jpg";
import gulvHvit from "../../assets/kitchen3a/gulv-hvit.jpg";
import gulvGraabrun from "../../assets/kitchen3a/gulv-graabrun.jpg";

import fronterSalvie from "../../assets/kitchen3a/fronter-salvie.jpg";
import fronterEik from "../../assets/kitchen3a/fronter-eik.jpg";
import fronterMork from "../../assets/kitchen3a/fronter-mork.jpg";

import veggSand from "../../assets/kitchen3a/vegg-sand.jpg";
import veggTerrakotta from "../../assets/kitchen3a/vegg-terrakotta.jpg";
import veggKoks from "../../assets/kitchen3a/vegg-koks.jpg";

export type CategoryId = "vegg" | "fronter" | "benkeplate" | "gulv";

export interface KitchenSelection {
  vegg: string;
  fronter: string;
  benkeplate: string;
  gulv: string;
}

export const DEFAULT_KITCHEN_SELECTION: KitchenSelection = {
  vegg: "standard",
  fronter: "standard",
  benkeplate: "standard",
  gulv: "standard",
};

interface OptionItem {
  id: string;
  label: string;
  swatch: string;
  image: string | null;
}

interface CategoryConfig {
  id: CategoryId;
  label: string;
  hotspot: { x: number; y: number };
  options: OptionItem[];
}

const CATEGORIES: CategoryConfig[] = [
  {
    id: "vegg",
    label: "Veggfarge",
    hotspot: { x: 24, y: 42 },
    options: [
      {
        id: "standard",
        label: "Klassisk hvit",
        swatch: "#ECEAE4",
        image: null,
      },
      { id: "sand", label: "Varm sand", swatch: "#C8BCAE", image: veggSand },
      {
        id: "terrakotta",
        label: "Terrakotta",
        swatch: "#B97D64",
        image: veggTerrakotta,
      },
      { id: "koks", label: "Koksgrå", swatch: "#3E4145", image: veggKoks },
    ],
  },
  {
    id: "fronter",
    label: "Kjøkkenfronter",
    hotspot: { x: 48, y: 74 },
    options: [
      { id: "standard", label: "Matt hvit", swatch: "#F3F3F1", image: null },
      {
        id: "salvie",
        label: "Salviegrønn",
        swatch: "#8F9F8E",
        image: fronterSalvie,
      },
      { id: "eik", label: "Varm eik", swatch: "#B98F63", image: fronterEik },
      { id: "mork", label: "Koksgrå", swatch: "#36383B", image: fronterMork },
    ],
  },
  {
    id: "benkeplate",
    label: "Benkeplate",
    hotspot: { x: 48, y: 61 },
    options: [
      {
        id: "standard",
        label: "Lys kompositt",
        swatch: "#E5E4E0",
        image: null,
      },
      {
        id: "marmor",
        label: "Hvit marmor",
        swatch: "#EFEFEF",
        image: benkeplateMarmor,
      },
      {
        id: "eik",
        label: "Helhetlig eik",
        swatch: "#B68452",
        image: benkeplateEik,
      },
      {
        id: "svart",
        label: "Matt svart",
        swatch: "#2C2E30",
        image: benkeplateSvart,
      },
    ],
  },
  {
    id: "gulv",
    label: "Gulv",
    hotspot: { x: 24, y: 86 },
    options: [
      { id: "standard", label: "Natur eik", swatch: "#9A6B47", image: null },
      {
        id: "gyllen",
        label: "Gyllen eik",
        swatch: "#C29666",
        image: gulvGyllen,
      },
      {
        id: "hvit",
        label: "Hvitpigmentert",
        swatch: "#D6C5B1",
        image: gulvHvit,
      },
      {
        id: "graabrun",
        label: "Gråbrun eik",
        swatch: "#8C8277",
        image: gulvGraabrun,
      },
    ],
  },
];

const ALL_LAYER_IMAGES = CATEGORIES.flatMap((c) =>
  c.options.map((o) => o.image).filter((img): img is string => Boolean(img)),
);

function getSelectedImage(category: CategoryId, value: string): string | null {
  const cat = CATEGORIES.find((c) => c.id === category);
  return cat?.options.find((o) => o.id === value)?.image ?? null;
}

/* ---------- 1. Bildelag med SVG-masker ---------- */

interface Kitchen3ALayersProps {
  baseImage: string;
  selection: KitchenSelection;
}

export const Kitchen3ALayers: React.FC<Kitchen3ALayersProps> = ({
  baseImage,
  selection,
}) => {
  // Forhåndslast alle 12 variantbildene så bytte skjer umiddelbart
  useEffect(() => {
    ALL_LAYER_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const wallImg = getSelectedImage("vegg", selection.vegg);
  const floorImg = getSelectedImage("gulv", selection.gulv);
  const cabinetsImg = getSelectedImage("fronter", selection.fronter);
  const countertopImg = getSelectedImage("benkeplate", selection.benkeplate);

  return (
    <svg
      viewBox="0 0 1000 622"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full pointer-events-none block"
      aria-hidden
    >
      <defs>
        {/* Gulv */}
        <clipPath id="k3a-floor">
          <polygon points="0,490 104,448 104,563 200,563 330,443 330,526 622,526 622,430 710,430 1000,575 1000,622 0,622" />
        </clipPath>

        {/* Kjøkkenfronter (overskap, underskap og kjøkkenøy) */}
        <clipPath id="k3a-cabinets">
          <polygon points="346,239 645,239 645,307 346,307" />
          <polygon points="341,358 653,358 653,446 341,446" />
          <polygon points="331,399 623,399 623,526 331,526" />
        </clipPath>

        {/* Benkeplate (kjøkkenøy og bakbenk) */}
        <clipPath id="k3a-countertop">
          <polygon points="360,373 594,373 625,395 625,399 327,399 327,395" />
          <polygon points="347,354 650,354 650,359 342,359" />
        </clipPath>
      </defs>

      {/* Basebilde eller valgt veggbilde direkte i bunn (uten maske) */}
      <image href={wallImg ?? baseImage} width="1000" height="622" />

      {/* Valgte lag oppå */}
      {floorImg && (
        <image
          href={floorImg}
          width="1000"
          height="622"
          clipPath="url(#k3a-floor)"
        />
      )}
      {cabinetsImg && (
        <image
          href={cabinetsImg}
          width="1000"
          height="622"
          clipPath="url(#k3a-cabinets)"
        />
      )}
      {countertopImg && (
        <image
          href={countertopImg}
          width="1000"
          height="622"
          clipPath="url(#k3a-countertop)"
        />
      )}
    </svg>
  );
};

/* ---------- 2. Handlingsknapper (brukes over bildet på desktop og under på mobil) ---------- */

interface KitchenCustomizerActionButtonsProps {
  isEditing: boolean;
  onToggleEditing: (next: boolean) => void;
  selection: KitchenSelection;
  onChange: (next: KitchenSelection) => void;
}

export const KitchenCustomizerActionButtons: React.FC<
  KitchenCustomizerActionButtonsProps
> = ({ isEditing, onToggleEditing, selection, onChange }) => {
  const hasChanges =
    selection.vegg !== "standard" ||
    selection.fronter !== "standard" ||
    selection.benkeplate !== "standard" ||
    selection.gulv !== "standard";

  if (isEditing) {
    return (
      <div className="flex items-center gap-2">
        {hasChanges && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_KITCHEN_SELECTION)}
            className="flex items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] shadow-md transition hover:bg-[#EEEEFD] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Nullstill
          </button>
        )}
        <button
          type="button"
          onClick={() => onToggleEditing(false)}
          className="flex items-center gap-1.5 rounded-full bg-[#6C7CE6] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#5768D6] cursor-pointer"
        >
          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          Ferdig
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onToggleEditing(true)}
      className="flex items-center gap-1.5 rounded-full bg-[#6C7CE6] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#5768D6] cursor-pointer"
    >
      <Paintbrush className="h-3.5 w-3.5" />
      Tilpass kjøkken
    </button>
  );
};

/* ---------- 3. Blyant-punkter og fargevelger-panel ---------- */

interface KitchenCustomizerControlsProps {
  isEditing: boolean;
  onToggleEditing: (next: boolean) => void;
  selection: KitchenSelection;
  onChange: (next: KitchenSelection) => void;
}

export const KitchenCustomizerControls: React.FC<
  KitchenCustomizerControlsProps
> = ({ isEditing, onToggleEditing, selection, onChange }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(
    "benkeplate",
  );

  // Åpne benkeplate som standard hver gang brukeren starter tilpasning
  useEffect(() => {
    if (isEditing) setActiveCategory("benkeplate");
  }, [isEditing]);

  const activeConfig = CATEGORIES.find((c) => c.id === activeCategory) ?? null;

  const handleSelect = (category: CategoryId, optionId: string) => {
    onChange({ ...selection, [category]: optionId });
  };

  return (
    <>
      {/* Desktop: Topp-knapp ved siden av "Avslutt 3D-visning" */}
      <div className="hidden md:flex absolute top-4 right-44 items-center gap-2 z-30">
        <KitchenCustomizerActionButtons
          isEditing={isEditing}
          onToggleEditing={onToggleEditing}
          selection={selection}
          onChange={onChange}
        />
      </div>

      {/* Blyant-punkter på kjøkkenet når redigering er aktiv */}
      {isEditing &&
        CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              style={{ left: `${cat.hotspot.x}%`, top: `${cat.hotspot.y}%` }}
              aria-label={`Tilpass ${cat.label.toLowerCase()}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 z-30 cursor-pointer"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-md transition md:h-9 md:w-9 ${
                  isActive
                    ? "border-white bg-[#6C7CE6] text-white scale-110"
                    : "border-white bg-white/95 text-[#1A1A1A] group-hover:bg-[#EEEEFD]"
                }`}
              >
                <Pencil className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </span>
              <span
                className={`hidden md:inline-block rounded-full px-3 py-1 text-xs font-semibold shadow-md transition whitespace-nowrap ${
                  isActive
                    ? "bg-[#6C7CE6] text-white"
                    : "bg-white/95 text-[#1A1A1A] group-hover:bg-[#EEEEFD]"
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}

      {/* Valgpanel: bunnpanel på mobil, flytende panel øverst til høyre på desktop */}
      {isEditing && activeConfig && (
        <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-white p-4 pb-6 text-[#1A1A1A] shadow-[0_-8px_30px_rgba(0,0,0,0.28)] md:absolute md:inset-x-auto md:bottom-auto md:top-16 md:right-4 md:z-30 md:w-80 md:rounded-2xl md:bg-white/95 md:p-4 md:shadow-xl md:backdrop-blur-sm">
          {/* Mobil kategori-faner for enkel bytting */}
          <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 md:hidden">
            {CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeConfig.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    isSelected
                      ? "bg-[#6C7CE6] text-white"
                      : "bg-[#EEEEFD] text-[#1A1A1A]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold">{activeConfig.label}</h3>
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              aria-label="Lukk valgpanel"
              className="rounded-full p-1 text-[#444444] transition hover:bg-[#EEEEFD] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {activeConfig.options.map((opt) => {
              const isSelected = selection[activeConfig.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(activeConfig.id, opt.id)}
                  className={`relative flex flex-col items-start gap-2 rounded-xl border-2 p-2 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[#6C7CE6] bg-[#EEEEFD]"
                      : "border-[#E5E7EB] bg-white hover:border-[#6C7CE6]/50"
                  }`}
                >
                  <span
                    className="h-8 w-full rounded-lg border border-black/10 md:h-10"
                    style={{ backgroundColor: opt.swatch }}
                  />
                  <span className="text-xs font-semibold leading-tight">
                    {opt.label}
                  </span>
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#6C7CE6] text-white shadow">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
