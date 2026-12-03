// Shapes of the data returned by the Kasa API (see backend/public/openapi.json)

export type Host = {
  id: number;
  name: string;
  picture: string | null;
};

// One item of GET /api/properties
export type Property = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover: string | null;
  location: string | null;
  price_per_night: number;
  rating_avg: number;
  ratings_count: number;
  host: Host;
};

// GET /api/properties/:id adds the gallery, equipments and tags
export type PropertyDetail = Property & {
  pictures: string[];
  equipments: string[];
  tags: string[];
};
