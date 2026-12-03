import { getProperties } from "@/lib/api";
import PropertyCard from "@/components/PropertyCard";

/**
 * Grid of every property card (1, 2 or 3 columns depending on the screen).
 * Async server component: the properties are fetched on the server, no JavaScript is sent for it.
 */
export default async function PropertyList() {
  const properties = await getProperties();

  if (properties.length === 0) {
    return <p className="text-center">Aucun logement disponible pour le moment.</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <li key={property.id}>
          <PropertyCard property={property} />
        </li>
      ))}
    </ul>
  );
}
