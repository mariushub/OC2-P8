import type { Metadata } from "next";
import { Suspense } from "react";
import { getProperties } from "@/lib/api";
import FavoriteList from "@/components/FavoriteList";

/** Title, description and canonical URL of the page (browser tab and search results). */
export const metadata: Metadata = {
  title: "Vos favoris",
  description: "Retrouvez tous les logements Kasa que vous avez aimés.",
  alternates: { canonical: "/favoris" },
};

/**
 * Loads every property on the server, then lets the client component
 * keep only the favorites saved in the browser.
 */
async function Favorites() {
  const properties = await getProperties();
  return <FavoriteList properties={properties} />;
}

/** Favorites page: the properties the user added with the heart button. */
export default function FavoritesPage() {
  return (
    <div className="flex flex-col gap-10 lg:gap-[71px] lg:pt-[31px]">
      <div className="flex flex-col gap-4 text-center lg:gap-2">
        <h1 className="text-[32px] leading-[46px] font-bold text-main-red">
          Vos favoris
        </h1>
        <p className="text-sm">
          Retrouvez ici tous les logements que vous avez aimés.{" "}
          <br className="hidden sm:inline" />
          Prêts à réserver ? Un simple clic et votre prochain séjour est en route.
        </p>
      </div>

      {/* Reserves the height of one row of cards, so the footer stays still while loading */}
      <section aria-labelledby="favoris-titre" className="min-h-[552px]">
        <h2 id="favoris-titre" className="sr-only">
          Logements favoris
        </h2>
        <Suspense fallback={null}>
          <Favorites />
        </Suspense>
      </section>
    </div>
  );
}
