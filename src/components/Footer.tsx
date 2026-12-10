import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

type SenderRole = "Førstegangskjøper" | "Megler" | "Noe annet";

const ROLES: SenderRole[] = ["Førstegangskjøper", "Megler", "Noe annet"];

export const Footer: React.FC = () => {
  const [role, setRole] = useState<SenderRole>("Førstegangskjøper");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !acceptedPrivacy) {
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setAcceptedPrivacy(false);
  };

  return (
    <footer className="w-full bg-[#F65635] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-10 lg:max-w-[86rem] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-28 lg:px-12 lg:py-10">
        <div className="flex flex-col justify-between">
          <div>
            <Link
              to="/"
              className="text-[26px] font-bold tracking-tight text-white"
            >
              BoligKompis
            </Link>

            <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-10">
              <div>
                <h3 className="text-base font-bold text-white">Bedrift</h3>
                <ul className="mt-3 space-y-2.5 text-[15px] text-white">
                  <li>
                    <a
                      href="#bli-medlem"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Bli medlem
                    </a>
                  </li>
                  <li>
                    <a
                      href="#egenkapital"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Egenkapital
                    </a>
                  </li>
                  <li>
                    <a
                      href="#samfunnsansvar"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Samfunnsansvar
                    </a>
                  </li>
                  <li>
                    <a
                      href="#partnere"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Våre partnere
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">Personvern</h3>
                <ul className="mt-3 space-y-2.5 text-[15px] text-white">
                  <li>
                    <a
                      href="#cookies"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Cookies
                    </a>
                  </li>
                  <li>
                    <a
                      href="#personvern"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Personvern
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">Kontakt oss</h3>
                <ul className="mt-3 space-y-2.5 text-[15px] text-white">
                  <li>
                    <a
                      href="#kontaktskjema"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Kontakt oss
                    </a>
                  </li>
                  <li>
                    <a
                      href="#presse"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Pressehenvendelser
                    </a>
                  </li>
                  <li>
                    <a
                      href="#okonomi"
                      className="transition hover:text-white/80 hover:underline underline-offset-4"
                    >
                      Økonomihenvendelser
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-base font-bold text-white">Følg oss</h3>
            <div className="mt-4 flex items-center gap-3.5">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#F13A15] shadow-sm transition hover:scale-105"
              >
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2.1"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2.1"
                  />
                  <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#F13A15] shadow-sm transition hover:scale-105"
              >
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M13.8 21v-8.2h2.8l.4-3.3h-3.2V7.4c0-.9.3-1.6 1.6-1.6h1.7V2.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.3h2.9V21h3.4z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#F13A15] shadow-sm transition hover:scale-105"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M6.9 8.5H3.5V20h3.4V8.5zM5.2 3C4.1 3 3.2 3.9 3.2 5s.9 2 2 2 2-.9 2-2-.9-2-2-2zm15.3 10.2c0-3.4-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.5H9.4c0 1.1 0 11.5 0 11.5h3.4v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h3.4v-6.8z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#F13A15] shadow-sm transition hover:scale-105"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16.6 5.8c-.9-.9-1.5-2.1-1.6-3.5h-2.9v12.9c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.8c-.3 0-.5-.1-.8-.1-3 0-5.4 2.4-5.4 5.4s2.4 5.4 5.4 5.4 5.4-2.4 5.4-5.4V8.8c1.1.8 2.5 1.3 4 1.3V7.2c-1 0-1.8-.5-2.4-1.4z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Høyre kolonne: kontaktskjema */}
        <section
          id="kontaktskjema"
          className="rounded-[24px] border-[1.5px] border-[#6C7CE6] bg-[#FFF0EA] p-5 text-[#1A1A1A] sm:p-9"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Rollevalg */}
            <div>
              <span className="mb-2.5 block text-base font-normal text-[#1A1A1A]">
                Jeg er
              </span>
              <div className="flex flex-wrap gap-2.5">
                {ROLES.map((item) => {
                  const isSelected = role === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setRole(item)}
                      className={`flex-auto whitespace-nowrap rounded-lg border border-[#6C7CE6] px-3.5 py-2.5 text-center text-xs transition cursor-pointer sm:text-[13px] ${
                        isSelected
                          ? "bg-[#6C7CE6] font-semibold text-white"
                          : "bg-transparent font-normal text-[#6B6B73] hover:bg-[#EEEEFD]/60"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navn og e-post */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-base font-normal text-[#1A1A1A]"
                >
                  Navn
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Fornavn og etternavn"
                  className="w-full rounded-lg border border-[#6C7CE6] bg-transparent px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#6B6B73] focus:border-[#5768D6] focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#6C7CE6]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-base font-normal text-[#1A1A1A]"
                >
                  E-post
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Navn@epost.com"
                  className="w-full rounded-lg border border-[#6C7CE6] bg-transparent px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#6B6B73] focus:border-[#5768D6] focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#6C7CE6]/20"
                />
              </div>
            </div>

            {/* Melding */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-base font-normal text-[#1A1A1A]"
              >
                Hva lurer du på?
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Skriv inn det du lurer på, så finner vi ut av resten."
                className="w-full resize-none rounded-xl border border-[#6C7CE6] bg-transparent p-3.5 text-sm text-[#1A1A1A] placeholder:text-[#6B6B73] focus:border-[#5768D6] focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#6C7CE6]/20"
              />
            </div>

            {/* Firkantet blå-lilla avkrysningsboks */}
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#444444] cursor-pointer">
              <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                <input
                  type="checkbox"
                  required
                  checked={acceptedPrivacy}
                  onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  className="peer h-4 w-4 appearance-none rounded-[2px] border border-[#6C7CE6] bg-transparent checked:bg-[#6C7CE6] cursor-pointer transition-colors"
                />
                <Check className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100 stroke-[3]" />
              </span>
              <span>
                Jeg godtar at BoligKompis lagrer opplysningene mine for å svare
                på henvendelsen. Les vilkår her{" "}
                <a
                  href="#personvern"
                  className="underline decoration-[#F65635] underline-offset-2 transition hover:text-[#6C7CE6]"
                >
                  Personvernerklæring.
                </a>
              </span>
            </label>

            {submitted && (
              <p className="rounded-lg bg-[#EEEEFD] px-4 py-2.5 text-center text-xs font-medium text-[#5768D6]">
                Takk for meldingen! Vi tar kontakt med deg så snart vi kan.
              </p>
            )}

            <div className="pt-1 text-center">
              <button
                type="submit"
                className="inline-flex w-full max-w-[280px] items-center justify-center rounded-full bg-[#6C7CE6] px-8 py-3.5 text-base font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:bg-[#5768D6] cursor-pointer"
              >
                Send melding
              </button>
            </div>
          </form>
        </section>
      </div>
    </footer>
  );
};
