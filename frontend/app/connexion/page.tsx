import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

/** Title and description of the page, shown in the browser tab and in search results. */
export const metadata: Metadata = {
  title: "Connexion",
  description:
    "Connectez-vous à Kasa pour retrouver vos réservations, vos annonces et vos échanges avec les hôtes.",
  alternates: { canonical: "/connexion" },
};

/** Login page: the form is centred in a card, as in the mockup. */
export default function LoginPage() {
  return (
    <div className="flex justify-center py-[43px] lg:py-[94px]">
      <section
        aria-labelledby="connexion-titre"
        className="flex w-full max-w-[742px] flex-col items-center gap-[38px] rounded-[10px] border border-grey-light bg-white px-4 py-8 lg:p-20"
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1
            id="connexion-titre"
            className="text-2xl leading-[34px] font-bold text-main-red lg:text-[32px] lg:leading-[46px]"
          >
            Heureux de vous revoir
          </h1>
          <p className="max-w-[390px] text-sm">
            Connectez-vous pour retrouver vos réservations, vos annonces et tout ce
            qui rend vos séjours uniques.
          </p>
        </div>

        <LoginForm />
      </section>
    </div>
  );
}
