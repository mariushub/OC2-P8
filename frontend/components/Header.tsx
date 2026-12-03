import Image from "next/image";
import Link from "next/link";
import AccountLink from "@/components/AccountLink";
import MobileMenu from "@/components/MobileMenu";

/**
 * Site header: floating navigation card on desktop, logo and burger menu below 1024px.
 * Server component: only the mobile menu needs state, so it is the only client part.
 * The account entry ("Connexion" / "Déconnexion") is not in the mockup: it was added
 * on the left, with a smaller side padding (60px instead of 100px) to keep the logo centred.
 */
export default function Header() {
  return (
    <header className="bg-white lg:mx-auto lg:mt-10 lg:w-[782px] lg:rounded-[10px] lg:px-[60px] lg:py-2 lg:shadow-[0_4px_4px_rgba(182,182,182,0.05)]">
      {/* Desktop (≥ 1024px) */}
      <nav
        aria-label="Navigation principale"
        className="hidden h-10 items-center justify-between text-sm lg:flex"
      >
        <div className="flex items-center gap-7">
          <Link href="/" className="hover:font-bold hover:text-main-red">
            Accueil
          </Link>
          <Link href="/a-propos" className="hover:font-bold hover:text-main-red">
            À propos
          </Link>
          <AccountLink className="hover:font-bold hover:text-main-red" />
        </div>

        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Kasa - Accueil"
            width={113}
            height={40}
            loading="eager"
          />
        </Link>

        <div className="flex items-center gap-7">
          <Link
            href="/ajouter-un-logement"
            className="text-main-red hover:font-bold"
          >
            +Ajouter un logement
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/favoris">
              <Image src="/icons/heart.svg" alt="Favoris" width={16} height={16} />
            </Link>
            <span aria-hidden="true" className="h-[5px] w-px bg-main-red" />
            <Link href="/messagerie">
              <Image
                src="/icons/message.svg"
                alt="Messagerie"
                width={16}
                height={16}
              />
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile and tablet (< 1024px) */}
      <div className="flex items-center justify-between p-4 lg:hidden">
        <Link href="/">
          <Image
            src="/logo-picto.svg"
            alt="Kasa - Accueil"
            width={46}
            height={53}
            loading="eager"
          />
        </Link>
        <MobileMenu account={<AccountLink />} />
      </div>
    </header>
  );
}
