import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperties, getPropertyBySlug } from "@/lib/api";
import { getPropertySchema } from "@/lib/structured-data";
import Carousel from "@/components/Carousel";
import Collapse from "@/components/Collapse";
import HostCard from "@/components/HostCard";
import JsonLd from "@/components/JsonLd";
import TagList from "@/components/TagList";

/** Props given by Next.js to the page and to `generateMetadata`. */
export type PropertyPageProps = {
  /** Dynamic segment of the URL: `/logement/[slug]`. */
  params: Promise<{ slug: string }>;
};

/**
 * Prerenders every property page at build time (the API must be running during the build).
 * A property added later is rendered on its first visit, then cached too.
 */
export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((property) => ({ slug: property.slug }));
}

/**
 * Title, description, canonical URL and sharing image of the page, built from the property.
 * The API data is cached, so the page below does not call the API a second time.
 */
export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return { title: "Logement introuvable" };
  }

  return {
    title: property.title,
    description: property.description ?? undefined,
    alternates: { canonical: `/logement/${slug}` },
    openGraph: {
      title: property.title,
      url: `/logement/${slug}`,
      images: property.cover ? [property.cover] : [],
    },
  };
}

/**
 * Detail page of a property, reached from its slug, e.g. `/logement/appartement-cosy`.
 * Shows a 404 page when no property matches the slug.
 */
export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-[971px] flex-col gap-6 lg:pt-[62px]">
      <JsonLd data={getPropertySchema(property)} />

      <Link
        href="/#logements"
        className="flex w-fit items-center rounded-[10px] bg-grey-light px-4 py-2 text-sm font-medium text-grey-dark hover:bg-white"
      >
        <Image src="/icons/back.svg" alt="" width={16} height={16} />
        Retour aux annonces
      </Link>

      {/* Mobile: one column. Desktop: gallery and details on the left, host on the right */}
      <div className="grid gap-[10px] lg:grid-cols-[616px_345px] lg:items-start lg:gap-y-6">
        <Carousel pictures={property.pictures} title={property.title} />

        <article className="flex flex-col gap-10 rounded-[10px] border border-grey-light bg-white p-6">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h1 className="text-2xl leading-[34px] font-medium">
                {property.title}
              </h1>
              <p className="flex items-center gap-2 text-sm text-grey-dark">
                <Image src="/icons/location.svg" alt="" width={16} height={16} />
                {property.location}
              </p>
              <p className="text-sm">
                <span className="font-medium">{property.price_per_night}€</span>{" "}
                <span className="text-grey-dark">par nuit</span>
              </p>
            </div>
            {property.description && (
              <p className="text-sm">{property.description}</p>
            )}
          </div>

          {property.equipments.length > 0 && (
            <Collapse title="Équipements">
              <TagList items={property.equipments} />
            </Collapse>
          )}

          {property.tags.length > 0 && (
            <Collapse title="Catégorie">
              <TagList items={property.tags} />
            </Collapse>
          )}
        </article>

        <div className="lg:col-start-2 lg:row-start-1">
          <HostCard
            host={property.host}
            rating={property.rating_avg}
            propertySlug={property.slug}
          />
        </div>
      </div>
    </div>
  );
}
