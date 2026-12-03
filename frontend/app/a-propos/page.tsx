import type { Metadata } from "next";
import Image from "next/image";
import houseImage from "@/public/images/about-house.jpg";
import chaletImage from "@/public/images/about-chalet.jpg";

/** Title, description and canonical URL of the page (browser tab and search results). */
export const metadata: Metadata = {
  title: "À propos",
  description:
    "Kasa met en relation des voyageurs en quête d’authenticité avec des hôtes passionnés. Découvrez notre mission.",
  alternates: { canonical: "/a-propos" },
};

/** Items of the "Notre mission est simple" list. */
const missions = [
  "Offrir une plateforme fiable et simple d’utilisation",
  "Proposer des hébergements variés et de qualité",
  "Favoriser des échanges humains et chaleureux entre hôtes et voyageurs",
];

/** About page: presentation of Kasa and its mission. Fully static. */
export default function AboutPage() {
  return (
    <div className="flex flex-col gap-[51px] lg:gap-10">
      <section className="flex flex-col items-center gap-10 px-2 lg:px-0">
        <div className="flex max-w-[742px] flex-col gap-2 text-center">
          <h1 className="text-[32px] leading-[46px] font-bold text-main-red">
            À propos
          </h1>
          <p className="text-sm">
            Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se
            sentir bien.
          </p>
          <p className="text-sm">
            Depuis notre création, nous mettons en relation des voyageurs en quête
            d’authenticité avec des hôtes passionnés qui aiment partager leur
            région et leurs bonnes adresses.
          </p>
        </div>

        {/* Largest image of the page: preloaded */}
        <Image
          src={houseImage}
          alt="Maison en bois entourée d’arbres au coucher du soleil"
          preload
          placeholder="blur"
          sizes="(min-width: 1147px) 1115px, 100vw"
          className="h-[458px] w-full rounded-[20px] object-cover"
        />
      </section>

      {/* Mobile: text, photo, conclusion. Desktop: text and conclusion on the left, photo on the right */}
      <section className="flex flex-col gap-4 lg:grid lg:grid-cols-[606px_1fr] lg:grid-rows-2">
        <div className="flex flex-col gap-4 lg:self-end">
          <h2 className="text-lg leading-[26px] font-bold text-main-red">
            Notre mission est simple :
          </h2>
          <ol className="flex list-decimal flex-col gap-5 pl-5 text-sm">
            {missions.map((mission) => (
              <li key={mission}>{mission}</li>
            ))}
          </ol>
        </div>

        <Image
          src={chaletImage}
          alt="Chalet en bois avec une grande baie vitrée"
          placeholder="blur"
          sizes="(min-width: 1024px) 494px, 100vw"
          className="h-[458px] w-full rounded-[20px] object-cover lg:col-start-2 lg:row-span-2 lg:row-start-1"
        />

        <p className="text-lg leading-[26px] font-medium text-main-red lg:self-start">
          Que vous cherchiez un appartement cosy en centre-ville, une maison en
          bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que
          chaque séjour devienne un souvenir inoubliable.
        </p>
      </section>
    </div>
  );
}
