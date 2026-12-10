import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { TopNav } from "../components/TopNav";
import { MapSection, type MapPoint } from "../components/MapSection";
import { SearchSection } from "../components/SearchSection";
import { KIRKEVEIEN_AVAILABLE, KIRKEVEIEN_TOTAL } from "../data/kirkeveienPark";
import kirkeveienImg from "../assets/building/kirkeveienpark-bygg.png";
import fagerborgImg from "../assets/building/fagerbortkvartal-bygg.png";
import torshovImg from "../assets/building/torshovhage-bygg.png";

// Boligprosjekter som vises i både listen og kartet
const projects = [
  {
    id: "kirkeveien-park",
    name: "Kirkeveien Park",
    area: "Frogner",
    // Regnes ut fra statusene i kirkeveienPark.ts, så de alltid stemmer med byggvisningen
    total: KIRKEVEIEN_TOTAL,
    available: KIRKEVEIEN_AVAILABLE,
    lat: 59.9275,
    lng: 10.7125,
    image: kirkeveienImg,
  },
  {
    id: "fagerborg-kvartal",
    name: "Fagerborg Kvartal",
    area: "St.Hanshaugen",
    total: 9,
    available: 0,
    lat: 59.9285,
    lng: 10.7315,
    image: fagerborgImg,
  },
  {
    id: "torshov-hage",
    name: "Torshov Hage",
    area: "Sagene",
    total: 15,
    available: 0,
    lat: 59.9352,
    lng: 10.7645,
    image: torshovImg,
  },
];

// Felles høyde for prosjektlista og kartet på store skjermer (OpenLayers trenger fast høyde)
const PANEL_HEIGHT =
  "lg:h-[calc(100vh-12rem)] lg:min-h-[480px] lg:max-h-[720px]";

export function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Filtrerer prosjekter på navn eller bydel – brukes av både liste og kart
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.area.toLowerCase().includes(query),
    );
  }, [search]);

  // Punktdata til kartet
  const points = useMemo<MapPoint[]>(
    () =>
      filtered.map((p) => ({
        id: p.id,
        name: p.name,
        lat: p.lat,
        lng: p.lng,
        sold: p.available === 0,
      })),
    [filtered],
  );

  // Hvis valgt prosjekt filtreres bort i søket, lukkes popupen automatisk
  const selected = filtered.find((p) => p.id === selectedId) ?? null;
  const isSelectedSold = selected?.available === 0;

  const statusText = !search.trim()
    ? `${projects.length} prosjekter kommer til Oslo`
    : filtered.length === 0
      ? `Ingen treff på «${search}»`
      : `${filtered.length} treff på «${search}»`;

  return (
    <div className="bg-[#F5F5F5] text-[#1A1A1A]">
      <TopNav />

      {/* Mobil: som før. Nettleser (lg): samme plassering som profilsiden, med luft til høyre og nederst */}
      <main className="mx-auto grid max-w-7xl items-start gap-6 px-5 py-6 sm:px-6 lg:mx-0 lg:max-w-none lg:grid-cols-[360px_1fr] lg:gap-8 lg:pt-6 lg:pr-20 lg:pb-9 lg:pl-20">
        {/* Venstre kolonne: søk og prosjektliste */}
        <section
          className={`${PANEL_HEIGHT} lg:[&>*]:h-full lg:[&>*]:overflow-y-auto lg:[&>*]:border lg:[&>*]:border-[#8E98E8]`}
        >
          <SearchSection
            projects={filtered}
            search={search}
            onSearchChange={setSearch}
            statusText={statusText}
            selectedId={selected?.id ?? null}
            onSelect={setSelectedId}
          />
        </section>

        {/* Høyre kolonne: kart med pins og popup – høyden må være fast for OpenLayers */}
        <section
          className={`relative h-[520px] overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-md sm:h-[580px] ${PANEL_HEIGHT} lg:rounded-3xl lg:border-0 lg:shadow-sm`}
        >
          <MapSection
            points={points}
            selectedId={selected?.id ?? null}
            onSelect={setSelectedId}
            popup={
              selected ? (
                <div className="w-[270px] rounded-[24px] border border-[#E5E7EB]/80 bg-white p-5 shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:w-[295px]">
                  {/* Lukkeknapp oppe til høyre */}
                  <div className="mb-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Lukk prosjektkort"
                      className="rounded-full p-1 text-[#1A1A1A] transition hover:bg-[#F5F5F5] cursor-pointer"
                    >
                      <X className="h-5 w-5 stroke-[2]" />
                    </button>
                  </div>

                  {/* Byggbilde */}
                  <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5F5F5]">
                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Prosjektinfo */}
                  <h2 className="text-xl font-bold leading-snug text-[#1A1A1A]">
                    {selected.name}
                  </h2>
                  <p className="mt-0.5 mb-5 text-sm text-[#444444]">
                    {isSelectedSold
                      ? "Ingen leiligheter tilgjengelig"
                      : `${selected.available} av ${selected.total} leiligheter tilgjengelig`}
                  </p>

                  {/* Handlingsknapp eller SOLGT-merke */}
                  <div className="flex justify-center">
                    {isSelectedSold ? (
                      <span
                        aria-disabled="true"
                        className="inline-flex cursor-not-allowed items-center justify-center rounded-full bg-[#B0ACAC] px-11 py-2.5 text-sm font-semibold text-[#6B6B73]"
                      >
                        SOLGT
                      </span>
                    ) : (
                      <Link
                        to={`/prosjekt/${selected.id}`}
                        className="inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
                      >
                        Se leilighetene
                      </Link>
                    )}
                  </div>
                </div>
              ) : null
            }
          />
        </section>
      </main>
    </div>
  );
}
