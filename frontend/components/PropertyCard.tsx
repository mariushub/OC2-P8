import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import type { Property } from "@/lib/types";

/** Props of {@link PropertyCard}. */
export type PropertyCardProps = {
  /** Property to display. */
  property: Property;
  /** Loads the photo immediately instead of lazily, for cards visible on arrival. */
  isAboveTheFold?: boolean;
};

/**
 * Card of a property in a list: cover photo, favorite button, title, location and price.
 * The whole card links to the property page. Server component: only the heart button
 * is a client component.
 *
 * @example
 * <PropertyCard property={property} isAboveTheFold />
 */
export default function PropertyCard({ property, isAboveTheFold = false }: PropertyCardProps) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[10px] bg-white">
      <div className="relative aspect-[355/376] bg-grey-light">
        {property.cover && (
          <Image
            src={property.cover}
            // Empty alt: the title is written right below, a screen reader would read it twice
            alt=""
            fill
            sizes="(min-width: 1024px) 355px, (min-width: 640px) 50vw, 100vw"
            loading={isAboveTheFold ? "eager" : "lazy"}
            className="object-cover"
          />
        )}
        <FavoriteButton propertyId={property.id} propertyTitle={property.title} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-9 px-6 pt-4 pb-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg leading-[26px] font-medium">
            {/* The ::after pseudo-element stretches the link over the whole card */}
            <Link
              href={`/logement/${property.slug}`}
              className="after:absolute after:inset-0 after:rounded-[10px]"
            >
              {property.title}
            </Link>
          </h3>
          <p className="text-sm text-grey-dark">{property.location}</p>
        </div>

        <p className="text-sm">
          <span className="font-medium">{property.price_per_night}€</span>{" "}
          <span className="text-grey-dark">par nuit</span>
        </p>
      </div>
    </article>
  );
}
