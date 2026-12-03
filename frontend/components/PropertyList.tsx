import { getProperties } from "@/lib/api";
import PropertyCard from "@/components/PropertyCard";

// Server component: fetches the properties on the server, no JavaScript sent for it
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
