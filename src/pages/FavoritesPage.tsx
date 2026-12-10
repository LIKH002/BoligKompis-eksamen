import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ChevronRight, Heart } from "lucide-react";
import { TopNav } from "../components/TopNav";
import { APARTMENTS, formatPrice } from "../data/apartments";
import { useSavedApartments } from "../data/savedApartments";
import kirkeveienImg from "../assets/building/kirkeveienpark-bygg.png";

const PROJECT_ID = "kirkeveien-park";
const PROJECT_NAME = "Kirkeveien Park";

interface FavoritesLocationState {
  projectId?: string;
}

export function FavoritesPage() {
  const location = useLocation();
  const initialProject =
    (location.state as FavoritesLocationState | null)?.projectId ?? null;

  const { favorites, toggleFavorite } = useSavedApartments();
  const [selectedProject, setSelectedProject] = useState<string | null>(
    initialProject,
  );

  // Henter ut full info for alle lagrede leiligheter, sortert i stigende rekkefølge (1A, 2A, 3A)
  const favoriteApartments = favorites
    .map((id) => APARTMENTS[id])
    .filter((apt): apt is NonNullable<typeof apt> => Boolean(apt))
    .sort((a, b) => a.id.localeCompare(b.id));

  const isViewingProject = selectedProject === PROJECT_ID;

  return (
    <div
      className={`min-h-[54rem] text-[#1A1A1A] ${
        isViewingProject ? "bg-[#F5F5F5]" : "bg-white"
      }`}
    >
      <TopNav />

      {!isViewingProject ? (
        /* Visning 1: Oversikt over favorittboligprosjekter */
        <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
          <h1 className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Favoritter
          </h1>
          <p className="mt-2 text-base text-[#1A1A1A]">
            Her finner du dine favorittboligprosjekt
          </p>

          {favoriteApartments.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-2xl bg-[#EEEEFD] px-6 py-12 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#F65635]">
                <Heart className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">
                Ingen favoritter lagret ennå
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-[#444444]">
                Trykk på hjertet inne på en leilighet for å lagre den her, så
                kan du enkelt sammenligne favorittene dine senere.
              </p>
              <Link
                to="/boligprosjekter"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-7 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
              >
                Utforsk boligprosjekter
              </Link>
            </div>
          ) : (
            <div className="mt-8 flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(PROJECT_ID)}
                className="flex w-full items-center gap-4 rounded-2xl bg-[#EEEEFD] p-4 text-left shadow-[0_3px_8px_rgba(0,0,0,0.12)] transition hover:bg-[#E4E4FB] sm:gap-7 sm:p-5 cursor-pointer"
              >
                <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-white sm:h-32 sm:w-52">
                  <img
                    src={kirkeveienImg}
                    alt={PROJECT_NAME}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-[#1A1A1A] sm:text-xl">
                    {PROJECT_NAME}
                  </h2>
                  <p className="mt-1 text-sm text-[#1A1A1A] sm:text-base">
                    {favoriteApartments.length}{" "}
                    {favoriteApartments.length === 1
                      ? "leilighet"
                      : "leiligheter"}
                  </p>
                </div>

                <ChevronRight
                  className="h-6 w-6 shrink-0 text-[#1A1A1A] sm:mr-2"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          )}
        </main>
      ) : (
        /* Visning 2: Lagrede favorittleiligheter i Kirkeveien Park */
        <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-10">
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            className="mb-6 inline-flex items-center gap-2 text-sm font-normal text-[#1A1A1A] transition-colors hover:text-[#F13A15] sm:text-base cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2]" />
            Tilbake til boligprosjekter
          </button>

          <div className="mx-auto max-w-5xl">
            <h1 className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Favoritter
            </h1>
            <p className="mt-2 text-base text-[#1A1A1A]">
              Her er dine favorittleiligheter fra {PROJECT_NAME}
            </p>

            {favoriteApartments.length === 0 ? (
              <div className="mt-8 flex flex-col items-center rounded-2xl bg-[#EEEEFD] px-6 py-12 text-center">
                <p className="text-base font-medium text-[#1A1A1A]">
                  Du har ingen lagrede leiligheter i {PROJECT_NAME}.
                </p>
                <Link
                  to="/prosjekt/kirkeveien-park"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-7 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
                >
                  Se leilighetene i {PROJECT_NAME}
                </Link>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {favoriteApartments.map((apt) => (
                  <article
                    key={apt.id}
                    className="flex flex-col rounded-2xl bg-[#EEEEFD] p-5 sm:p-6"
                  >
                    {/* Forhåndsvisningsbilde med favoritt-hjerte */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
                      {apt.previewImage ? (
                        <img
                          src={apt.previewImage}
                          alt={`Utsikt fra Leilighet ${apt.id}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#F5F5F5] text-xs text-[#6B6B73]">
                          Bilde kommer
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleFavorite(apt.id)}
                        aria-label={`Fjern Leilighet ${apt.id} fra favoritter`}
                        title="Fjern fra favoritter"
                        className="absolute top-2.5 right-2.5 rounded-full p-1 transition hover:scale-110 cursor-pointer"
                      >
                        <Heart className="h-6 w-6 fill-[#E02437] text-[#E02437] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]" />
                      </button>
                    </div>

                    {/* Leilighetsnavn og etasje */}
                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-[26px]">
                      Leilighet {apt.id}
                    </h2>
                    <p className="mt-0.5 text-base text-[#1A1A1A]">
                      {apt.floor}. etasje
                    </p>

                    {/* Nøkkeltall (2x2 rutenett) */}
                    <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm">
                      <div>
                        <dt className="text-[11px] font-bold tracking-wider text-[#1A1A1A] uppercase">
                          Areal
                        </dt>
                        <dd className="mt-0.5 text-[#1A1A1A]">{apt.area}m²</dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-bold tracking-wider text-[#1A1A1A] uppercase">
                          Rom
                        </dt>
                        <dd className="mt-0.5 text-[#1A1A1A]">
                          {apt.rooms} ({apt.bedrooms} sov.)
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-bold tracking-wider text-[#1A1A1A] uppercase">
                          Balkong
                        </dt>
                        <dd className="mt-0.5 text-[#1A1A1A]">
                          {apt.balconyArea.replace(" ", "")}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-bold tracking-wider text-[#1A1A1A] uppercase">
                          Utsikt
                        </dt>
                        <dd className="mt-0.5 text-[#1A1A1A]">
                          {apt.viewLabel}
                        </dd>
                      </div>
                    </dl>

                    {/* Skillelinje og pris */}
                    <hr className="mt-5 mb-4 border-t border-[#1A1A1A]/75" />

                    <p className="text-xl font-normal text-[#1A1A1A]">
                      {formatPrice(apt.price)}
                    </p>

                    {/* CTA-knapp nederst – sender med hvor brukeren kom fra */}
                    <div className="mt-6 flex justify-center pt-1">
                      <Link
                        to={`/prosjekt/kirkeveien-park/${apt.id.toLowerCase()}`}
                        state={{
                          from: "/favoritter",
                          backLabel: "Tilbake til favoritter",
                          projectId: PROJECT_ID,
                        }}
                        className="inline-flex items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6]"
                      >
                        Se leilighet
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
