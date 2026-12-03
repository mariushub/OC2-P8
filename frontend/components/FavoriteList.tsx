"use client";

import Link from "next/link";
import { useFavorites } from "@/components/FavoritesProvider";
import PropertyGrid from "@/components/PropertyGrid";
import PropertyListSkeleton from "@/components/PropertyListSkeleton";
import type { Property } from "@/lib/types";

/**
 * Keeps only the favorite properties and displays them as cards.
 * Client component: the favorites are only known in the browser (localStorage).
 * @param properties - Every property, as returned by the API
 */
export default function FavoriteList({ properties }: { properties: Property[] }) {
  const { favoriteIds, isLoaded } = useFavorites();

  // Avoids flashing the "no favorites" message before localStorage has been read
  if (!isLoaded) {
    return <PropertyListSkeleton />;
  }

  const favorites = properties.filter((property) => favoriteIds.includes(property.id));

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <p>
          Vous n’avez pas encore de favoris. Cliquez sur le cœur d’un logement
          pour le retrouver ici.
        </p>
        <Link href="/" className="button-primary">
          Voir les logements
        </Link>
      </div>
    );
  }

  return <PropertyGrid properties={favorites} />;
}
