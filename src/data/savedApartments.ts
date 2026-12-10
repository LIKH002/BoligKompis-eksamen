import { useSyncExternalStore } from "react";

// Favoritter og interessemeldinger, lagret i nettleseren (ingen innlogging ennå)
const STORAGE_KEY = "boligkompis:saved";

export interface SentInterest {
  id: string; // "2A"
  sentAt: string; // ISO-dato
}

interface SavedState {
  favorites: string[];
  interests: SentInterest[];
}

const EMPTY: SavedState = { favorites: [], interests: [] };

// Samme objekt returneres til det endres – det krever useSyncExternalStore
let cache: SavedState | null = null;
const listeners = new Set<() => void>();

function read(): SavedState {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    // localStorage kan mangle (privat modus) eller inneholde ugyldig JSON
    cache = EMPTY;
  }
  return cache!;
}

function write(next: SavedState) {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Klarer vi ikke lagre, fungerer det likevel så lenge siden er åpen
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Oppdater også når en annen fane endrer lagringen
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function toggleFavorite(id: string) {
  const state = read();
  const favorites = state.favorites.includes(id)
    ? state.favorites.filter((f) => f !== id)
    : [...state.favorites, id];
  write({ ...state, favorites });
}

export function sendInterest(id: string) {
  const state = read();
  if (state.interests.some((i) => i.id === id)) return;
  write({
    ...state,
    interests: [...state.interests, { id, sentAt: new Date().toISOString() }],
  });
}

export function removeInterest(id: string) {
  const state = read();
  const interests = state.interests.filter((i) => i.id !== id);
  write({ ...state, interests });
}

export function useSavedApartments() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    favorites: state.favorites,
    interests: state.interests,
    isFavorite: (id: string) => state.favorites.includes(id),
    hasSentInterest: (id: string) => state.interests.some((i) => i.id === id),
    toggleFavorite,
    sendInterest,
    removeInterest,
  };
}
