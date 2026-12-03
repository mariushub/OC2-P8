import Image from "next/image";
import Link from "next/link";
import type { Host } from "@/lib/types";

/** Props of {@link HostCard}. */
export type HostCardProps = {
  /** Owner of the property. */
  host: Host;
  /** Average rating of the property, out of 5. */
  rating: number;
  /** Slug of the property, so the message can be about this property. */
  propertySlug: string;
};

/**
 * "Votre hôte" card of the property page: host photo, name, rating
 * and links to the messaging page.
 *
 * @example
 * <HostCard host={property.host} rating={property.rating_avg} propertySlug={property.slug} />
 */
export default function HostCard({ host, rating, propertySlug }: HostCardProps) {
  return (
    <section
      aria-labelledby="hote-titre"
      className="flex flex-col gap-2 rounded-[10px] border border-grey-light bg-white p-6"
    >
      <h2 id="hote-titre" className="text-base leading-[23px] font-medium">
        Votre hôte
      </h2>

      <div className="flex items-center gap-[18px] py-4">
        <div className="relative size-[81px] shrink-0 overflow-hidden rounded-[10px] bg-grey-light">
          {host.picture && (
            // Empty alt: the host name is written right next to the photo
            <Image src={host.picture} alt="" fill sizes="81px" className="object-cover" />
          )}
        </div>
        <p>{host.name}</p>
        <p className="flex items-center gap-1 rounded-[10px] bg-grey-light p-2">
          <Image src="/icons/star.svg" alt="" width={15} height={17} />
          <span className="sr-only">Note :</span>
          {rating}
          <span className="sr-only">sur 5</span>
        </p>
      </div>

      {/* The messaging page will open the conversation with the host, or about this property */}
      <Link href={`/messagerie?hote=${host.id}`} className="button-primary">
        Contacter l’hôte
      </Link>
      <Link href={`/messagerie?logement=${propertySlug}`} className="button-primary">
        Envoyer un message
      </Link>
    </section>
  );
}
