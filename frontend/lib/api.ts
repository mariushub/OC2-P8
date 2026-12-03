import type { Property, PropertyDetail } from "@/lib/types";

// Base URL of the Express API, can be overridden in .env.local
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

// Sends a GET request to the API and returns the parsed JSON body
async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed: GET ${path} (${response.status})`);
  }

  return response.json();
}

export function getProperties() {
  return fetchApi<Property[]>("/api/properties");
}

export function getProperty(id: string) {
  return fetchApi<PropertyDetail>(`/api/properties/${id}`);
}
