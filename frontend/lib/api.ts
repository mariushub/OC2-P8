import { cacheLife } from "next/cache";
import type { Property, PropertyDetail } from "@/lib/types";

/** Base URL of the Express API, can be overridden in `.env.local`. */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

/**
 * Sends a GET request to the API and returns the parsed JSON body.
 *
 * The result is cached on the server ("use cache") and refreshed in the background
 * every minute: pages can be prerendered at build time and visitors do not wait
 * for the API. Only for public data, never for user-specific requests.
 *
 * @param path - API path starting with a slash, e.g. `/api/properties`
 * @throws When the API answers with an error status (errors are not cached)
 */
async function fetchApi<T>(path: string): Promise<T> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed: GET ${path} (${response.status})`);
  }

  return response.json();
}

/** Returns every property (without gallery, equipments and tags). */
export function getProperties() {
  return fetchApi<Property[]>("/api/properties");
}

/**
 * Returns the full details of a property.
 * @param id - Property id, e.g. `c67ab8a7`
 */
export function getProperty(id: string) {
  return fetchApi<PropertyDetail>(`/api/properties/${id}`);
}

/**
 * Returns the full details of a property from its slug, or `null` if no property matches.
 * The API only searches by id, so the id is first looked up in the property list.
 * @param slug - Readable identifier used in the URL, e.g. `appartement-cosy`
 */
export async function getPropertyBySlug(slug: string) {
  const properties = await getProperties();
  const property = properties.find((item) => item.slug === slug);

  if (!property) return null;

  return getProperty(property.id);
}
