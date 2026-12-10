import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  Calculator,
  ChevronRight,
  Heart,
  LogOut,
  Mail,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { TopNav } from "../components/TopNav";
import { formatPrice, getApartment } from "../data/apartments";
import { useSavedApartments } from "../data/savedApartments";
import mascotImg from "../assets/mascot/Hund.png";

type Section = "favoritter" | "interessemeldinger";

// Fast testbruker – det finnes ingen innlogging ennå
const USER = {
  name: "Ola Nordmann",
  email: "ola.nordmann@example.no",
  initials: "ON",
};

const APARTMENT_PATH = "/prosjekt/kirkeveien-park";

export const ProfilePage: React.FC = () => {
  const { section } = useParams();

  // /profil, /profil/favoritter og /profil/interessemeldinger – alt annet sendes til /profil
  const activeSection: Section | null =
    section === "favoritter" || section === "interessemeldinger"
      ? section
      : null;
  if (section && !activeSection) return <Navigate to="/profil" replace />;

  return (
    <div className="flex min-h-[54rem] flex-col bg-surface-neutral-100">
      <TopNav />

      {/* Meny til venstre, panel helt ut til høyre kant */}
      <main className="grid flex-1 pt-6 md:grid-cols-[300px_1fr] md:gap-8 md:pl-12 lg:pl-20">
        {/* Venstre: bruker og meny */}
        <aside className="flex flex-col gap-4 px-4 pb-6 md:px-0">
          <div className="flex items-center gap-3 rounded-2xl bg-surface-white p-3 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-coral-300 text-sm font-bold text-white">
              {USER.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{USER.name}</p>
              <p className="truncate text-xs text-text-muted">{USER.email}</p>
            </div>
          </div>

          <MenuGroup title="Mine boliger">
            <MenuLink
              to="/profil/favoritter"
              icon={Heart}
              label="Favoritter"
              active={activeSection === "favoritter"}
            />
            <MenuLink
              to="/profil/interessemeldinger"
              icon={Mail}
              label="Interessemeldinger"
              active={activeSection === "interessemeldinger"}
            />
            {/* Visuelt menypunkt fra designskissen – funksjonalitet er avgrenset bort i prototypen */}
            <MenuButton icon={Calculator} label="Min økonomi" />
          </MenuGroup>

          <MenuGroup title="Konto">
            {/* Kontohandlinger vises som del av grensesnittet, men krever autentisering i en fullversjon */}
            <MenuButton icon={User} label="Rediger profil" />
            <MenuButton icon={LogOut} label="Logg ut" />
          </MenuGroup>
        </aside>

        {/* Høyre: hvitt panel ned til footeren, med hunden nederst til venstre.
            Uten valgt seksjon (/profil) er panelet grått og bare hunden vises. */}
        <section
          className={`flex flex-col md:rounded-tl-3xl ${
            activeSection ? "bg-surface-white" : ""
          }`}
        >
          {activeSection && (
            <div className="w-full max-w-3xl px-4 pt-6 pb-8 md:px-8">
              {activeSection === "favoritter" ? (
                <FavoritesList />
              ) : (
                <InterestsList />
              )}
            </div>
          )}

          {/* Hunden står foran panelet og titter opp fra footeren.
              w-* = størrelse, md:-ml-* = hvor langt den stikker ut til venstre */}
          <img
            src={mascotImg}
            alt=""
            aria-hidden
            className="pointer-events-none mt-auto block w-80 self-center md:-ml-6 md:self-start lg:w-[30rem]"
          />
        </section>
      </main>
    </div>
  );
};

/* ---------- Meny ---------- */

const MenuGroup: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div>
    <p className="mb-2 text-xs font-semibold tracking-wide text-text-secondary uppercase">
      {title}
    </p>
    <nav className="flex flex-col gap-1 rounded-2xl bg-surface-white p-2 shadow-sm">
      {children}
    </nav>
  </div>
);

const itemClass = (active: boolean) =>
  `flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-sm transition cursor-pointer ${
    active
      ? "bg-brand-coral-300 font-semibold text-white"
      : "text-text-primary hover:bg-brand-coral-50"
  }`;

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
}

const MenuLink: React.FC<MenuItemProps & { to: string; active: boolean }> = ({
  to,
  icon: Icon,
  label,
  active,
}) => (
  <Link
    to={to}
    aria-current={active ? "page" : undefined}
    className={itemClass(active)}
  >
    <Icon className="h-4 w-4 shrink-0" />
    <span className="flex-1">{label}</span>
    <ChevronRight className="h-4 w-4 shrink-0" />
  </Link>
);

const MenuButton: React.FC<MenuItemProps> = ({ icon: Icon, label }) => (
  <button type="button" className={itemClass(false)}>
    <Icon className="h-4 w-4 shrink-0" />
    <span className="flex-1 text-left">{label}</span>
    <ChevronRight className="h-4 w-4 shrink-0" />
  </button>
);

/* ---------- Lister ---------- */

