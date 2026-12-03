import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/lib/types";

/**
 * Grid of property cards: 1 column on mobile, 2 on tablet, 3 on desktop.
 * Used by the home page and the favorites page.
 * @param properties - Properties to display
 */
export default function PropertyGrid({ properties }: { properties: Property[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, index) => (
        <li key={property.id}>
          {/* The first row is visible on arrival: its photos are not lazy-loaded */}
          <PropertyCard property={property} isAboveTheFold={index < 3} />
        </li>
      ))}
    </ul>
  );
}
