# BoligKompis

Responsiv frontendprototype utviklet i emnet **PRO203 Smidig prosjekt** av **Gruppe Tinn** på oppdrag fra **EIER AS**. Løsningen skal gjøre det enklere for boligkjøpere å utforske nybyggprosjekter, vurdere romfølelse og solforhold, samt tilpasse materialvalg før kjøp.

## Publisert prototype

- **Nettadresse (Vercel):** https://bolig-kompis.vercel.app

Løsningen krever ingen opprettelse av brukerkonto eller innlogging for å testes.

## Hovedfunksjonalitet

- **Utvendig 3D-byggvelger:** Utforsk bygget fra ulike vinkler, velg etasje og veksle mellom dag/natt og sommer/vinter.
- **Innvendig 3D-romvisning:** Naviger mellom rom i leilighetene ved hjelp av prosentbaserte navigasjonspunkter (_hotspots_) og synkronisert mini-plantegning.
- **Kjøkkentilpasning (Leilighet 3A):** Tilpass veggfarge, kjøkkenfronter, benkeplate og gulv i sanntid (256 kombinasjoner bygget med SVG `clipPath`-masker og forhåndslastede bildevarianter).
- **Lånekalkulator og boligoversikt:** Beregn månedlige lånekostnader, filtrer og sammenlign leiligheter.
- **Favoritter og interesseskjema:** Lagre favorittleiligheter og meld interesse. Data lagres lokalt i nettleseren (`localStorage`) og vises på profilsiden.

## Teknologistakk

- **Rammeverk og språk:** React, TypeScript, Vite
- **Styling og ikoner:** Tailwind CSS, Lucide React
- **Navigasjon:** React Router
- **Versjonskontroll og publisering:** GitHub, Vercel

## Slik kjører du løsningen lokalt

Løsningen er en ren frontendapplikasjon og krever ingen backend-server, database eller miljøvariabler (`.env`).

### Krav til utviklingsmiljø

- **Node.js** (versjon 18 eller nyere)
- **npm** (følger med Node.js)

### Installasjon og oppstart

1. Pakk ut ZIP-filen eller klon repositoriet, og naviger til prosjektmappen i terminalen (der `package.json` ligger).
2. Installer nødvendige avhengigheter:
   ```bash
   npm install
   ```
3. Start lokal utviklingsserver:
   ```bash
   npm run dev
   ```
4. Åpne adressen som vises i terminalen (vanligvis `http://localhost:5173`) i nettleseren.

For å kjøre typesjekking og bygge en produksjonsklar versjon til `dist/`-mappen:

```bash
npm run build
```

## Prosjektstruktur

- `src/pages/` – Hovedsider (prosjektoversikt, byggvisning, leilighetsdetaljer, favoritter, interesseskjema og profil)
- `src/components/` – Gjenbrukbare komponenter (navigasjon, 3D-visning, kjøkkenvelger, lånekalkulator og modaler)
- `src/data/` – Strukturerte datafiler for boligprosjekter, leiligheter og lokal tilstandshåndtering
- `src/assets/` – Bilder, plantegninger og grafiske elementer
