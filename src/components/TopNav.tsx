import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CircleUserRound, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Hjem", end: true },
  { to: "/boligprosjekter", label: "Boligprosjekter", end: false },
  { to: "/favoritter", label: "Favoritter", end: false },
];

const ProfileNavLink: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <NavLink
    to="/profil"
    aria-label="Profil"
    onClick={onClick}
    className={({ isActive }) =>
      `relative inline-flex items-center justify-center rounded-full transition-colors ${
        isActive ? "text-[#B01200]" : "text-white hover:text-[#B01200]"
      }`
    }
  >
    {({ isActive }) => (
      <>
        <span
          aria-hidden="true"
          className={`absolute inset-[10%] rounded-full transition-colors ${
            isActive ? "bg-white" : "bg-transparent"
          }`}
        />
        <CircleUserRound
          className={`relative h-9 w-9 md:h-10 md:w-10 ${
            isActive ? "stroke-[2.25]" : "stroke-[1.75]"
          }`}
        />
      </>
    )}
  </NavLink>
);

export const TopNav: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="w-full bg-[#F65635] text-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 md:h-[84px] lg:px-10">
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="text-2xl font-bold tracking-tight text-white sm:text-[26px]"
        >
          BoligKompis
        </Link>

        {/* Desktop-navigasjon */}
        <nav className="hidden items-center gap-7 md:flex lg:gap-10">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="group text-base lg:text-[17px]"
            >
              {({ isActive }) => {
                const active =
                  isActive ||
                  (to === "/boligprosjekter" &&
                    pathname.startsWith("/prosjekt"));
                return (
                  <span className="inline-grid text-center">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 font-bold select-none"
                    >
                      {label}
                    </span>
                    <span
                      className={`col-start-1 row-start-1 underline-offset-4 decoration-2 ${
                        active
                          ? "font-bold underline"
                          : "font-normal group-hover:font-bold"
                      }`}
                    >
                      {label}
                    </span>
                  </span>
                );
              }}
            </NavLink>
          ))}

          <ProfileNavLink />
        </nav>

        {/* Mobil-handlinger: profilikon + hamburgermeny */}
        <div className="flex items-center gap-3 md:hidden">
          <ProfileNavLink onClick={() => setIsMenuOpen(false)} />

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Lukk meny" : "Åpne meny"}
            aria-expanded={isMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="h-7 w-7 stroke-[2]" />
            ) : (
              <Menu className="h-7 w-7 stroke-[2]" />
            )}
          </button>
        </div>
      </div>

      {/* Nedtrekksmeny på mobil */}
      {isMenuOpen && (
        <nav className="border-t border-white/20 bg-[#F65635] px-5 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => {
                  const active =
                    isActive ||
                    (to === "/boligprosjekter" &&
                      pathname.startsWith("/prosjekt"));
                  return `rounded-lg px-3 py-2.5 text-base transition-colors ${
                    active
                      ? "bg-white/15 font-bold"
                      : "font-normal hover:bg-white/10"
                  }`;
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
