"use client";

import Link from "next/link";
import { useFavorites } from "@/components/FavoritesProvider";
import PropertyGrid from "@/components/PropertyGrid";
import type { Property } from "@/lib/types";

/** Props of {@link FavoriteList}. */
export type FavoriteListProps = {
  /** Every property, as returned by the API. */
  properties: Property[];
};

/**
 * Keeps only the favorite properties and displays them as cards,
 * or a message when there is no favorite yet.
 * Client component: the favorites are only known in the browser (localStorage).
 * Must be rendered inside `<FavoritesProvider>`.
 *
 * @example
 * <FavoriteList properties={await getProperties()} />
 */
export default function FavoriteList({ properties }: FavoriteListProps) {
  const { favoriteIds, isLoaded } = useFavorites();

  // Avoids flashing the "no favorites" message before localStorage has been read.
  // Nothing visible here: the page keeps the space, so the footer does not jump (CLS).
  if (!isLoaded) {
    return (
      <p role="status" className="sr-only">
        Chargement de vos favoris…
      </p>
    );
  }

  const favorites = properties.filter((property) => favoriteIds.includes(property.id));

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <p>
          Vous n’avez pas encore de favoris. Cliquez sur le cœur d’un logement
          pour le retrouver ici.
        </p>
        <Link href="/#logements" className="button-primary">
          Voir les logements
        </Link>
      </div>
    );
  }

  return <PropertyGrid properties={favorites} />;
}
