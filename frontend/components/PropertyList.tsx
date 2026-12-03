import { getProperties } from "@/lib/api";
import PropertyGrid from "@/components/PropertyGrid";

/**
 * Every property of the API, displayed as a grid of cards.
 * Async server component: the properties are fetched on the server.
 */
export default async function PropertyList() {
  const properties = await getProperties();

  if (properties.length === 0) {
    return <p className="text-center">Aucun logement disponible pour le moment.</p>;
  }

  return <PropertyGrid properties={properties} />;
}
