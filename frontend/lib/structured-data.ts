import { SITE_URL } from "@/lib/site";
import type { Property, PropertyDetail } from "@/lib/types";

/**
 * Structured data (schema.org vocabulary, JSON-LD format) read by search engines.
 * Test them with https://search.google.com/test/rich-results
 */

/** Absolute URL of a property page. */
function getPropertyUrl(property: Property) {
  return `${SITE_URL}/logement/${property.slug}`;
}

/** Kasa as an organization and as a website, added to every page. */
export function getSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Kasa",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Kasa",
        url: SITE_URL,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/**
 * List of the properties shown on the home page.
 * @param properties - Properties in display order
 */
export function getPropertyListSchema(properties: Property[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Logements Kasa",
    itemListElement: properties.map((property, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: getPropertyUrl(property),
      name: property.title,
    })),
  };
}

/**
 * A property described as a product with an offer (price per night),
 * and the breadcrumb "Accueil > property".
 * @param property - Property displayed on the page
 */
export function getPropertySchema(property: PropertyDetail) {
  const url = getPropertyUrl(property);
  const images = property.pictures.length > 0 ? property.pictures : [property.cover];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: property.title,
        description: property.description ?? undefined,
        image: images.filter(Boolean),
        url,
        sku: property.id,
        category: "Location de logement",
        brand: { "@type": "Brand", name: "Kasa" },
        offers: {
          "@type": "Offer",
          price: property.price_per_night,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url,
        },
        // Google only accepts a rating when at least one review exists
        ...(property.ratings_count > 0 && {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: property.rating_avg,
            ratingCount: property.ratings_count,
            bestRating: 5,
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: property.title, item: url },
        ],
      },
    ],
  };
}
