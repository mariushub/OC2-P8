import { getProperties } from "@/lib/api";
import { getPropertyListSchema } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import PropertyGrid from "@/components/PropertyGrid";

/**
 * Every property of the API, displayed as a grid of cards,
 * with the list described in schema.org for search engines.
 * Async server component: the properties are fetched on the server.
 */
export default async function PropertyList() {
  const properties = await getProperties();

  if (properties.length === 0) {
    return <p className="text-center">Aucun logement disponible pour le moment.</p>;
  }

  return (
    <>
      <PropertyGrid properties={properties} />
      <JsonLd data={getPropertyListSchema(properties)} />
    </>
  );
}
