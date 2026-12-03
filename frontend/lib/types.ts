/**
 * Shapes of the data returned by the Kasa API.
 * Source: the OpenAPI specification in `backend/public/openapi.json`.
 * @module
 */

/** Owner of a property, as embedded in a property. */
export type Host = {
  /** User id of the host. */
  id: number;
  /** Full name, e.g. "Nathalie Jean". */
  name: string;
  /** URL of the profile picture, `null` when the host has none. */
  picture: string | null;
};

/** A property as returned in the list `GET /api/properties`. */
export type Property = {
  /** Unique id used by the API, e.g. "c67ab8a7". */
  id: string;
  /** Readable unique identifier used in the URL, e.g. "appartement-cosy". */
  slug: string;
  /** Title of the listing. */
  title: string;
  /** Long description, `null` when not filled in. */
  description: string | null;
  /** URL of the main photo, `null` when there is none. */
  cover: string | null;
  /** Region and city, e.g. "Ile de France - Paris 17e". */
  location: string | null;
  /** Price of one night, in euros. */
  price_per_night: number;
  /** Average rating out of 5. */
  rating_avg: number;
  /** Number of ratings the average is based on. */
  ratings_count: number;
  /** Owner of the property. */
  host: Host;
};

/** A property with all its details, as returned by `GET /api/properties/:id`. */
export type PropertyDetail = Property & {
  /** URLs of every photo, in display order (the first one is usually the cover). */
  pictures: string[];
  /** Equipment names, e.g. "Wi-fi", "Micro-Ondes". */
  equipments: string[];
  /** Categories of the property, e.g. "Batignolle", "Montmartre". */
  tags: string[];
};
