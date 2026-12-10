import { ChevronRight, Search } from "lucide-react";

export interface SearchProjectItem {
  id: string;
  name: string;
  area: string;
  total: number;
  available: number;
  image?: string;
}

interface SearchSectionProps {
  projects: SearchProjectItem[];
  search: string;
  onSearchChange: (value: string) => void;
  statusText: string;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export function SearchSection({
  projects,
  search,
  onSearchChange,
  statusText,
  selectedId,
  onSelect,
}: SearchSectionProps) {
  return (
    <aside className="flex w-full flex-col rounded-[24px] border border-[#8E98E8] bg-white p-6 shadow-sm">
      {/* Overskrift */}
      <h1 className="mb-4 text-[26px] font-bold tracking-tight text-[#1A1A1A]">
        Nye boligprosjekter
      </h1>

      {/* Pilleformet søkefelt */}
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#1A1A1A]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Søk område..."
          aria-label="Søk område eller boligprosjekt"
          className="w-full rounded-full border border-[#8E98E8] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1A1A1A] placeholder:text-[#6B6B73] transition focus:border-[#6C7CE6] focus:outline-none focus:ring-2 focus:ring-[#6C7CE6]/20"
        />
      </div>

      {/* Antall prosjekter / søketreff */}
      <p className="mb-3.5 text-[15px] font-medium text-[#1A1A1A]">
        {statusText}
      </p>

      {/* Liste med prosjektkort */}
      <div className="flex flex-col gap-3.5">
        {projects.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#8E98E8] p-4 text-center text-sm text-[#6B6B73]">
            Ingen prosjekter funnet for «{search}».
          </p>
        ) : (
          projects.map((project) => {
            const isSelected = selectedId === project.id;
            const isSold = project.available === 0;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelect(isSelected ? null : project.id)}
                aria-pressed={isSelected}
                className={`flex w-full items-center gap-3.5 rounded-2xl p-3 text-left transition cursor-pointer ${
                  isSold
                    ? "bg-[#F3F3FE] hover:bg-[#EAEAFD]"
                    : "bg-[#EEEEFD] shadow-[0_2px_6px_rgba(0,0,0,0.08)] hover:bg-[#E4E4FB]"
                } ${isSelected ? "ring-2 ring-[#6C7CE6]" : ""}`}
              >
                {/* Miniatyrbilde av bygget */}
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className={`h-full w-full object-cover ${
                        isSold ? "opacity-55" : ""
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F5F5F5] text-xs text-[#6B6B73]">
                      Bilde
                    </div>
                  )}
                </div>

                {/* Prosjektinfo og status */}
                <div className="min-w-0 flex-1">
                  <h2
                    className={`truncate text-[15px] font-bold ${
                      isSold ? "text-[#6B6B73]" : "text-[#1A1A1A]"
                    }`}
                  >
                    {project.name}
                  </h2>

                  <p className="mt-0.5 text-xs text-[#6B6B73]">
                    {project.area} · {project.total} leiligheter
                  </p>

                  <div className="mt-1.5">
                    {isSold ? (
                      <span className="inline-block text-xs font-semibold tracking-wide text-[#6C7CE6]">
                        SOLGT
                      </span>
                    ) : (
                      <span className="inline-block rounded-full bg-[#87C263] px-3 py-0.5 text-xs font-medium text-white">
                        {project.available} ledige
                      </span>
                    )}
                  </div>
                </div>

                {/* Pil til høyre */}
                <ChevronRight
                  className={`h-5 w-5 shrink-0 ${
                    isSold ? "text-[#6B6B73]" : "text-[#1A1A1A]"
                  }`}
                />
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
