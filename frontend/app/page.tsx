import { getProperties } from "@/lib/api";

// Temporary page: checks that the properties are received from the API
export default async function Home() {
  const properties = await getProperties();
  console.log(`${properties.length} properties received from the API`);
  console.log(properties);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Kasa</h1>
      <p className="mt-2">
        {properties.length} logements récupérés depuis l’API
      </p>

      <ul className="mt-6 divide-y divide-gray-200">
        {properties.map((property) => (
          <li key={property.id} className="py-3">
            <h2 className="font-semibold">{property.title}</h2>
            <p className="text-sm text-gray-700">
              {property.location} · {property.price_per_night} € / nuit ·
              Hôte : {property.host.name}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
