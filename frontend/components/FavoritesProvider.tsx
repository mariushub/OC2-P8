"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

/** localStorage key where the ids of the favorite properties are saved. */
export const FAVORITES_STORAGE_KEY = "kasa-favorites";

/** What {@link useFavorites} returns. */
export type FavoritesContextValue = {
  /** Ids of the favorite properties, in the order they were added. */
  favoriteIds: string[];
  /** `false` until the saved favorites have been read from localStorage. */
  isLoaded: boolean;
  /** Tells whether a property is in the favorites. */
  isFavorite: (propertyId: string) => boolean;
  /** Adds the property to the favorites, or removes it if it is already there. */
  toggleFavorite: (propertyId: string) => void;
};

/** React Context holding the favorites; `null` outside of {@link FavoritesProvider}. */
const FavoritesContext = createContext<FavoritesContextValue | null>(null);

/** Functions to call when the favorites change, registered by React. */
const listeners = new Set<() => void>();

/**
 * Called by React to be notified of changes: by this tab (toggleFavorite)
 * or by another tab of the site (the browser "storage" event).
 */
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Current saved value (a JSON string), read by React in the browser. */
function getSnapshot() {
  try {
    return localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

/** On the server there is no localStorage: `null` means "not loaded yet". */
function getServerSnapshot() {
  return null;
}

/** Turns the saved JSON string into a list of ids, ignoring invalid data. */
function parseFavorites(savedValue: string | null): string[] {
  if (!savedValue) return [];

  try {
    const saved = JSON.parse(savedValue);
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/**
 * Shares the favorites with every component of the site (React Context)
 * and keeps them in localStorage, so they are still there on the next visit.
 *
 * @example
 * // app/layout.tsx
 * <FavoritesProvider>{children}</FavoritesProvider>
 */
export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  // React's hook to read an external store (here localStorage) and re-render when it changes
  const savedValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const favoriteIds = useMemo(() => parseFavorites(savedValue), [savedValue]);

  function toggleFavorite(propertyId: string) {
    const newFavoriteIds = favoriteIds.includes(propertyId)
      ? favoriteIds.filter((id) => id !== propertyId)
      : [...favoriteIds, propertyId];

    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newFavoriteIds));
    } catch {
      // Storage unavailable (e.g. blocked by the browser): nothing can be saved
    }

    // The "storage" event only reaches the other tabs, so this tab is notified here
    listeners.forEach((listener) => listener());
  }

  function isFavorite(propertyId: string) {
    return favoriteIds.includes(propertyId);
  }

  return (
    <FavoritesContext
      value={{ favoriteIds, isLoaded: savedValue !== null, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext>
  );
}

/**
 * Gives access to the favorites from any client component.
 * @returns The favorite ids and the functions to read and change them
 * @throws When used outside of `<FavoritesProvider>`
 * @example
 * const { isFavorite, toggleFavorite } = useFavorites();
 * toggleFavorite("c67ab8a7");
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside <FavoritesProvider>");
  }

  return context;
}
