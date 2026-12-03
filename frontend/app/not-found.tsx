import type { Metadata } from "next";
import Link from "next/link";

/** Title of the 404 page, shown in the browser tab. */
export const metadata: Metadata = {
  title: "Page introuvable",
};

/** 404 page, shown for unknown URLs and when `notFound()` is called (e.g. unknown property). */
export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-10 py-10 text-center lg:py-[160px]">
      <div className="flex max-w-[342px] flex-col items-center">
        <h1 className="text-[100px] leading-[143px] font-black text-main-red">
          404
        </h1>
        <p className="text-sm">
          Il semble que la page que vous cherchez ait pris des vacances… ou
          n’ait jamais existé.
        </p>
      </div>

      <div className="flex w-[200px] flex-col gap-[14px]">
        <Link href="/" className="button-primary">
          Accueil
        </Link>
        <Link href="/#logements" className="button-primary">
          Logements
        </Link>
      </div>
    </div>
  );
}