const FavoritesList: React.FC = () => {
  const { favorites, toggleFavorite } = useSavedApartments();

  return (
    <>
      <h1 className="mb-4 text-xl font-semibold">Favoritter</h1>
      {favorites.length === 0 ? (
        <EmptyState text="Du har ingen favoritter ennå. Trykk på hjertet på en leilighet for å lagre den her." />
      ) : (
        <ul className="flex flex-col gap-3">
          {favorites.map((id) => (
            <ApartmentRow key={id} id={id} from="/profil/favoritter">
              <button
                type="button"
                onClick={() => toggleFavorite(id)}
                aria-label={`Fjern leilighet ${id} fra favoritter`}
                className="rounded-full p-1.5 text-[#C82333] transition hover:bg-black/5 cursor-pointer"
              >
                <Heart className="h-5 w-5 fill-current" />
              </button>
            </ApartmentRow>
          ))}
        </ul>
      )}
    </>
  );
};

const InterestsList: React.FC = () => {
  const { interests, removeInterest } = useSavedApartments();
  const [confirmWithdrawId, setConfirmWithdrawId] = useState<string | null>(
    null,
  );

  // Lukk bekreftelsesmodal med Escape-tasten
  useEffect(() => {
    if (!confirmWithdrawId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConfirmWithdrawId(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [confirmWithdrawId]);

  const handleConfirmWithdraw = () => {
    if (!confirmWithdrawId) return;
    removeInterest(confirmWithdrawId);
    setConfirmWithdrawId(null);
  };

  return (
    <>
      <h1 className="mb-4 text-xl font-semibold">Interessemeldinger</h1>
      {interests.length === 0 ? (
        <EmptyState text="Du har ikke meldt interesse for noen leiligheter ennå." />
      ) : (
        <ul className="flex flex-col gap-3">
          {interests.map((interest) => (
            <ApartmentRow
              key={interest.id}
              id={interest.id}
              from="/profil/interessemeldinger"
            >
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-brand-coral-300 px-3 py-1 text-xs font-semibold text-text-primary">
                  Sendt
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmWithdrawId(interest.id)}
                  className="rounded-full border border-[#D1D5DB] bg-white px-3 py-1 text-xs font-semibold text-[#1A1A1A] transition hover:border-[#6C7CE6] hover:text-[#6C7CE6] cursor-pointer"
                >
                  Trekk tilbake
                </button>
              </div>
            </ApartmentRow>
          ))}
        </ul>
      )}

      {/* Bekreftelsesmodal før interessen trekkes tilbake */}
      {confirmWithdrawId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="withdraw-interest-title"
          onClick={() => setConfirmWithdrawId(null)}
        >
          <div
            className="relative flex w-full max-w-[460px] flex-col items-center rounded-[28px] bg-white px-8 py-12 text-center shadow-2xl sm:px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setConfirmWithdrawId(null)}
              aria-label="Lukk vindu"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#7075DD] text-white shadow-[0_3px_6px_rgba(0,0,0,0.18)] transition hover:bg-[#5768D6] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[2.25]" />
            </button>

            <h2
              id="withdraw-interest-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#1A1A1A]"
            >
              Trekke tilbake interesse?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#444444] sm:text-base">
              Er du sikker på at du vil trekke tilbake interessen din for{" "}
              <span className="font-semibold text-[#1A1A1A]">
                Leilighet {confirmWithdrawId}
              </span>
              ?
            </p>

            <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmWithdrawId(null)}
                className="inline-flex min-w-[130px] items-center justify-center rounded-full bg-[#EEEEFD] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#E4E4FB] cursor-pointer"
              >
                Avbryt
              </button>
              <button
                type="button"
                onClick={handleConfirmWithdraw}
                className="inline-flex min-w-[150px] items-center justify-center rounded-full bg-[#6C7CE6] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.2)] transition hover:bg-[#5768D6] cursor-pointer"
              >
                Ja, trekk tilbake
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Én leilighet i lista – klikk åpner leilighetssiden, children vises til høyre.
// from = hvilken profilside man kom fra, slik at tilbake-lenken går hit igjen
const ApartmentRow: React.FC<{
  id: string;
  from: string;
  children: React.ReactNode;
}> = ({ id, from, children }) => {
  const apartment = getApartment(id);
  if (!apartment) return null; // leiligheten finnes ikke lenger i dataene

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EEEEFD] p-3 transition hover:bg-[#E4E4FB]">
      <Link
        to={`${APARTMENT_PATH}/${apartment.id.toLowerCase()}`}
        state={{ from, backLabel: "Tilbake til profil" }}
        className="flex min-w-[210px] flex-1 items-center gap-3"
      >
        {/* Miniatyrbilde av leilighetens plantegning */}
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-white">
          {apartment.floorPlan && (
            <img
              src={apartment.floorPlan}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            Leilighet {apartment.id}
          </p>
          <p className="truncate text-xs text-text-secondary">
            {formatPrice(apartment.price)} · {apartment.area} m² ·{" "}
            {apartment.bedrooms} soverom
          </p>
        </div>
      </Link>
      <div className="ml-auto shrink-0">{children}</div>
    </li>
  );
};

const EmptyState: React.FC<{ text: string }> = ({ text }) => (
  <div className="rounded-2xl bg-brand-coral-50 p-6 text-sm text-text-secondary">
    <p>{text}</p>
    <Link
      to={APARTMENT_PATH}
      className="mt-3 inline-block font-semibold text-brand-orange-600 hover:text-brand-red-700"
    >
      Se ledige leiligheter →
    </Link>
  </div>
);
