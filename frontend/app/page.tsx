import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import PropertyList from "@/components/PropertyList";
import PropertyListSkeleton from "@/components/PropertyListSkeleton";
import heroImage from "@/public/images/hero.jpg";

/** The three steps of the "Comment ça marche ?" section. */
const steps = [
  {
    title: "Recherchez",
    text: "Entrez votre destination, vos dates et laissez Kasa faire le reste",
  },
  {
    title: "Réservez",
    text: "Profitez d’une plateforme sécurisée et de profils d’hôtes vérifiés.",
  },
  {
    title: "Vivez l’expérience",
    text: "Installez-vous, profitez de votre séjour, et sentez-vous chez vous, partout.",
  },
];

/** Canonical URL of the home page (title and description come from the root layout). */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Home page: introduction, hero picture, list of properties and "Comment ça marche ?".
 * Prerendered at build time, including the property list (cached API data).
 * The Suspense fallback is only shown if the list has to be fetched at request time.
 */
export default function Home() {
  return (
    <div className="flex flex-col gap-[51px] lg:gap-10">
      <section className="flex flex-col items-center gap-10 px-2 lg:px-0">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-[32px] leading-[46px] font-bold text-main-red">
            Chez vous, <br className="sm:hidden" />
            partout et ailleurs
          </h1>
          <p className="text-sm">
            Avec Kasa, vivez des séjours uniques dans des hébergements
            chaleureux, sélectionnés avec soin par nos hôtes.
          </p>
        </div>

        {/* Largest image of the page: preloaded and blurred while loading */}
        <Image
          src={heroImage}
          alt=""
          preload
          placeholder="blur"
          sizes="(min-width: 1147px) 1115px, 100vw"
          className="h-[458px] w-full rounded-[20px] object-cover"
        />
      </section>

      <section id="logements" aria-labelledby="logements-titre" className="scroll-mt-6">
        <h2 id="logements-titre" className="sr-only">
          Nos logements
        </h2>
        <Suspense fallback={<PropertyListSkeleton />}>
          <PropertyList />
        </Suspense>
      </section>

      <section className="flex flex-col items-center gap-10 rounded-[10px] bg-white px-2 py-10 lg:px-10">
        <div className="flex flex-col gap-4 text-center">
          <h2 className="text-2xl leading-[34px] font-semibold">
            Comment ça marche ?
          </h2>
          <p className="text-sm">
            Que vous partiez pour un week-end improvisé, des vacances en famille
            ou un voyage professionnel, <br />
            Kasa vous aide à trouver un lieu qui vous ressemble.
          </p>
        </div>

        <ul className="flex w-full flex-col gap-2 lg:w-auto lg:flex-row lg:gap-4">
          {steps.map((step) => (
            <li
              key={step.title}
              className="flex flex-col gap-[17px] rounded-[10px] border border-grey-light bg-dark-orange px-[22px] py-11 text-white lg:w-[270px]"
            >
              <h3 className="text-lg leading-[26px] font-medium">
                {step.title}
              </h3>
              <p className="text-xs leading-[17px]">{step.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
