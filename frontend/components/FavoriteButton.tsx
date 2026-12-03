"use client";

import { useFavorites } from "@/components/FavoritesProvider";

/** Props of {@link FavoriteButton}. */
export type FavoriteButtonProps = {
  /** Id of the property to add to or remove from the favorites. */
  propertyId: string;
  /** Title of the property, read by screen readers. */
  propertyTitle: string;
};

/**
 * Heart button displayed on a property card. Grey when the property is not a favorite,
 * red when it is. Clicking it adds or removes the property from the favorites.
 * Must be rendered inside `<FavoritesProvider>`.
 *
 * @example
 * <FavoriteButton propertyId={property.id} propertyTitle={property.title} />
 */
export default function FavoriteButton({ propertyId, propertyTitle }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isActive = isFavorite(propertyId);

  return (
    <button
      type="button"
      aria-label={`Ajouter ${propertyTitle} aux favoris`}
      aria-pressed={isActive}
      onClick={() => toggleFavorite(propertyId)}
      className={`absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-[5px] transition-colors duration-200 ${
        isActive
          ? "bg-main-red text-white hover:bg-dark-orange"
          : "bg-grey-light text-grey-dark hover:text-main-red"
      }`}
    >
      {/* Heart icon from the mockup, coloured with the text colour of the button */}
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-4">
        <path d="M3.2 6.286C3.2 9.978 8 12.458 8 12.458s4.8-2.478 4.8-6.172c0-1.514-1.228-2.742-2.742-2.742-.824 0-1.554.37-2.058.946-.502-.576-1.234-.946-2.058-.946C4.428 3.542 3.2 4.77 3.2 6.286Z" />
      </svg>
    </button>
  );
}
